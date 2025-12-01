import express from "express";
import {
  generateStudyPlan,
  getStudyPlans,
  getStudyPlan,
  updateStudyPlanProgress,
} from "../controllers/studyPlanController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/generate", protect, generateStudyPlan);
router.get("/", protect, getStudyPlans);
router.get("/:id", protect, getStudyPlan);
router.put("/progress", protect, updateStudyPlanProgress);

export default router;

