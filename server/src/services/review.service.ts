import { prisma } from "../config/prisma";

interface CreateReviewInput {
  rating: number;
  comment?: string;
  destinationId?: string;
  hotelId?: string;
}

export const reviewService = {
  create(userId: string, input: CreateReviewInput) {
    return prisma.review.create({ data: { userId, ...input } });
  },
  listForDestination(destinationId: string) {
    return prisma.review.findMany({
      where: { destinationId },
      include: { user: { select: { id: true, name: true, avatarUrl: true } } },
      orderBy: { createdAt: "desc" },
    });
  },
  listForHotel(hotelId: string) {
    return prisma.review.findMany({
      where: { hotelId },
      include: { user: { select: { id: true, name: true, avatarUrl: true } } },
      orderBy: { createdAt: "desc" },
    });
  },
  remove(id: string, userId: string) {
    return prisma.review.deleteMany({ where: { id, userId } });
  },
};
