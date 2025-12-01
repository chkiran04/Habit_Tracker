import express from "express";
import {
  addHabit,
  getHabits,
  updateHabit,
  deleteHabit,
  trackHabit,
} from "../controllers/habitController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addHabit);
router.get("/", protect, getHabits);
router.put("/:id", protect, updateHabit);
router.delete("/:id", protect, deleteHabit);


router.post("/track/:id", protect, trackHabit);

export default router;
