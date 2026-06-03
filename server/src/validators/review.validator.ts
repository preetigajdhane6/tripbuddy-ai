import { z } from "zod";

export const createReviewSchema = z.object({
  body: z
    .object({
      rating: z.number().int().min(1).max(5),
      comment: z.string().max(1000).optional(),
      destinationId: z.string().uuid().optional(),
      hotelId: z.string().uuid().optional(),
    })
    .refine((d) => d.destinationId || d.hotelId, {
      message: "Either destinationId or hotelId is required",
    }),
});
