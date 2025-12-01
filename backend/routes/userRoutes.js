import express from "express";
import {
  updateProfile,
  getUserStats,
  getLeaderboard,
  updateStreak,
  addXP,
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/leaderboard", getLeaderboard);
router.get("/stats", protect, getUserStats);
router.get("/stats/:userId", protect, getUserStats);
router.put("/profile", protect, updateProfile);
router.post("/streak", protect, updateStreak);
router.post("/xp", protect, addXP);

export default router;

