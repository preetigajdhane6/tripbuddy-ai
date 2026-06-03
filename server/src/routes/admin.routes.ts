import { Router } from "express";
import { adminController } from "../controllers/admin.controller";
import { authenticate, authorize } from "../middleware/auth";

const router = Router();
router.use(authenticate, authorize("ADMIN"));

router.get("/users", adminController.listUsers);
router.patch("/users/:id/role", adminController.setRole);
router.delete("/users/:id", adminController.deleteUser);
router.post("/destinations", adminController.createDestination);
router.delete("/destinations/:id", adminController.deleteDestination);
router.get("/analytics", adminController.analytics);

export default router;
