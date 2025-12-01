import express from "express";
import {
  createForumPost,
  getForumPosts,
  getForumPost,
  addComment,
  votePost,
  createPeerReview,
  getPeerReviews,
} from "../controllers/communityController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/forum", getForumPosts);
router.post("/forum", protect, createForumPost);
router.get("/forum/:id", getForumPost);
router.post("/forum/:id/comment", protect, addComment);
router.post("/forum/:id/vote", protect, votePost);

router.post("/peer-review", protect, createPeerReview);
router.get("/peer-review", protect, getPeerReviews);

export default router;

