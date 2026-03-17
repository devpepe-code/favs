import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { ClienteProfileEdit } from '@/components/cliente/ClienteProfileEdit';

export default async function ClientePerfilPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const role = (session.user as { role?: string })?.role;
  if (role === 'TASKER') redirect('/tasker/dashboard');
  if (role === 'ADMIN') redirect('/admin/dashboard');

  const userId = (session.user as { id: string }).id;
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      firstName: true,
      lastName: true,
      phone: true,
      profileImage: true,
    },
  });

  if (!user) redirect('/login');

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-slate-900">Mi perfil</h1>
      <p className="mt-1 text-slate-600">
        Actualiza tu información personal y foto de perfil.
      </p>
      <ClienteProfileEdit
        initialData={{
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone || '',
          profileImage: user.profileImage || '',
        }}
      />
    </div>
  );
}
