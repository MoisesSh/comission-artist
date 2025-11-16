'use client';
import type  from 'react';
import { useState, useTransition } from 'react';
import { Card } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Palette, Sparkles, Star, Zap, Shield, Loader } from 'lucide-react';
import { useForm } from 'react-hook-form';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import { loginSchema } from './schemas/login-schema';
import z from 'zod';
import { loginAction, registerActions } from './actions/loginActions';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { registerSchema } from './schemas/register-schema';

export default function LoginPage() {
  const [artist, setArtist] = useState<Boolean>(false);
  const [isLogin, setIsLogin] = useState(true);
  const [isPending, startTransition] = useTransition();
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });
  const formRegister = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: '',
      password: '',
      lastname: '',
      name: '',
    },
  });
  const router = useRouter();
  const handleSubmit = (values: z.infer<typeof loginSchema>) => {
    startTransition(async () => {
      const response = await loginAction(values);
      if (response.success) {
        toast.success(response.message);
        router.push('/dashboard');
      } else {
        toast.error(response.message);
        router.push('/');
      }
    });
  };

  const handleSubmitRegister = (values: z.infer<typeof registerSchema>) => {
    startTransition(async () => {
      const response = await registerActions(values);
      if (response.success) {
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-primary/5 via-background to-accent/5 p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl animate-spin-slow" />
      </div>

      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left side - Hero section */}
        <div className="hidden lg:flex flex-col justify-center space-y-6 px-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm animate-fade-in">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-medium text-primary">Plataforma #1 para creativos</span>
            </div>
            <h1 className="text-6xl font-bold text-balance leading-tight text-foreground animate-fade-in-up">
              Conecta Con El Arte Que{' '}
              <span className="bg-clip-text text-transparent bg-linear-to-r from-primary to-accent animate-gradient">
                Amas
              </span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed animate-fade-in-up delay-200">
              Una plataforma donde artistas y clientes se encuentran para crear experiencias únicas
              e inolvidables
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-8">
            <Card className="p-5 bg-card/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/10 animate-fade-in-up delay-300">
              <div className="flex flex-col items-center gap-3 mb-3">
                <div className="p-3 rounded-xl bg-linear-to-br from-primary to-primary/70 shadow-lg">
                  <User className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-base text-card-foreground text-center">Clientes</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed text-center">
                Descubre artistas talentosos y contrata servicios creativos
              </p>
              <div className="flex items-center justify-center gap-1 mt-3 text-primary">
                <Star className="w-3 h-3 fill-primary" />
                <Star className="w-3 h-3 fill-primary" />
                <Star className="w-3 h-3 fill-primary" />
                <Star className="w-3 h-3 fill-primary" />
                <Star className="w-3 h-3 fill-primary" />
              </div>
            </Card>

            <Card className="p-5 bg-card/80 backdrop-blur-sm border-accent/20 hover:border-accent/40 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/10 animate-fade-in-up delay-400">
              <div className="flex flex-col items-center gap-3 mb-3">
                <div className="p-3 rounded-xl bg-linear-to-br from-accent to-accent/70 shadow-lg">
                  <Palette className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="font-bold text-base text-card-foreground text-center">Artistas</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed text-center">
                Muestra tu trabajo y conecta con clientes en todo el mundo
              </p>
              <div className="flex items-center justify-center gap-2 mt-3">
                <Zap className="w-3 h-3 text-accent" />
                <span className="text-xs font-medium text-accent">Impulsa tu carrera</span>
              </div>
            </Card>

            <Card className="p-5 bg-card/80 backdrop-blur-sm border-orange-500/20 hover:border-orange-500/40 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orange-500/10 animate-fade-in-up delay-500">
              <div className="flex flex-col items-center gap-3 mb-3">
                <div className="p-3 rounded-xl bg-linear-to-br from-orange-500 to-orange-600 shadow-lg">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-base text-card-foreground text-center">
                  Administradores
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed text-center">
                Gestiona la plataforma y supervisa todas las operaciones
              </p>
              <div className="flex items-center justify-center gap-2 mt-3">
                <Shield className="w-3 h-3 text-orange-500" />
                <span className="text-xs font-medium text-orange-500">Control total</span>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 animate-fade-in-up delay-500">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">10K+</div>
              <div className="text-sm text-muted-foreground">Artistas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent">50K+</div>
              <div className="text-sm text-muted-foreground">Clientes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">100K+</div>
              <div className="text-sm text-muted-foreground">Proyectos</div>
            </div>
          </div>
        </div>

        {/* Right side - Login form */}
        <Card className="w-full max-w-md mx-auto p-8 bg-card/95 backdrop-blur-xl border-border shadow-2xl shadow-primary/5 animate-fade-in-up delay-600">
          <div className="space-y-6">
            <div className="space-y-2 text-center">
              <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-linear-to-r from-primary via-accent to-primary animate-gradient">
                {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
              </h2>
              <p className="text-muted-foreground text-base">
                {isLogin
                  ? 'Ingresa tus credenciales para continuar'
                  : 'Completa el formulario para registrarte'}
              </p>
            </div>
            {isLogin && (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                  <div className="space-y-2">
                    {isLogin && (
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
                    )}
                  </div>
                  <div className="space-y-2">
                    {isLogin && (
                      <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Contraseña</FormLabel>
                            <FormControl>
                              <Input
                                type="password"
                                placeholder="••••••••"
                                {...field}
                                required
                                className="bg-background/50 backdrop-blur-sm border-input text-foreground h-11 focus:border-primary focus:ring-primary transition-all"
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    )}
                  </div>

                  {isLogin && (
                    <div className="flex items-center justify-end">
                      <button
                        type="button"
                        className="text-sm text-primary hover:text-primary/80 hover:underline font-medium transition-colors"
                      >
                        ¿Olvidaste tu contraseña?
                      </button>
                    </div>
                  )}

                  <Button
                    type="submit"
                    className={`w-full bg-linear-to-r from-primary to-primary/80 text-primary-foreground hover:from-primary/90 hover:to-primary/70 h-12 text-base font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:scale-[1.02]`}
                    disabled={isPending}
                  >
                    {isPending && <Loader className="animate-spin " />}
                    {isPending
                      ? 'Iniciando Sesión...'
                      : isLogin
                        ? 'Iniciar Sesión como Cliente'
                        : 'Registrarse como Cliente'}
                  </Button>
                </form>
              </Form>
            )}
            {!isLogin && (
              <Form {...formRegister}>
                <form
                  onSubmit={formRegister.handleSubmit(handleSubmitRegister)}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    {!isLogin && (
                      <FormField
                        control={formRegister.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nombre Completo</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Juan Bernardo"
                                {...field}
                                required
                                className="bg-background/50 backdrop-blur-sm border-input text-foreground h-11 focus:border-primary focus:ring-primary transition-all"
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    )}
                  </div>
                  <div className="space-y-2">
                    <FormField
                      control={formRegister.control}
                      name="lastname"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Apellido Completo</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Perez Gomez"
                              {...field}
                              required
                              className="bg-background/50 backdrop-blur-sm border-input text-foreground h-11 focus:border-primary focus:ring-primary transition-all"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <FormField
                      control={formRegister.control}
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
                  <div className="space-y-2">
                    <FormField
                      control={formRegister.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Contraseña</FormLabel>
                          <FormControl>
                            <Input
                              type="password"
                              placeholder="••••••••"
                              {...field}
                              required
                              className="bg-background/50 backdrop-blur-sm border-input text-foreground h-11 focus:border-primary focus:ring-primary transition-all"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    {artist && (
                      <>
                        <FormField
                          control={formRegister.control}
                          name="artist_name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Nombre de Artista</FormLabel>
                              <FormControl>
                                <Input
                                  type="text"
                                  placeholder="CamaronArtist"
                                  {...field}
                                  required
                                  className="bg-background/50 backdrop-blur-sm border-input text-foreground h-11 focus:border-primary focus:ring-primary transition-all"
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={formRegister.control}
                          name="biography"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Bibliografia</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="soy un artista hace 11 meses"
                                  {...field}
                                  required
                                  className="bg-background/50 backdrop-blur-sm border-input text-foreground h-11 focus:border-primary focus:ring-primary transition-all"
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={formRegister.control}
                          name="web_site"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Ingrese su Potafolio</FormLabel>
                              <FormControl>
                                <Input
                                  type="text"
                                  placeholder="WWW.Portafolio.com"
                                  {...field}
                                  required
                                  className="bg-background/50 backdrop-blur-sm border-input text-foreground h-11 focus:border-primary focus:ring-primary transition-all"
                                />
                              </FormControl>
                              <FormDescription>Este campo es opcional</FormDescription>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={formRegister.control}
                          name="cost"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Cuota por Hora</FormLabel>
                              <FormControl>
                                <Input
                                  type="text"
                                  placeholder="80$/h"
                                  {...field}
                                  required
                                  className="bg-background/50 backdrop-blur-sm border-input text-foreground h-11 focus:border-primary focus:ring-primary transition-all"
                                />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                      </>
                    )}
                    <span
                      onClick={() => {
                        !artist ? setArtist(true) : setArtist(false);
                      }}
                      className={buttonVariants({ variant: 'outline' })}
                    >
                      BOTON QUE ACTIVA ALGO
                    </span>
                  </div>

                  <Button
                    className={`w-full bg-linear-to-r from-primary to-primary/80 text-primary-foreground hover:from-primary/90 hover:to-primary/70 h-12 text-base font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:scale-[1.02]`}
                    disabled={isPending}
                  >
                    {isPending && <Loader className="animate-spin " />}
                    {isPending ? 'Registrando...' : !isLogin ? 'Registrarse' : 'Iniciar Sesión'}
                  </Button>
                </form>
              </Form>
            )}
            <div className="text-center text-sm text-muted-foreground">
              {!isLogin ? '¿Ya tienes una cuenta?' : '¿No tienes una cuenta?'}{' '}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary hover:text-primary/80 hover:underline font-semibold transition-colors"
              >
                {!isLogin ? 'Inicia sesión aqui' : 'Regístrate aquí'}
              </button>
              {JSON.stringify(formRegister.formState.errors)}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
