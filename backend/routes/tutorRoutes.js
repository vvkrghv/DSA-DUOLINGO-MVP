import express from "express";
import {
  createSession,
  sendMessage,
  getSessions,
  getSession,
  endSession,
} from "../controllers/tutorController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/session", protect, createSession);
router.post("/message", protect, sendMessage);
router.get("/sessions", protect, getSessions);
router.get("/session/:id", protect, getSession);
router.put("/session/:id/end", protect, endSession);

export default router;

