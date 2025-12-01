import mongoose from "mongoose";

const tutorSessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    problem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Problem",
    },
    messages: [
      {
        role: {
          type: String,
          enum: ["user", "assistant"],
          required: true,
        },
        content: {
          type: String,
          required: true,
        },
        language: {
          type: String,
          enum: ["en", "hinglish"],
          default: "en",
        },
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    context: {
      topic: String,
      difficulty: String,
      userSkillLevel: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("TutorSession", tutorSessionSchema);

