import User from "../models/User.js";
import Submission from "../models/Submission.js";
import ProgressMetric from "../models/ProgressMetric.js";

export const updateProfile = async (req, res) => {
  try {
    const { fullName, preferences, cpPlatforms } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        ...(fullName && { fullName }),
        ...(preferences && { preferences }),
        ...(cpPlatforms && { cpPlatforms }),
      },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getUserStats = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id;

    const totalSubmissions = await Submission.countDocuments({ user: userId });
    const acceptedSubmissions = await Submission.countDocuments({
      user: userId,
      status: "accepted",
    });
    const progressMetrics = await ProgressMetric.find({ user: userId });

    const user = await User.findById(userId);

    res.json({
      success: true,
      stats: {
        totalSubmissions,
        acceptedSubmissions,
        accuracy: totalSubmissions > 0 ? (acceptedSubmissions / totalSubmissions) * 100 : 0,
        xp: user.gamification.xp,
        level: user.gamification.level,
        streak: user.gamification.streak,
        badges: user.gamification.badges,
        topicsPracticed: progressMetrics.length,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getLeaderboard = async (req, res) => {
  try {
    const { type = "xp", limit = 100 } = req.query;

    let sortField = "gamification.xp";
    if (type === "streak") {
      sortField = "gamification.streak";
    } else if (type === "level") {
      sortField = "gamification.level";
    }

    const users = await User.find()
      .select("username gamification avatar")
      .sort({ [sortField]: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      leaderboard: users.map((user, index) => ({
        rank: index + 1,
        username: user.username,
        avatar: user.avatar,
        xp: user.gamification.xp,
        level: user.gamification.level,
        streak: user.gamification.streak,
      })),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateStreak = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const lastPracticeDate = user.gamification.lastPracticeDate
      ? new Date(user.gamification.lastPracticeDate)
      : null;

    if (lastPracticeDate) {
      lastPracticeDate.setHours(0, 0, 0, 0);
      const daysDiff = (today - lastPracticeDate) / (1000 * 60 * 60 * 24);

      if (daysDiff === 0) {
        // Already practiced today
        return res.json({
          success: true,
          streak: user.gamification.streak,
        });
      } else if (daysDiff === 1) {
        // Consecutive day
        user.gamification.streak += 1;
      } else {
        // Streak broken
        user.gamification.streak = 1;
      }
    } else {
      // First practice
      user.gamification.streak = 1;
    }

    user.gamification.lastPracticeDate = today;
    await user.save();

    res.json({
      success: true,
      streak: user.gamification.streak,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const addXP = async (req, res) => {
  try {
    const { xp } = req.body;
    const user = await User.findById(req.user.id);

    user.gamification.xp += xp || 0;

    // Calculate level (100 XP per level)
    const newLevel = Math.floor(user.gamification.xp / 100) + 1;
    if (newLevel > user.gamification.level) {
      user.gamification.level = newLevel;
    }

    await user.save();

    res.json({
      success: true,
      xp: user.gamification.xp,
      level: user.gamification.level,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

