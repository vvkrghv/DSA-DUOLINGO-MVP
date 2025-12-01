import ProgressMetric from "../models/ProgressMetric.js";
import Submission from "../models/Submission.js";
import Problem from "../models/Problem.js";
import adaptiveEngine from "../services/adaptiveEngine.js";

export const getTopicAnalytics = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id;

    const progressMetrics = await ProgressMetric.find({ user: userId });

    const analytics = progressMetrics.map((progress) => ({
      topic: progress.topic,
      subtopic: progress.subtopic,
      metrics: {
        totalAttempts: progress.metrics.totalAttempts,
        correctAttempts: progress.metrics.correctAttempts,
        accuracy: progress.metrics.accuracy,
        averageTime: progress.metrics.averageTime,
        averageHintsUsed: progress.metrics.averageHintsUsed,
        skillLevel: progress.metrics.skillLevel,
        masteryScore: progress.metrics.masteryScore,
        lastPracticed: progress.metrics.lastPracticed,
      },
      trends: progress.trends,
    }));

    res.json({
      success: true,
      analytics,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSubtopicAnalytics = async (req, res) => {
  try {
    const { topic } = req.params;
    const userId = req.params.userId || req.user.id;

    const progressMetrics = await ProgressMetric.find({
      user: userId,
      topic,
    });

    res.json({
      success: true,
      analytics: progressMetrics,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSkillProfile = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id;
    const profile = await adaptiveEngine.getUserSkillProfile(userId);

    res.json({
      success: true,
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCompanyReadiness = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id;
    const { company } = req.params;

    const progressMetrics = await ProgressMetric.find({ user: userId });

    // Calculate company-specific readiness
    const companyTopics = {
      google: ["arrays", "strings", "trees", "graphs", "dynamic-programming"],
      amazon: ["arrays", "strings", "trees", "graphs", "greedy"],
      microsoft: ["arrays", "strings", "linked-lists", "trees", "dynamic-programming"],
      meta: ["arrays", "strings", "trees", "graphs", "backtracking"],
    };

    const relevantTopics = companyTopics[company.toLowerCase()] || companyTopics.google;
    
    let totalMastery = 0;
    let topicCount = 0;

    progressMetrics.forEach((progress) => {
      if (relevantTopics.includes(progress.topic)) {
        totalMastery += progress.metrics.masteryScore;
        topicCount++;
      }
    });

    const averageMastery = topicCount > 0 ? totalMastery / topicCount : 0;
    
    let readiness = "beginner";
    if (averageMastery >= 80) {
      readiness = "expert";
    } else if (averageMastery >= 60) {
      readiness = "advanced";
    } else if (averageMastery >= 40) {
      readiness = "intermediate";
    }

    res.json({
      success: true,
      company: company.toLowerCase(),
      readiness: {
        score: averageMastery,
        level: readiness,
        topicsCovered: topicCount,
        totalTopics: relevantTopics.length,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getTrends = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id;
    const { days = 30 } = req.query;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const submissions = await Submission.find({
      user: userId,
      createdAt: { $gte: startDate },
    }).sort({ createdAt: 1 });

    // Group by date
    const trends = {};
    submissions.forEach((submission) => {
      const date = submission.createdAt.toISOString().split("T")[0];
      if (!trends[date]) {
        trends[date] = {
          date,
          total: 0,
          accepted: 0,
          accuracy: 0,
        };
      }
      trends[date].total++;
      if (submission.status === "accepted") {
        trends[date].accepted++;
      }
      trends[date].accuracy = (trends[date].accepted / trends[date].total) * 100;
    });

    res.json({
      success: true,
      trends: Object.values(trends),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMentorDashboard = async (req, res) => {
  try {
    // Get all mentees' progress
    const User = (await import("../models/User.js")).default;
    const user = await User.findById(req.user.id).populate("mentees");

    if (!user.isMentor) {
      return res.status(403).json({
        success: false,
        message: "Access denied. Mentor role required.",
      });
    }

    const menteeIds = user.mentees.map((m) => m._id);

    const progressData = await ProgressMetric.find({
      user: { $in: menteeIds },
    }).populate("user", "username");

    // Group by topic and user
    const heatmapData = {};
    progressData.forEach((progress) => {
      const key = `${progress.user.username}_${progress.topic}`;
      heatmapData[key] = {
        user: progress.user.username,
        topic: progress.topic,
        masteryScore: progress.metrics.masteryScore,
        accuracy: progress.metrics.accuracy,
      };
    });

    res.json({
      success: true,
      heatmap: Object.values(heatmapData),
      menteeCount: menteeIds.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

