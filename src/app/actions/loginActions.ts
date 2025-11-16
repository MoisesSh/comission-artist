'use server';
import { z } from 'zod';
import { loginSchema } from '../schemas/login-schema';
import { signIn } from '@/auth';

import { registerSchema } from '../schemas/register-schema';
import { ApiResponse } from '@/src/types/apiResponse';

export async function loginAction(values: z.infer<typeof loginSchema>) {
  const { success, error } = loginSchema.safeParse(values);
  try {
    await signIn('credentials', {
      redirect: false,
      email: values.email,
      password: values.password,
    });
    return {
      success: true,
      message: 'Inicio de sesión exitoso',
    };
  } catch {
    return {
      success: false,
      message: 'Error al iniciar sesión',
    };
  }
}

export async function registerActions(values: z.infer<typeof registerSchema>) {
  const { success, error } = registerSchema.safeParse(values);
  try {
    console.log(values);
    const response = await fetch(`http://localhost:4000/auth/singUp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        email: values.email,
        password: values.password,
        name: values.name,
        lastname: values.lastname,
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
