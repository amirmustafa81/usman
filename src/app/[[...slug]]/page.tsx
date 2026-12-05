import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Home } from '@/components/sections';
import {
  ServicesPage,
  ServicePage,
  WorkPage,
  CaseStudy,
  TechnologiesPage,
  AboutPage,
  InsightsPage,
  ArticlePage,
  ContactPage,
  LegalPage,
} from '@/components/pages';
import { services, projects, articles, pageInfo } from '@/lib/content';
export const dynamicParams = false;
type Props = { params: Promise<{ slug?: string[] }> };
export function generateStaticParams() {
  return [
    ...Object.keys(pageInfo).map((s) => ({ slug: s ? s.split('/') : [] })),
    ...services.map((s) => ({ slug: ['services', s.slug] })),
    ...projects.map((p) => ({ slug: ['work', p.slug] })),
    ...articles.map((a) => ({ slug: ['insights', a.slug] })),
  ];
}
function info(path: string): [string, string] | undefined {
  if (pageInfo[path]) return pageInfo[path];
  const [kind, slug] = path.split('/');
  if (kind === 'services') {
    const s = services.find((s) => s.slug === slug);
    if (s)
      return [
        (s.slug === 'software-development' ? 'Custom Software Development' : s.name) +
          ' Services | Unique Lab',
        s.description,
      ];
  }
  if (kind === 'work') {
    const p = projects.find((p) => p.slug === slug);
    if (p)
      return [
        p.name + ' — Concept Case Study | Unique Lab',
        p.description + ' A self-initiated product concept.',
      ];
  }
  if (kind === 'insights') {
    const a = articles.find((a) => a.slug === slug);
    if (a) return [a.title + ' | Unique Lab', a.intro];
  }
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = (await params).slug?.join('/') || '';
  const entry = info(path);
  if (!entry) return { title: 'Page Not Found | Unique Lab', robots: { index: false } };
  const origin = process.env.NEXT_PUBLIC_SITE_URL;
  return {
    title: entry[0],
    description: entry[1],
    ...(origin ? { alternates: { canonical: origin + '/' + path } } : {}),
    openGraph: {
      title: entry[0],
      description: entry[1],
      ...(origin ? { url: origin + '/' + path } : {}),
    },
  };
}
export default async function Page({ params }: Props) {
  const slug = (await params).slug || [];
  const path = slug.join('/');
  let view: React.ReactNode;
  if (slug.length === 0) view = <Home />;
  else if (slug.length === 1) {
    switch (path) {
      case 'services':
        view = <ServicesPage />;
        break;
      case 'work':
        view = <WorkPage />;
        break;
      case 'technologies':
        view = <TechnologiesPage />;
        break;
      case 'about':
        view = <AboutPage />;
        break;
      case 'insights':
        view = <InsightsPage />;
        break;
      case 'contact':
        view = <ContactPage />;
        break;
      case 'privacy-policy':
        view = <LegalPage privacy />;
        break;
      case 'terms-and-conditions':
        view = <LegalPage privacy={false} />;
        break;
      default:
        notFound();
    }
  } else if (slug.length === 2 && slug[0] === 'services') {
    const s = services.find((s) => s.slug === slug[1]);
    if (!s) notFound();
    view = <ServicePage service={s} />;
  } else if (slug.length === 2 && slug[0] === 'work') {
    const p = projects.find((p) => p.slug === slug[1]);
    if (!p) notFound();
    view = <CaseStudy project={p} />;
  } else if (slug.length === 2 && slug[0] === 'insights') {
    const a = articles.find((a) => a.slug === slug[1]);
    if (!a) notFound();
    view = <ArticlePage article={a} />;
  } else notFound();
  const origin = process.env.NEXT_PUBLIC_SITE_URL;
  const breadcrumb =
    origin && slug.length
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
            ...slug.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 2,
              name: s.replaceAll('-', ' '),
              item: origin + '/' + slug.slice(0, i + 1).join('/'),
            })),
          ],
        }
      : null;
  const service =
    slug[0] === 'services' && slug[1] ? services.find((s) => s.slug === slug[1]) : null;
  const article =
    slug[0] === 'insights' && slug[1] ? articles.find((a) => a.slug === slug[1]) : null;
  const schemas = [
    breadcrumb,
    service
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.name,
          description: service.description,
          provider: { '@type': 'Organization', name: 'Unique Lab' },
        }
      : null,
    article
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.intro,
          datePublished: '2026-12-04',
          author: { '@type': 'Organization', name: 'Unique Lab' },
          ...(origin ? { mainEntityOfPage: origin + '/' + path } : {}),
        }
      : null,
  ].filter(Boolean);
  return (
    <>
      {view}
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s).replaceAll('<', '\\u003c') }}
        />
      ))}
    </>
  );
}
