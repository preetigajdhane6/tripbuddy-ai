import bcrypt from "bcryptjs";
import crypto from "crypto";
import { prisma } from "../config/prisma";
import { ApiError } from "../utils/ApiError";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt";

const SALT_ROUNDS = 10;

function tokensFor(user: { id: string; role: "USER" | "ADMIN" }) {
  return {
    accessToken: signAccessToken({ sub: user.id, role: user.role }),
    refreshToken: signRefreshToken({ sub: user.id, role: user.role }),
  };
}

function sanitize<T extends { password?: string; resetToken?: string | null }>(user: T) {
  const { password, resetToken, ...rest } = user;
  return rest;
}

export const authService = {
  async register(name: string, email: string, password: string) {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw ApiError.conflict("Email is already registered");
    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await prisma.user.create({ data: { name, email, password: hashed } });
    return { user: sanitize(user), ...tokensFor(user) };
  },

  async login(email: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw ApiError.unauthorized("Invalid credentials");
    const match = await bcrypt.compare(password, user.password);
    if (!match) throw ApiError.unauthorized("Invalid credentials");
    return { user: sanitize(user), ...tokensFor(user) };
  },

  async refresh(refreshToken: string) {
    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      throw ApiError.unauthorized("Invalid refresh token");
    }
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user) throw ApiError.unauthorized("User no longer exists");
    return tokensFor(user);
  },

  // Returns the reset token. In production you would email this instead of returning it.
  async forgotPassword(email: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return { message: "If the account exists, a reset link has been sent." };
    const token = crypto.randomBytes(32).toString("hex");
    await prisma.user.update({
      where: { id: user.id },
      data: { resetToken: token, resetExpires: new Date(Date.now() + 60 * 60 * 1000) },
    });
    return { message: "Reset token generated.", resetToken: token };
  },

  async resetPassword(token: string, password: string) {
    const user = await prisma.user.findFirst({
      where: { resetToken: token, resetExpires: { gt: new Date() } },
    });
    if (!user) throw ApiError.badRequest("Invalid or expired reset token");
    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashed, resetToken: null, resetExpires: null },
    });
    return { message: "Password reset successful." };
  },
};
