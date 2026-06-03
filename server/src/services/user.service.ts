import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma";
import { ApiError } from "../utils/ApiError";

export const userService = {
  async profile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, role: true, avatarUrl: true, createdAt: true },
    });
    if (!user) throw ApiError.notFound("User not found");
    return user;
  },

  async updateProfile(userId: string, data: { name?: string; avatarUrl?: string; password?: string }) {
    const update: Record<string, unknown> = {};
    if (data.name) update.name = data.name;
    if (data.avatarUrl) update.avatarUrl = data.avatarUrl;
    if (data.password) update.password = await bcrypt.hash(data.password, 10);
    const user = await prisma.user.update({
      where: { id: userId },
      data: update,
      select: { id: true, name: true, email: true, role: true, avatarUrl: true },
    });
    return user;
  },

  // Bookmarks
  async addBookmark(userId: string, destinationId: string) {
    return prisma.bookmark.upsert({
      where: { userId_destinationId: { userId, destinationId } },
      update: {},
      create: { userId, destinationId },
    });
  },
  removeBookmark(userId: string, destinationId: string) {
    return prisma.bookmark.deleteMany({ where: { userId, destinationId } });
  },
  listBookmarks(userId: string) {
    return prisma.bookmark.findMany({ where: { userId }, include: { destination: true } });
  },
};
