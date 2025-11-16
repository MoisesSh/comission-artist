import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { loginSchema } from './src/app/schemas/login-schema';
import { redirect } from 'next/navigation';
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      authorize: async (credentials) => {
        const { data, success } = loginSchema.safeParse(credentials);
        if (!success) {
          throw new Error('Invalid credentials.');
        }
        try {
          const response = await fetch(`http://localhost:4000/auth/singIn`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              email: data.email,
              password: data.password,
            }),
          });

          if (!response.ok) {
            throw new Error('Invalid credentials.');
          }
          const userData: {
            user: { email: string; name: string; id: string };
            access_token: string;
            status: number;
          } = await response.json();
          if (userData.status !== 200) {
            throw new Error('Invalid credentials.');
          }
          return {
            status: userData.status,
            user: userData.user,
            access_token: userData.access_token,
          };
        } catch (error) {
          console.error('Authentication error:', error);
          throw new Error('Authentication failed');
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.user = user.user;
        token.access_token = user.access_token;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.email = token.user.email;
      session.user.id = token.user.id;
      session.access_token = token.access_token;
      return session;
    },
  },
});
