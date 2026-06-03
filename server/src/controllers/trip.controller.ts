import { Request, Response } from "express";
import { tripService } from "../services/trip.service";
import { asyncHandler } from "../utils/asyncHandler";
import { created, ok } from "../utils/apiResponse";

export const tripController = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const trip = await tripService.create(req.user!.id, req.body);
    created(res, trip, "Trip created");
  }),

  list: asyncHandler(async (req: Request, res: Response) => {
    const trips = await tripService.list(req.user!.id);
    ok(res, trips);
  }),

  getOne: asyncHandler(async (req: Request, res: Response) => {
    const trip = await tripService.getById(req.user!.id, req.params.id);
    ok(res, trip);
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const trip = await tripService.update(req.user!.id, req.params.id, req.body);
    ok(res, trip, "Trip updated");
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    const result = await tripService.remove(req.user!.id, req.params.id);
    ok(res, result, "Trip deleted");
  }),
};
