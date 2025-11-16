'use server';
import { z } from 'zod';
import { signIn } from '@/auth';
import { updateUserSchema } from '../schemas/updateUser-schema';
import { ApiResponse } from '@/src/types/apiResponse';
import { updateUserPasswordSchema } from '../schemas/updateUserPassword-schema';

export async function UpdateUserPasswordActions(
  values: z.infer<typeof updateUserPasswordSchema>,
  id: string
) {
  const { success, error } = updateUserPasswordSchema.safeParse(values);
  try {
    const response = await fetch(`http://localhost:4000/user/${id}/password/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',

        Accept: 'application/json',
      },
      body: JSON.stringify({
        beforePassword: values.beforePassword,
        afterPassword: values.afterPassword,
        confirmAfterPassword: values.confirmAfterPassword,
      }),
    });
    const getResponse: ApiResponse<never> = await response.json();
    return {
      success: true,
      message: getResponse.message,
    };
  } catch {
    return {
      success: false,
      message: 'Error al iniciar sesión',
    };
  }
}
