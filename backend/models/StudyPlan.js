import mongoose from "mongoose";

const studyPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["daily", "weekly", "custom"],
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
    },
    schedule: [
      {
        date: Date,
        problems: [
          {
            problem: {
              type: mongoose.Schema.Types.ObjectId,
              ref: "Problem",
            },
            difficulty: String,
            topic: String,
            priority: {
              type: Number,
              default: 1,
            },
            status: {
              type: String,
              enum: ["pending", "in_progress", "completed", "skipped"],
              default: "pending",
            },
            completedAt: Date,
          },
        ],
        xpTarget: {
          type: Number,
          default: 0,
        },
        xpEarned: {
          type: Number,
          default: 0,
        },
      },
    ],
    focusAreas: [
      {
        topic: String,
        weight: Number,
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("StudyPlan", studyPlanSchema);

