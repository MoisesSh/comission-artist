'use client';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/src/components/ui/form';
import { Input } from '@/src/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { toast } from 'sonner';
import { useSession } from 'next-auth/react';
import { updateUserPasswordSchema } from '@/src/app/schemas/updateUserPassword-schema';
import { useTransition } from 'react';
import { UpdateUserPasswordActions } from '@/src/app/actions/updateUserPasswordActions';
import { Button } from '@/src/components/ui/button';

export default function RecoveryPassword() {
  const form = useForm<z.infer<typeof updateUserPasswordSchema>>({
    resolver: zodResolver(updateUserPasswordSchema),
    defaultValues: {
      afterPassword: '',
      beforePassword: '',
      confirmAfterPassword: '',
    },
  });
  const [isPending, startTransition] = useTransition();
  const { data: session } = useSession();
  if (session?.user === null || session?.user == undefined || !session.user === null) {
    return <h1>Debe De iniciar Sesión</h1>;
  }
  const handleSubmit = (values: z.infer<typeof updateUserPasswordSchema>) => {
    startTransition(async () => {
      const response = await UpdateUserPasswordActions(values, session.user.id);
      if (response.success) {
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    });
  };
  return (
    <div className="max-w-xl mx-auto">
      <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
        <h1 className="text-4xl font-serif font-bold text-purple-600 mb-2 text-center">
          Actualizar Contraseña
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Ingresa la información necesaria para actualizar tu contraseña
        </p>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
            <div>
              <FormField
                control={form.control}
                name="beforePassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contraseña Actual</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="••••••••••••"
                        type='password'
                        {...field}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none transition-all"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div>
              <FormField
                control={form.control}
                name="afterPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nueva Contraseña</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="••••••••••••"
                        type='password'
                        {...field}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none transition-all"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div>
              <FormField
                control={form.control}
                name="confirmAfterPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirmar Nueva Contraseña</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="••••••••••••"
                        type='password'
                        {...field}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none transition-all"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
              Actualizar Contraseña
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
