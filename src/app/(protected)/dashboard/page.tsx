'use client';
import { useSession } from 'next-auth/react';

export default function Dashboard() {
  const { data: session } = useSession();
  if (session?.user) {
    return (
      <p>
        You are an admin, welcome!
        {JSON.stringify(session, null, 2)}
      </p>
    );
  }

  return <p>You are not authorized to view this page!</p>;
}
