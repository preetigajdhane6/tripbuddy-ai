import { Request, Response } from "express";
import { adminService } from "../services/admin.service";
import { asyncHandler } from "../utils/asyncHandler";
import { created, ok } from "../utils/apiResponse";

export const adminController = {
  listUsers: asyncHandler(async (_req, res) => ok(res, await adminService.listUsers())),
  setRole: asyncHandler(async (req: Request, res: Response) =>
    ok(res, await adminService.setRole(req.params.id, req.body.role), "Role updated")
  ),
  deleteUser: asyncHandler(async (req, res) => ok(res, await adminService.deleteUser(req.params.id), "User deleted")),
  createDestination: asyncHandler(async (req, res) =>
    created(res, await adminService.createDestination(req.body), "Destination created")
  ),
  deleteDestination: asyncHandler(async (req, res) =>
    ok(res, await adminService.deleteDestination(req.params.id), "Destination deleted")
  ),
  analytics: asyncHandler(async (_req, res) => ok(res, await adminService.analytics())),
};
