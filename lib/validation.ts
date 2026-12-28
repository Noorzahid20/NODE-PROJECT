import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter at least 2 characters for your name.')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .max(254, 'Email address is too long.')
    .email('Please enter a valid email address.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Please enter a subject of at least 3 characters.')
    .max(150, 'Subject must be 150 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a message of at least 10 characters.')
    .max(3000, 'Message must be 3,000 characters or fewer.'),
  // Honeypot anti-spam field: real visitors leave this empty
  website: z.string().max(200).optional().default(''),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
