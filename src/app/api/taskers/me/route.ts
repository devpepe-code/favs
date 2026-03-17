import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { z } from 'zod';

const updateSchema = z.object({
  // User fields
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  phone: z.string().optional(),
  profileImage: z.union([z.string().url(), z.literal(''), z.null()]).optional(),
  city: z.string().min(1).optional(),
  country: z.string().min(1).optional(),
  colonia: z.string().optional(),
  coordinates: z.string().optional(),
  address: z.string().optional(),
  // TaskerProfile fields
  bio: z.string().optional(),
  services: z.string().optional(), // JSON array of service codes
  hourlyRates: z.string().optional(), // JSON object { "LIMPIEZA_HOGAR": 150, ... }
  coverageRadius: z.number().min(1).max(100).optional(),
  serviceColonias: z.string().optional(), // JSON array of colonia names
  yearsOfExperience: z.number().min(0).optional(),
  isAvailableNow: z.boolean().optional(),
  weeklySchedule: z.string().optional(), // JSON: { "Lunes": { start, end }, ... }
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: (session.user as { id: string }).id },
    include: { taskerProfile: true },
  });

  if (!user || user.role !== 'TASKER') {
    return NextResponse.json({ error: 'No eres un tasker' }, { status: 403 });
  }

  return NextResponse.json({
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      profileImage: user.profileImage,
      city: user.city,
      country: user.country,
      colonia: user.colonia,
      coordinates: user.coordinates,
      address: user.address,
    },
    taskerProfile: user.taskerProfile,
  });
}

export async function PATCH(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const userId = (session.user as { id: string }).id;
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { taskerProfile: true },
  });

  if (!user || user.role !== 'TASKER') {
    return NextResponse.json({ error: 'No eres un tasker' }, { status: 403 });
  }

  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;

  const userUpdate: Record<string, unknown> = {};
  if (data.firstName !== undefined) userUpdate.firstName = data.firstName;
  if (data.lastName !== undefined) userUpdate.lastName = data.lastName;
  if (data.phone !== undefined) userUpdate.phone = data.phone;
  if (data.city !== undefined) userUpdate.city = data.city;
  if (data.country !== undefined) userUpdate.country = data.country;
  if (data.colonia !== undefined) userUpdate.colonia = data.colonia;
  if (data.coordinates !== undefined) userUpdate.coordinates = data.coordinates;
  if (data.address !== undefined) userUpdate.address = data.address;
  if (data.profileImage !== undefined) userUpdate.profileImage = (data.profileImage === '' || data.profileImage === null) ? null : data.profileImage;

  const profileUpdate: Record<string, unknown> = {};
  if (data.bio !== undefined) profileUpdate.bio = data.bio;
  if (data.services !== undefined) profileUpdate.services = data.services;
  if (data.hourlyRates !== undefined) profileUpdate.hourlyRates = data.hourlyRates;
  if (data.coverageRadius !== undefined) profileUpdate.coverageRadius = data.coverageRadius;
  if (data.serviceColonias !== undefined) profileUpdate.serviceColonias = data.serviceColonias;
  if (data.yearsOfExperience !== undefined) profileUpdate.yearsOfExperience = data.yearsOfExperience;
  if (data.isAvailableNow !== undefined) profileUpdate.isAvailableNow = data.isAvailableNow;
  if (data.weeklySchedule !== undefined) profileUpdate.weeklySchedule = data.weeklySchedule;

  await prisma.$transaction(async (tx) => {
    if (Object.keys(userUpdate).length > 0) {
      await tx.user.update({
        where: { id: userId },
        data: userUpdate,
      });
    }
    if (Object.keys(profileUpdate).length > 0) {
      if (user.taskerProfile) {
        await tx.taskerProfile.update({
          where: { id: user.taskerProfile.id },
          data: profileUpdate,
        });
      } else {
        await tx.taskerProfile.create({
          data: {
            userId,
            services: (data.services as string) || '[]',
            hourlyRates: (data.hourlyRates as string) || '{}',
            ...profileUpdate,
          },
        });
      }
    }
  });

  const updated = await prisma.user.findUnique({
    where: { id: userId },
    include: { taskerProfile: true },
  });

  return NextResponse.json({
    user: updated
      ? {
          id: updated.id,
          firstName: updated.firstName,
          lastName: updated.lastName,
          email: updated.email,
          phone: updated.phone,
          profileImage: updated.profileImage,
          city: updated.city,
          country: updated.country,
          colonia: updated.colonia,
          coordinates: updated.coordinates,
          address: updated.address,
        }
      : null,
    taskerProfile: updated?.taskerProfile,
  });
}
