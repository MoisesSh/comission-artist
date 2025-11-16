'use client';
import { UpdateUserActions } from '@/src/app/actions/updateUserActions';
import { updateUserSchema } from '@/src/app/schemas/updateUser-schema';
import { Button } from '@/src/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/src/components/ui/form';
import { Input } from '@/src/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSession } from 'next-auth/react';
import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';
export default function UpdateProfile() {
  const form = useForm<z.infer<typeof updateUserSchema>>({
    resolver: zodResolver(updateUserSchema),
    defaultValues: {
      name: '',
      email: '',
    },
  });
  const [isPending, startTransition] = useTransition();
  const { data: session } = useSession();
  if (session?.user === null || session?.user == undefined || !session.user === null) {
    return <h1>Debe De iniciar Sesión</h1>;
  }
  const handleSubmit = (values: z.infer<typeof updateUserSchema>) => {
    startTransition(async () => {
      const response = await UpdateUserActions(values, session.user.id);
      if (response.success) {
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    });
  };
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-purple-600 mb-3 text-balance">
          Actualizar Perfil
        </h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Modifica tu información personal y mantén tus datos actualizados
        </p>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <div>
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre Completo</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Juan Perez"
                        {...field}
                        required
                        className="bg-background/50 backdrop-blur-sm border-input text-foreground h-11 focus:border-primary focus:ring-primary transition-all"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

            <div>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Correo electrónico</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="cliente@ejemplo.com"
                        {...field}
                        required
                        className="bg-background/50 backdrop-blur-sm border-input text-foreground h-11 focus:border-primary focus:ring-primary transition-all"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
              Guardar Cambios
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
