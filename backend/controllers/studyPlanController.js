import StudyPlan from "../models/StudyPlan.js";
import Problem from "../models/Problem.js";
import adaptiveEngine from "../services/adaptiveEngine.js";
import ProgressMetric from "../models/ProgressMetric.js";

export const generateStudyPlan = async (req, res) => {
  try {
    const { type = "daily", duration = 7, focusAreas = [] } = req.body;
    const userId = req.user.id;

    // Get user's skill profile
    const skillProfile = await adaptiveEngine.getUserSkillProfile(userId);

    // Determine focus areas
    let targetTopics = focusAreas;
    if (targetTopics.length === 0) {
      // Focus on weakest topics
      targetTopics = skillProfile.weakest.slice(0, 3).map((w) => w.topic);
      if (targetTopics.length === 0) {
        targetTopics = ["arrays", "strings", "trees"];
      }
    }

    // Generate schedule
    const schedule = [];
    const startDate = new Date();
    startDate.setHours(0, 0, 0, 0);

    for (let i = 0; i < duration; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);

      const problems = [];
      const problemsPerDay = type === "daily" ? 3 : 5;

      for (let j = 0; j < problemsPerDay; j++) {
        const topic = targetTopics[j % targetTopics.length];
        const problem = await adaptiveEngine.getNextProblem(userId, { topic });
        
        if (problem) {
          problems.push({
            problem: problem._id,
            difficulty: problem.difficulty,
            topic: problem.topics[0],
            priority: j + 1,
            status: "pending",
          });
        }
      }

      schedule.push({
        date,
        problems,
        xpTarget: problemsPerDay * 10,
        xpEarned: 0,
      });
    }

    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + duration - 1);

    const studyPlan = await StudyPlan.create({
      user: userId,
      type,
      startDate,
      endDate,
      schedule,
      focusAreas: targetTopics.map((topic) => ({ topic, weight: 1 })),
      isActive: true,
    });

    res.status(201).json({
      success: true,
      studyPlan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getStudyPlans = async (req, res) => {
  try {
    const userId = req.params.userId || req.user.id;
    const { active } = req.query;

    const query = { user: userId };
    if (active !== undefined) {
      query.isActive = active === "true";
    }

    const studyPlans = await StudyPlan.find(query)
      .populate("schedule.problems.problem", "title slug difficulty")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      studyPlans,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getStudyPlan = async (req, res) => {
  try {
    const studyPlan = await StudyPlan.findById(req.params.id)
      .populate("schedule.problems.problem");

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Study plan not found",
      });
    }

    // Check access
    if (studyPlan.user.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    res.json({
      success: true,
      studyPlan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateStudyPlanProgress = async (req, res) => {
  try {
    const { studyPlanId, date, problemId, status } = req.body;

    const studyPlan = await StudyPlan.findById(studyPlanId);

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Study plan not found",
      });
    }

    // Find and update the problem in schedule
    const targetDate = new Date(date);
    targetDate.setHours(0, 0, 0, 0);

    const daySchedule = studyPlan.schedule.find(
      (s) => s.date.toISOString().split("T")[0] === targetDate.toISOString().split("T")[0]
    );

    if (daySchedule) {
      const problem = daySchedule.problems.find(
        (p) => p.problem.toString() === problemId
      );

      if (problem) {
        problem.status = status;
        if (status === "completed") {
          problem.completedAt = new Date();
        }
      }
    }

    await studyPlan.save();

    res.json({
      success: true,
      studyPlan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

