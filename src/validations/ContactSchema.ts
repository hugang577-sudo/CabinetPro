import * as z from 'zod';

export const ContactSchema = z.object({
  name: z.string().min(1),
  company: z.string().min(1),
  email: z.email(),
  phone: z.string().min(5),
  product: z.enum(['wooden_windows', 'wooden_cabinets', 'both', 'other']),
  quantity: z.string().optional(),
  message: z.string().min(1),
});

export type ContactFormData = z.infer<typeof ContactSchema>;
