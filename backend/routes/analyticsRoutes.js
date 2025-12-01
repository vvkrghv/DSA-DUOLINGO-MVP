import express from "express";
import {
  getTopicAnalytics,
  getSubtopicAnalytics,
  getSkillProfile,
  getCompanyReadiness,
  getTrends,
  getMentorDashboard,
} from "../controllers/analyticsController.js";
import { protect, mentorOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/topics", protect, getTopicAnalytics);
router.get("/topics/:userId", protect, getTopicAnalytics);
router.get("/subtopics/:topic", protect, getSubtopicAnalytics);
router.get("/subtopics/:topic/:userId", protect, getSubtopicAnalytics);
router.get("/skill-profile", protect, getSkillProfile);
router.get("/skill-profile/:userId", protect, getSkillProfile);
router.get("/company/:company", protect, getCompanyReadiness);
router.get("/company/:company/:userId", protect, getCompanyReadiness);
router.get("/trends", protect, getTrends);
router.get("/trends/:userId", protect, getTrends);
router.get("/mentor/dashboard", protect, mentorOnly, getMentorDashboard);

export default router;

