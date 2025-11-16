import { z } from 'zod';

export const updateUserPasswordSchema = z
  .object({
    beforePassword: z.string().min(8).max(32),
    afterPassword: z.string().min(8).max(32),
    confirmAfterPassword: z.string().min(8).max(32),
  })
  .superRefine(({ afterPassword, confirmAfterPassword }, ctx) => {
    if (afterPassword !== confirmAfterPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'The passwords do not match',
      });
    }
  });
