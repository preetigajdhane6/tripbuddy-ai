import { Request, Response } from "express";
import { reviewService } from "../services/review.service";
import { asyncHandler } from "../utils/asyncHandler";
import { created, ok } from "../utils/apiResponse";

export const reviewController = {
  create: asyncHandler(async (req: Request, res: Response) =>
    created(res, await reviewService.create(req.user!.id, req.body), "Review submitted")
  ),
  forDestination: asyncHandler(async (req, res) =>
    ok(res, await reviewService.listForDestination(req.params.destinationId))
  ),
  forHotel: asyncHandler(async (req, res) => ok(res, await reviewService.listForHotel(req.params.hotelId))),
  remove: asyncHandler(async (req, res) =>
    ok(res, await reviewService.remove(req.params.id, req.user!.id), "Review deleted")
  ),
};
