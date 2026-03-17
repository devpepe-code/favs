import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@favorcitos.com' },
    update: {},
    create: {
      email: 'admin@favorcitos.com',
      firstName: 'Admin',
      lastName: 'Sistema',
      passwordHash: hashedPassword,
      country: 'México',
      city: 'Ciudad de México',
      colonia: 'Roma Norte',
      role: 'ADMIN',
    },
  });

  const cliente = await prisma.user.upsert({
    where: { email: 'cliente@test.com' },
    update: {},
    create: {
      email: 'cliente@test.com',
      firstName: 'María',
      lastName: 'García',
      passwordHash: hashedPassword,
      country: 'México',
      city: 'Ciudad de México',
      role: 'CLIENTE',
    },
  });

  const tasker = await prisma.user.upsert({
    where: { email: 'tasker@test.com' },
    update: { phone: '+52 55 1234 5678' },
    create: {
      email: 'tasker@test.com',
      firstName: 'Carlos',
      lastName: 'Rodríguez',
      passwordHash: hashedPassword,
      country: 'México',
      city: 'Ciudad de México',
      colonia: 'Roma Sur',
      role: 'TASKER',
      phone: '+52 55 1234 5678',
    },
  });

  await prisma.taskerProfile.upsert({
    where: { userId: tasker.id },
    update: {
      serviceColonias: '["Roma Norte","Roma Sur","Condesa","Polanco"]',
      weeklySchedule: '{"Lunes":{"start":"09:00","end":"18:00"},"Martes":{"start":"09:00","end":"18:00"},"Miércoles":{"start":"09:00","end":"18:00"},"Jueves":{"start":"09:00","end":"18:00"},"Viernes":{"start":"09:00","end":"18:00"},"Sábado":{"start":"10:00","end":"14:00"}}',
    },
    create: {
      userId: tasker.id,
      bio: 'Plomero certificado con 10 años de experiencia. Especializado en instalaciones y reparaciones.',
      services: '["PLOMERIA","ELECTRICIDAD","HANDYMAN_GENERAL"]',
      hourlyRates: '{"PLOMERIA":250,"ELECTRICIDAD":200,"HANDYMAN_GENERAL":180}',
      verificationStatus: 'APPROVED',
      averageRating: 4.8,
      totalReviews: 24,
      completedJobs: 45,
      coverageRadius: 15,
      serviceColonias: '["Roma Norte","Roma Sur","Condesa","Polanco"]',
      yearsOfExperience: 10,
      responseTime: 30,
      weeklySchedule: '{"Lunes":{"start":"09:00","end":"18:00"},"Martes":{"start":"09:00","end":"18:00"},"Miércoles":{"start":"09:00","end":"18:00"},"Jueves":{"start":"09:00","end":"18:00"},"Viernes":{"start":"09:00","end":"18:00"},"Sábado":{"start":"10:00","end":"14:00"}}',
    },
  });

  const tasker2 = await prisma.user.upsert({
    where: { email: 'tasker2@test.com' },
    update: { phone: '+52 55 8765 4321' },
    create: {
      email: 'tasker2@test.com',
      firstName: 'Ana',
      lastName: 'Martínez',
      passwordHash: hashedPassword,
      country: 'México',
      city: 'Ciudad de México',
      colonia: 'Polanco',
      role: 'TASKER',
      phone: '+52 55 8765 4321',
    },
  });

  await prisma.taskerProfile.upsert({
    where: { userId: tasker2.id },
    update: {
      serviceColonias: '["Polanco","Del Valle","Condesa","Coyoacán"]',
      weeklySchedule: '{"Lunes":{"start":"08:00","end":"20:00"},"Martes":{"start":"08:00","end":"20:00"},"Miércoles":{"start":"08:00","end":"20:00"},"Jueves":{"start":"08:00","end":"20:00"},"Viernes":{"start":"08:00","end":"20:00"},"Sábado":{"start":"09:00","end":"18:00"},"Domingo":{"start":"10:00","end":"14:00"}}',
    },
    create: {
      userId: tasker2.id,
      bio: 'Experta en limpieza del hogar. Servicios de limpieza profunda y mantenimiento.',
      services: '["LIMPIEZA_HOGAR"]',
      hourlyRates: '{"LIMPIEZA_HOGAR":150}',
      verificationStatus: 'APPROVED',
      averageRating: 4.9,
      totalReviews: 67,
      completedJobs: 120,
      coverageRadius: 20,
      serviceColonias: '["Polanco","Del Valle","Condesa","Coyoacán"]',
      yearsOfExperience: 6,
      responseTime: 15,
      weeklySchedule: '{"Lunes":{"start":"08:00","end":"20:00"},"Martes":{"start":"08:00","end":"20:00"},"Miércoles":{"start":"08:00","end":"20:00"},"Jueves":{"start":"08:00","end":"20:00"},"Viernes":{"start":"08:00","end":"20:00"},"Sábado":{"start":"09:00","end":"18:00"},"Domingo":{"start":"10:00","end":"14:00"}}',
    },
  });

  let booking = await prisma.booking.findFirst({
    where: {
      clientId: cliente.id,
      taskerId: tasker.id,
      status: 'COMPLETED',
    },
  });

  if (!booking) {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 7);
    booking = await prisma.booking.create({
      data: {
        clientId: cliente.id,
        taskerId: tasker.id,
        serviceCategory: 'PLOMERIA',
        title: 'Reparación de tubería',
        description: 'Reparación completada',
        address: 'Ciudad de México',
        scheduledDate: pastDate,
        estimatedHours: 2,
        hourlyRate: 250,
        estimatedTotal: 500,
        platformFee: 60,
        trustSupportFee: 25,
        status: 'COMPLETED',
      },
    });
  }

  const existingReview = await prisma.review.findUnique({
    where: { bookingId: booking.id },
  });
  if (!existingReview) {
    await prisma.review.create({
      data: {
        bookingId: booking.id,
        reviewerId: cliente.id,
        reviewedId: tasker.id,
        reviewerType: 'CLIENT',
        overallRating: 5,
        comment: 'Excelente servicio, muy profesional y puntual. Resolvió el problema de la tubería en menos de una hora.',
      },
    });
  }

  console.log('Seed completado:', { admin: admin.email, cliente: cliente.email, tasker: tasker.email });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
