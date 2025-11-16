'use client';
import { Power } from 'lucide-react';
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
export function SignOut() {
  const router = useRouter();
  return (
    <button
      onClick={() => {
        signOut({ callbackUrl: '/' });
      }}
    >
      <Power className="text-red-700 cursor-pointer" />
    </button>
  );
}
