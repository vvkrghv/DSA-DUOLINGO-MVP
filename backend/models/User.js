import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    fullName: {
      type: String,
      trim: true,
    },
    avatar: {
      type: String,
      default: "",
    },
    role: {
      type: String,
      enum: ["student", "mentor", "admin"],
      default: "student",
    },
    preferences: {
      language: {
        type: String,
        enum: ["en", "hinglish"],
        default: "en",
      },
      theme: {
        type: String,
        enum: ["light", "dark"],
        default: "light",
      },
    },
    gamification: {
      xp: {
        type: Number,
        default: 0,
      },
      level: {
        type: Number,
        default: 1,
      },
      streak: {
        type: Number,
        default: 0,
      },
      lastPracticeDate: {
        type: Date,
      },
      badges: [
        {
          type: String,
        },
      ],
      achievements: [
        {
          name: String,
          earnedAt: Date,
        },
      ],
    },
    cpPlatforms: {
      leetcode: {
        username: String,
        syncEnabled: Boolean,
      },
      codeforces: {
        username: String,
        syncEnabled: Boolean,
      },
      codechef: {
        username: String,
        syncEnabled: Boolean,
      },
    },
    isMentor: {
      type: Boolean,
      default: false,
    },
    mentees: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    if (typeof next === "function") return next();
    return;
  }
  try {
    this.password = await bcrypt.hash(this.password, 10);
    if (typeof next === "function") next();
  } catch (error) {
    if (typeof next === "function") next(error);
    else throw error;
  }
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model("User", userSchema);

