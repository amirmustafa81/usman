import { NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
import { inquirySchema } from '@/lib/inquiry';
export const runtime = 'nodejs';
const limits = new Map<string, { count: number; until: number }>();
async function allowRequest(key: string) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    const bucket = Math.floor(Date.now() / 900000);
    const response = await fetch(url + '/pipeline', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify([
        ['INCR', `inquiry:${key}:${bucket}`],
        ['EXPIRE', `inquiry:${key}:${bucket}`, 900],
      ]),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error('Rate limit service unavailable');
    const result = await response.json();
    if (typeof result[0]?.result !== 'number') throw new Error('Invalid rate limit response');
    return result[0].result <= 5;
  }
  const now = Date.now();
  for (const [k, v] of limits) if (v.until < now) limits.delete(k);
  if (limits.size > 10000) return false;
  const record = limits.get(key);
  if (record && record.until > now) {
    record.count++;
    return record.count <= 5;
  }
  limits.set(key, { count: 1, until: now + 900000 });
  return true;
}
export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const expected =
    process.env.NEXT_PUBLIC_SITE_URL ||
    `${new URL(request.url).protocol}//${request.headers.get('host') || new URL(request.url).host}`;
  if (!origin || origin !== new URL(expected).origin)
    return NextResponse.json(
      { error: 'This request must be sent from the project inquiry form.' },
      { status: 403 },
    );
  if (!request.headers.get('content-type')?.includes('application/json'))
    return NextResponse.json({ error: 'Please submit the project inquiry form.' }, { status: 415 });
  if (Number(request.headers.get('content-length') || 0) > 20000)
    return NextResponse.json(
      { error: 'Your inquiry is too large. Please shorten the project description.' },
      { status: 413 },
    );
  try {
    const key = createHash('sha256')
      .update(request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown')
      .digest('hex');
    if (!(await allowRequest(key)))
      return NextResponse.json(
        { error: 'Too many inquiries. Please try again in 15 minutes.' },
        { status: 429 },
      );
  } catch {
    return NextResponse.json(
      { error: 'The inquiry service is temporarily unavailable. Please try again later.' },
      { status: 503 },
    );
  }
  let body;
  try {
    const reader = request.body?.getReader();
    if (!reader) throw new Error('Empty request');
    let length = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > 20000) {
        await reader.cancel();
        return NextResponse.json(
          { error: 'Please shorten the project description.' },
          { status: 413 },
        );
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    body = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return NextResponse.json(
      { error: 'We could not read the inquiry. Please reload and try again.' },
      { status: 400 },
    );
  }
  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(
      { error: 'Please check the form details, project description, and privacy consent.' },
      { status: 400 },
    );
  const elapsed = Date.now() - parsed.data.startedAt;
  if (elapsed < 3000 || elapsed > 86400000)
    return NextResponse.json(
      {
        error:
          'Please take a moment to review your inquiry, or reload the page if it has been open for more than a day.',
      },
      { status: 400 },
    );
  const webhook = process.env.INQUIRY_WEBHOOK_URL;
  if (!webhook)
    return NextResponse.json(
      {
        error:
          'Inquiry delivery is not configured in this development preview. Your message has not been sent.',
      },
      { status: 503 },
    );
  try {
    if (new URL(webhook).protocol !== 'https:')
      return NextResponse.json(
        { error: 'Inquiry delivery is unavailable. Your message has not been sent.' },
        { status: 503 },
      );
    const { website, startedAt, ...inquiry } = parsed.data;
    void website;
    void startedAt;
    const delivered = await fetch(webhook, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.INQUIRY_WEBHOOK_TOKEN
          ? { Authorization: `Bearer ${process.env.INQUIRY_WEBHOOK_TOKEN}` }
          : {}),
      },
      body: JSON.stringify({
        ...inquiry,
        receivedAt: new Date().toISOString(),
        source: 'Unique Lab project inquiry',
      }),
      signal: AbortSignal.timeout(12000),
      redirect: 'error',
      cache: 'no-store',
    });
    if (!delivered.ok) throw new Error('Delivery rejected');
    return NextResponse.json({
      message: 'Your inquiry has been delivered. Thank you for sharing your project with us.',
    });
  } catch {
    return NextResponse.json(
      {
        error:
          'We could not confirm delivery. Please try again later; your inquiry may not have been received.',
      },
      { status: 502 },
    );
  }
}
