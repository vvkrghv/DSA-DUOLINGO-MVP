import mongoose from "mongoose";

const progressMetricSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    topic: {
      type: String,
      required: true,
    },
    subtopic: {
      type: String,
    },
    metrics: {
      totalAttempts: {
        type: Number,
        default: 0,
      },
      correctAttempts: {
        type: Number,
        default: 0,
      },
      accuracy: {
        type: Number,
        default: 0,
      },
      averageTime: {
        type: Number,
        default: 0, // in seconds
      },
      averageHintsUsed: {
        type: Number,
        default: 0,
      },
      skillLevel: {
        type: String,
        enum: ["beginner", "intermediate", "advanced", "expert"],
        default: "beginner",
      },
      masteryScore: {
        type: Number,
        default: 0, // 0-100
      },
      lastPracticed: {
        type: Date,
      },
    },
    companyReadiness: {
      google: {
        score: Number,
        readiness: String,
      },
      amazon: {
        score: Number,
        readiness: String,
      },
      microsoft: {
        score: Number,
        readiness: String,
      },
      meta: {
        score: Number,
        readiness: String,
      },
    },
    trends: [
      {
        date: Date,
        accuracy: Number,
        speed: Number,
        problemsSolved: Number,
      },
    ],
  },
  {
    timestamps: true,
  }
);

progressMetricSchema.index({ user: 1, topic: 1 });

export default mongoose.model("ProgressMetric", progressMetricSchema);

