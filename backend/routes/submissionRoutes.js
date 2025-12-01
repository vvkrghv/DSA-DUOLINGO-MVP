import express from "express";
import {
  submitCode,
  getSubmissions,
  getSubmission,
} from "../controllers/submissionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, submitCode);
router.get("/", protect, getSubmissions);
router.get("/:id", protect, getSubmission);

export default router;

