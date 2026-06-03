import { Router } from "express";
import { tripController } from "../controllers/trip.controller";
import { authenticate } from "../middleware/auth";
import { validate } from "../middleware/validate";
import { createTripSchema, updateTripSchema } from "../validators/trip.validator";

const router = Router();
router.use(authenticate);

/**
 * @swagger
 * /api/trips:
 *   get:
 *     summary: List the authenticated user's trips
 *     tags: [Trips]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: List of trips }
 *   post:
 *     summary: Create a trip (optionally AI-generated itinerary)
 *     tags: [Trips]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       201: { description: Created }
 */
router.route("/").get(tripController.list).post(validate(createTripSchema), tripController.create);
router
  .route("/:id")
  .get(tripController.getOne)
  .patch(validate(updateTripSchema), tripController.update)
  .delete(tripController.remove);

export default router;
