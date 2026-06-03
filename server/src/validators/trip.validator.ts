import { z } from "zod";

const budget = z.enum(["LOW", "MEDIUM", "HIGH", "LUXURY"]);

export const createTripSchema = z.object({
  body: z
    .object({
      title: z.string().min(2).optional(),
      source: z.string().min(2, "Source is required"),
      destination: z.string().min(2, "Destination is required"),
      startDate: z.string().datetime({ message: "startDate must be ISO datetime" }),
      endDate: z.string().datetime({ message: "endDate must be ISO datetime" }),
      travelers: z.number().int().min(1).default(1),
      budget: budget.default("MEDIUM"),
      generateItinerary: z.boolean().default(true),
    })
    .refine((d) => new Date(d.endDate) >= new Date(d.startDate), {
      message: "endDate must be on or after startDate",
      path: ["endDate"],
    }),
});

export const updateTripSchema = z.object({
  body: z.object({
    title: z.string().min(2).optional(),
    status: z.enum(["DRAFT", "PLANNED", "COMPLETED", "CANCELLED"]).optional(),
    travelers: z.number().int().min(1).optional(),
    budget: budget.optional(),
  }),
});
