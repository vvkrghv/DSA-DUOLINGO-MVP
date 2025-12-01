import mongoose from "mongoose";

const problemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      en: {
        type: String,
        required: true,
      },
      hinglish: {
        type: String,
        required: true,
      },
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: true,
    },
    topics: [
      {
        type: String,
        required: true,
      },
    ],
    subtopics: [
      {
        type: String,
      },
    ],
    constraints: {
      type: String,
    },
    examples: [
      {
        input: String,
        output: String,
        explanation: {
          en: String,
          hinglish: String,
        },
      },
    ],
    testCases: [
      {
        input: String,
        expectedOutput: String,
        isHidden: {
          type: Boolean,
          default: false,
        },
      },
    ],
    hints: [
      {
        level: {
          type: Number,
          enum: [1, 2, 3],
        },
        hint: {
          en: String,
          hinglish: String,
        },
      },
    ],
    solutionNotes: {
      en: String,
      hinglish: String,
    },
    starterCode: {
      javascript: String,
    },
    ladder: {
      type: String,
      enum: ["arrays", "strings", "linked-lists", "trees", "graphs", "dp", "greedy", "backtracking"],
    },
    ladderPosition: {
      type: Number,
    },
    variants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Problem",
      },
    ],
    companyTags: [
      {
        type: String,
      },
    ],
    acceptanceRate: {
      type: Number,
      default: 0,
    },
    totalSubmissions: {
      type: Number,
      default: 0,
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

export default mongoose.model("Problem", problemSchema);

