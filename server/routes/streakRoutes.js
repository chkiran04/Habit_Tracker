import express from "express";
import { getStreak, tickStreak } from "../controllers/streakController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").get(protect, getStreak);
router.route("/tick").post(protect, tickStreak);

export default router;
