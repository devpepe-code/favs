import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const categoriasParam = searchParams.get('categoria') || searchParams.get('categorias') || '';
    const categorias = categoriasParam
      ? categoriasParam.split(',').map((c) => c.trim()).filter(Boolean)
      : searchParams.getAll('categoria').filter(Boolean);
    const ciudad = searchParams.get('ciudad');

    const users = await prisma.user.findMany({
      where: {
        role: 'TASKER',
        ...(ciudad ? { city: { contains: ciudad } } : {}),
      },
      include: {
        taskerProfile: true,
      },
    });

    let taskers = users;
    if (categorias.length > 0) {
      taskers = users.filter((u) => {
        try {
          const services = JSON.parse(u.taskerProfile?.services || '[]') as string[];
          if (!Array.isArray(services)) return false;
          return categorias.some((cat) => services.includes(cat));
        } catch {
          return false;
        }
      });
    }

    return NextResponse.json({
      taskers: taskers.map((t) => ({
        id: t.id,
        firstName: t.firstName,
        lastName: t.lastName,
        profileImage: t.profileImage,
        city: t.city,
        colonia: t.colonia,
        coordinates: t.coordinates,
        taskerProfile: t.taskerProfile,
      })),
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Error al buscar' }, { status: 500 });
  }
}
