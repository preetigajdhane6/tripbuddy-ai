import { prisma } from "../config/prisma";
import { ApiError } from "../utils/ApiError";

export const adminService = {
  listUsers() {
    return prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    });
  },

  async setRole(userId: string, role: "USER" | "ADMIN") {
    return prisma.user.update({
      where: { id: userId },
      data: { role },
      select: { id: true, name: true, role: true },
    });
  },

  async deleteUser(userId: string) {
    await prisma.user.delete({ where: { id: userId } });
    return { id: userId };
  },

  createDestination(data: {
    name: string;
    country: string;
    description?: string;
    imageUrl?: string;
    latitude?: number;
    longitude?: number;
  }) {
    return prisma.destination.create({ data });
  },

  async deleteDestination(id: string) {
    await prisma.destination.delete({ where: { id } });
    return { id };
  },

  // Aggregated counts for the analytics dashboard.
  async analytics() {
    const [users, trips, destinations, reviews, recentTrips] = await Promise.all([
      prisma.user.count(),
      prisma.trip.count(),
      prisma.destination.count(),
      prisma.review.count(),
      prisma.trip.groupBy({ by: ["status"], _count: { status: true } }),
    ]);
    return {
      totals: { users, trips, destinations, reviews },
      tripsByStatus: recentTrips.map((r) => ({ status: r.status, count: r._count.status })),
    };
  },

  async ensureExists(id: string) {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) throw ApiError.notFound("User not found");
  },
};
