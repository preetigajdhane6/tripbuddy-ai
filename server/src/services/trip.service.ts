import { Budget, Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";
import { ApiError } from "../utils/ApiError";
import { aiService } from "./ai.service";

interface CreateTripInput {
  title?: string;
  source: string;
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budget: Budget;
  generateItinerary: boolean;
}

export const tripService = {
  async create(userId: string, input: CreateTripInput) {
    let itinerary: Prisma.InputJsonValue | undefined;
    let estimatedCost: number | undefined;

    if (input.generateItinerary) {
      const generated = await aiService.generateItinerary({
        source: input.source,
        destination: input.destination,
        startDate: input.startDate,
        endDate: input.endDate,
        travelers: input.travelers,
        budget: input.budget,
      });
      itinerary = generated as unknown as Prisma.InputJsonValue;
      estimatedCost = generated.estimatedTotalCost;
    }

    return prisma.trip.create({
      data: {
        userId,
        title: input.title ?? `${input.source} → ${input.destination}`,
        source: input.source,
        destination: input.destination,
        startDate: new Date(input.startDate),
        endDate: new Date(input.endDate),
        travelers: input.travelers,
        budget: input.budget,
        status: input.generateItinerary ? "PLANNED" : "DRAFT",
        itinerary,
        estimatedCost,
      },
    });
  },

  list(userId: string) {
    return prisma.trip.findMany({ where: { userId }, orderBy: { createdAt: "desc" } });
  },

  async getById(userId: string, id: string) {
    const trip = await prisma.trip.findUnique({ where: { id } });
    if (!trip || trip.userId !== userId) throw ApiError.notFound("Trip not found");
    return trip;
  },

  async update(userId: string, id: string, data: Prisma.TripUpdateInput) {
    await this.getById(userId, id);
    return prisma.trip.update({ where: { id }, data });
  },

  async remove(userId: string, id: string) {
    await this.getById(userId, id);
    await prisma.trip.delete({ where: { id } });
    return { id };
  },
};
