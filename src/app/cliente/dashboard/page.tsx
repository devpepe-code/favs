import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BOOKING_STATUS } from '@/types';
import { Calendar, Plus } from 'lucide-react';

export default async function ClienteDashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const role = (session.user as { role?: string })?.role;
  if (role === 'TASKER') redirect('/tasker/dashboard');
  if (role === 'ADMIN') redirect('/admin/dashboard');

  const userId = (session.user as { id: string }).id;
  const bookings = await prisma.booking.findMany({
    where: { clientId: userId },
    include: { tasker: true },
    orderBy: { scheduledDate: 'desc' },
    take: 5,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Hola, {session.user?.name?.split(' ')[0] || 'Usuario'}
          </h1>
          <p className="mt-1 text-slate-600">
            Gestiona tus reservas y encuentra servicios para tu hogar.
          </p>
          <Link href="/cliente/perfil" className="mt-2 inline-block text-sm text-amber-600 hover:underline">
            Editar perfil →
          </Link>
        </div>
        <Link
          href="/buscar"
          className="inline-flex h-10 items-center justify-center rounded-lg bg-amber-500 px-4 font-medium text-white transition hover:bg-amber-600"
        >
          <Plus className="mr-2 h-4 w-4" />
          Buscar servicios
        </Link>
      </div>

      <div className="mt-8">
        <Card>
          <CardHeader>
            <h2 className="flex items-center gap-2 font-semibold">
              <Calendar className="h-5 w-5" />
              Mis reservas recientes
            </h2>
          </CardHeader>
          <CardContent>
            {bookings.length === 0 ? (
              <p className="text-slate-600">Aún no tienes reservas.</p>
            ) : (
              <ul className="space-y-4">
                {bookings.map((b) => (
                  <li key={b.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                    <div>
                      <p className="font-medium">
                        {b.title} - {b.tasker.firstName} {b.tasker.lastName}
                      </p>
                      <p className="text-sm text-slate-500">
                        {new Date(b.scheduledDate).toLocaleDateString('es')}
                      </p>
                    </div>
                    <Badge
                      className={
                        b.status === 'COMPLETED'
                          ? 'bg-green-100 text-green-800'
                          : b.status === 'CANCELLED'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-800'
                      }
                    >
                      {(BOOKING_STATUS as Record<string, string>)[b.status] || b.status}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
            <Link href="/cliente/mis-reservas" className="mt-4 block text-sm text-amber-600 hover:underline">
              Ver todas →
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
