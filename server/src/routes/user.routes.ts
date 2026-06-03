import { Router } from "express";
import { userController } from "../controllers/user.controller";
import { authenticate } from "../middleware/auth";

const router = Router();
router.use(authenticate);

router.get("/me", userController.me);
router.patch("/me", userController.updateProfile);
router.get("/bookmarks", userController.listBookmarks);
router.post("/bookmarks/:destinationId", userController.addBookmark);
router.delete("/bookmarks/:destinationId", userController.removeBookmark);

export default router;
