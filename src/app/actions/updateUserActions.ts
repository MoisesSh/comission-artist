'use server';
import { z } from 'zod';
import { signIn } from '@/auth';
import { updateUserSchema } from '../schemas/updateUser-schema';
import { ApiResponse } from '@/src/types/apiResponse';

export async function UpdateUserActions(values: z.infer<typeof updateUserSchema>, id: string) {
  const { success, error } = updateUserSchema.safeParse(values);
  try {
    const response = await fetch(`http://localhost:4000/user/${id}/info`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: values.email,
        name: values.name,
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
