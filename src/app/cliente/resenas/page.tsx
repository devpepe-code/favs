import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { Card, CardContent } from '@/components/ui/card';
import { StarRating } from '@/components/shared/StarRating';

export default async function ClienteReseñasPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const role = (session.user as { role?: string })?.role;
  if (role === 'TASKER') redirect('/tasker/dashboard');
  if (role === 'ADMIN') redirect('/admin/dashboard');

  const userId = (session.user as { id: string }).id;
  const reviews = await prisma.review.findMany({
    where: { reviewerId: userId },
    include: {
      booking: {
        include: {
          tasker: {
            select: { id: true, firstName: true, lastName: true, profileImage: true },
          },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-slate-900">Mis reseñas</h1>
      <p className="mt-2 text-slate-600">
        Las reseñas que has dejado a los taskers después de completar un servicio.
      </p>

      <div className="mt-8 space-y-4">
        {reviews.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-slate-600">Aún no has dejado ninguna reseña.</p>
              <Link
                href="/cliente/mis-reservas"
                className="mt-4 inline-block text-sm text-amber-600 hover:underline"
              >
                Ver mis reservas →
              </Link>
            </CardContent>
          </Card>
        ) : (
          reviews.map((r) => (
            <Card key={r.id} id={`review-${r.id}`} className="scroll-mt-24">
              <CardContent className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <Link
                      href={`/tasker/${r.booking.tasker.id}`}
                      className="font-semibold text-slate-900 hover:text-amber-600 hover:underline"
                    >
                      {r.booking.tasker.firstName} {r.booking.tasker.lastName}
                    </Link>
                    <p className="text-sm text-slate-600">{r.booking.title}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {new Date(r.createdAt).toLocaleDateString('es', {
                        dateStyle: 'long',
                      })}
                    </p>
                  </div>
                  <StarRating value={r.overallRating} size="sm" />
                </div>
                {r.comment && (
                  <p className="mt-4 text-sm text-slate-600">{r.comment}</p>
                )}
                <Link
                  href={`/reserva/${r.bookingId}`}
                  className="mt-4 inline-block text-sm text-amber-600 hover:underline"
                >
                  Ver reserva →
                </Link>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
