import mongoose from "mongoose";

const peerReviewSchema = new mongoose.Schema(
  {
    submission: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Submission",
      required: true,
    },
    reviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    reviewee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    ratings: {
      correctness: {
        type: Number,
        min: 1,
        max: 5,
      },
      efficiency: {
        type: Number,
        min: 1,
        max: 5,
      },
      readability: {
        type: Number,
        min: 1,
        max: 5,
      },
      bestPractices: {
        type: Number,
        min: 1,
        max: 5,
      },
    },
    feedback: {
      type: String,
    },
    suggestions: [
      {
        type: String,
      },
    ],
    isHelpful: {
      type: Boolean,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("PeerReview", peerReviewSchema);

