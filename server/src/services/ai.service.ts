import axios from "axios";
import { env } from "../config/env";
import { logger } from "../config/logger";

interface ItineraryInput {
  source: string;
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budget: string;
}

interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
  meals?: string[];
  estimatedCost?: number;
}

export interface GeneratedItinerary {
  summary: string;
  days: ItineraryDay[];
  tips: string[];
  estimatedTotalCost?: number;
}

function diffDays(start: string, end: string): number {
  const ms = new Date(end).getTime() - new Date(start).getTime();
  return Math.max(1, Math.round(ms / 86_400_000) + 1);
}

// Deterministic fallback used when no OpenAI key is configured or the call fails.
function fallbackItinerary(input: ItineraryInput): GeneratedItinerary {
  const days = diffDays(input.startDate, input.endDate);
  return {
    summary: `A ${days}-day ${input.budget.toLowerCase()} trip from ${input.source} to ${input.destination} for ${input.travelers} traveler(s).`,
    days: Array.from({ length: days }, (_, i) => ({
      day: i + 1,
      title: i === 0 ? "Arrival & exploration" : `Discover ${input.destination} — day ${i + 1}`,
      activities: [
        "Visit a top-rated local attraction",
        "Lunch at a recommended restaurant",
        "Afternoon walking tour / leisure",
      ],
      meals: ["Local breakfast", "Regional lunch", "Dinner at a popular spot"],
      estimatedCost: 120,
    })),
    tips: [
      "Book accommodation near the city center for easy access.",
      "Carry local currency for small vendors.",
      "Check the weather forecast before heading out each day.",
    ],
    estimatedTotalCost: days * 120 * input.travelers,
  };
}

export const aiService = {
  async generateItinerary(input: ItineraryInput): Promise<GeneratedItinerary> {
    if (!env.apis.openai) return fallbackItinerary(input);

    const prompt = `You are an expert travel planner. Create a day-by-day itinerary as STRICT JSON only
(no markdown). Schema:
{"summary": string, "days": [{"day": number, "title": string, "activities": string[], "meals": string[], "estimatedCost": number}], "tips": string[], "estimatedTotalCost": number}
Trip: from ${input.source} to ${input.destination}, ${input.startDate} to ${input.endDate},
${input.travelers} traveler(s), ${input.budget} budget.`;

    try {
      const { data } = await axios.post(
        "https://api.openai.com/v1/chat/completions",
        {
          model: env.apis.openaiModel,
          messages: [
            { role: "system", content: "Respond with valid JSON only." },
            { role: "user", content: prompt },
          ],
          temperature: 0.7,
          response_format: { type: "json_object" },
        },
        { headers: { Authorization: `Bearer ${env.apis.openai}` } }
      );
      const content = data.choices?.[0]?.message?.content ?? "{}";
      return JSON.parse(content) as GeneratedItinerary;
    } catch (err) {
      logger.warn(`AI itinerary failed, using fallback: ${(err as Error).message}`);
      return fallbackItinerary(input);
    }
  },
};
