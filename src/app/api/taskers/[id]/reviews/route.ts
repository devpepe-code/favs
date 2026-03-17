import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const taskerId = params.id;

  const reviews = await prisma.review.findMany({
    where: { reviewedId: taskerId },
    include: {
      reviewer: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          profileImage: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({
    reviews: reviews.map((r) => ({
      id: r.id,
      overallRating: r.overallRating,
      comment: r.comment,
      createdAt: r.createdAt,
      reviewer: r.reviewer
        ? {
            id: r.reviewer.id,
            firstName: r.reviewer.firstName,
            lastName: r.reviewer.lastName,
            profileImage: r.reviewer.profileImage,
          }
        : null,
    })),
  });
}
