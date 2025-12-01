import express from "express";
import {
  getProblems,
  getProblem,
  getNextProblem,
  getVariant,
  createProblem,
} from "../controllers/problemController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getProblems);
router.get("/next", protect, getNextProblem);
router.get("/variant/:problemId", protect, getVariant);
router.get("/:id", getProblem);
router.post("/", protect, createProblem);

export default router;

