import { Request, Response } from "express";
import { userService } from "../services/user.service";
import { asyncHandler } from "../utils/asyncHandler";
import { ok } from "../utils/apiResponse";

export const userController = {
  me: asyncHandler(async (req, res) => ok(res, await userService.profile(req.user!.id))),
  updateProfile: asyncHandler(async (req: Request, res: Response) =>
    ok(res, await userService.updateProfile(req.user!.id, req.body), "Profile updated")
  ),
  addBookmark: asyncHandler(async (req, res) =>
    ok(res, await userService.addBookmark(req.user!.id, req.params.destinationId), "Bookmarked")
  ),
  removeBookmark: asyncHandler(async (req, res) =>
    ok(res, await userService.removeBookmark(req.user!.id, req.params.destinationId), "Bookmark removed")
  ),
  listBookmarks: asyncHandler(async (req, res) => ok(res, await userService.listBookmarks(req.user!.id))),
};
