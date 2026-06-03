import { Router } from "express";
import { travelController } from "../controllers/travel.controller";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Travel
 *   description: Weather, places and currency (powered by external APIs)
 */
router.get("/weather/current", travelController.currentWeather);
router.get("/weather/forecast", travelController.forecast);

router.get("/places/attractions", travelController.attractions);
router.get("/places/hotels", travelController.hotels);
router.get("/places/restaurants", travelController.restaurants);
router.get("/places/activities", travelController.activities);
router.get("/places/geocode", travelController.geocode);

router.get("/currency/convert", travelController.convertCurrency);
router.get("/currency/rates", travelController.rates);

export default router;
