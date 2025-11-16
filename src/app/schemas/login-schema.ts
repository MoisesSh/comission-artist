import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string({ required_error: 'El Email Es Obligatorio' })
    .min(1)
    .regex(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, 'El Email Es Invalido'),
  password: z.string().min(8).max(32),
});
