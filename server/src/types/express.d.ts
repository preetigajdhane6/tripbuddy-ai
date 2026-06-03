import "express";

declare global {
  namespace Express {
    interface UserContext {
      id: string;
      role: "USER" | "ADMIN";
    }
    interface Request {
      user?: UserContext;
    }
  }
}

export {};
