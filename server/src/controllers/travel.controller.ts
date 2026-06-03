import { Request, Response } from "express";
import { weatherService } from "../services/weather.service";
import { placesService } from "../services/places.service";
import { exchangeService } from "../services/exchange.service";
import { asyncHandler } from "../utils/asyncHandler";
import { ok } from "../utils/apiResponse";
import { ApiError } from "../utils/ApiError";

function requireCity(req: Request): string {
  const city = (req.query.city as string) || (req.params.city as string);
  if (!city) throw ApiError.badRequest("Query parameter 'city' is required");
  return city;
}

export const travelController = {
  currentWeather: asyncHandler(async (req, res) => ok(res, await weatherService.current(requireCity(req)))),
  forecast: asyncHandler(async (req, res) => ok(res, await weatherService.forecast(requireCity(req)))),

  attractions: asyncHandler(async (req, res) => ok(res, await placesService.attractions(requireCity(req)))),
  hotels: asyncHandler(async (req, res) => ok(res, await placesService.hotels(requireCity(req)))),
  restaurants: asyncHandler(async (req, res) => ok(res, await placesService.restaurants(requireCity(req)))),
  activities: asyncHandler(async (req, res) => ok(res, await placesService.activities(requireCity(req)))),
  geocode: asyncHandler(async (req, res) => ok(res, await placesService.geocode(requireCity(req)))),

  convertCurrency: asyncHandler(async (req: Request, res: Response) => {
    const { from, to, amount } = req.query;
    if (!from || !to || !amount) throw ApiError.badRequest("from, to and amount are required");
    ok(res, await exchangeService.convert(String(from), String(to), Number(amount)));
  }),
  rates: asyncHandler(async (req: Request, res: Response) =>
    ok(res, await exchangeService.rates((req.query.base as string) ?? "USD"))
  ),
};
