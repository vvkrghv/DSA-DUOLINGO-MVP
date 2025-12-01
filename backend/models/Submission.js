import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    problem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Problem",
      required: true,
    },
    code: {
      type: String,
      required: true,
    },
    language: {
      type: String,
      default: "javascript",
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "wrong_answer", "time_limit_exceeded", "runtime_error", "compilation_error"],
      default: "pending",
    },
    testResults: [
      {
        testCase: Number,
        passed: Boolean,
        input: String,
        expectedOutput: String,
        actualOutput: String,
        executionTime: Number,
        memoryUsed: Number,
      },
    ],
    hintsUsed: [
      {
        level: Number,
        usedAt: Date,
      },
    ],
    timeSpent: {
      type: Number, // in seconds
    },
    attempts: {
      type: Number,
      default: 1,
    },
    feedback: {
      staticAnalysis: {
        score: Number,
        suggestions: [String],
      },
      codeQuality: {
        score: Number,
        comments: String,
      },
    },
    isFirstAccept: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

submissionSchema.index({ user: 1, problem: 1 });
submissionSchema.index({ createdAt: -1 });

export default mongoose.model("Submission", submissionSchema);

