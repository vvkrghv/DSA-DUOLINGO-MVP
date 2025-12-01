import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Import routes
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import problemRoutes from "./routes/problemRoutes.js";
import submissionRoutes from "./routes/submissionRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import studyPlanRoutes from "./routes/studyPlanRoutes.js";
import tutorRoutes from "./routes/tutorRoutes.js";
import communityRoutes from "./routes/communityRoutes.js";

// Import middleware
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Ignore favicon requests
app.get("/favicon.ico", (req, res) => res.status(204).end());

// Routes
app.get("/", (req, res) => {
  res.json({
    message: "DSA Duolingo API is running...",
    version: "1.0.0",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/study-plans", studyPlanRoutes);
app.use("/api/tutor", tutorRoutes);
app.use("/api/community", communityRoutes);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017", {
    dbName: "DSA_DUOLINGO",
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error: ", err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
