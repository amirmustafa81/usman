import { z } from 'zod';
export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Please provide your full name.').max(160),
  email: z.email('Please provide a valid email address.').max(254),
  company: z.string().trim().max(160).default(''),
  phone: z.string().trim().max(60).default(''),
  service: z.enum([
    'Web Development',
    'Software Development',
    'Mobile App Development',
    'Multiple Services',
    'Other / Not Sure',
  ]),
  budget: z.enum([
    'Under $5,000',
    '$5,000–$10,000',
    '$10,000–$25,000',
    '$25,000–$50,000',
    '$50,000+',
    'Let’s Discuss',
  ]),
  timeline: z.enum([
    'As soon as practical',
    '1–3 months',
    '3–6 months',
    '6+ months',
    'Let’s discuss',
  ]),
  description: z
    .string()
    .trim()
    .min(20, 'Please describe your project in at least 20 characters.')
    .max(8000),
  consent: z.literal('on'),
  website: z.string().max(0).default(''),
  startedAt: z.number().finite().positive(),
});
