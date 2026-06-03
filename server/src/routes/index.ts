import { Router } from "express";
import authRoutes from "./auth.routes";
import tripRoutes from "./trip.routes";
import travelRoutes from "./travel.routes";
import userRoutes from "./user.routes";
import reviewRoutes from "./review.routes";
import adminRoutes from "./admin.routes";

const router = Router();

router.get("/health", (_req, res) => res.json({ success: true, message: "TripBuddy API is healthy" }));
router.use("/auth", authRoutes);
router.use("/trips", tripRoutes);
router.use("/travel", travelRoutes);
router.use("/users", userRoutes);
router.use("/reviews", reviewRoutes);
router.use("/admin", adminRoutes);

export default router;
