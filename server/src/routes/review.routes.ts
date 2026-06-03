import { Router } from "express";
import { reviewController } from "../controllers/review.controller";
import { authenticate } from "../middleware/auth";
import { validate } from "../middleware/validate";
import { createReviewSchema } from "../validators/review.validator";

const router = Router();

router.get("/destination/:destinationId", reviewController.forDestination);
router.get("/hotel/:hotelId", reviewController.forHotel);
router.post("/", authenticate, validate(createReviewSchema), reviewController.create);
router.delete("/:id", authenticate, reviewController.remove);

export default router;
