import Problem from "../models/Problem.js";
import Submission from "../models/Submission.js";
import adaptiveEngine from "../services/adaptiveEngine.js";

export const getProblems = async (req, res) => {
  try {
    const { topic, difficulty, ladder, search, page = 1, limit = 20 } = req.query;

    const query = { isActive: true };

    if (topic) {
      query.topics = topic;
    }

    if (difficulty) {
      query.difficulty = difficulty;
    }

    if (ladder) {
      query.ladder = ladder;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { slug: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const problems = await Problem.find(query)
      .select("-testCases")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Problem.countDocuments(query);

    res.json({
      success: true,
      problems,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getProblem = async (req, res) => {
  try {
    const { id } = req.params;
    const language = req.query.language || "en";

    const problem = await Problem.findById(id);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    // Get user's submission history for this problem
    let userSubmission = null;
    if (req.user) {
      userSubmission = await Submission.findOne({
        user: req.user.id,
        problem: id,
        status: "accepted",
      }).sort({ createdAt: -1 });
    }

    const response = {
      ...problem.toObject(),
      description: problem.description[language] || problem.description.en,
      hints: problem.hints.map((hint) => ({
        level: hint.level,
        hint: hint.hint[language] || hint.hint.en,
      })),
      solutionNotes: problem.solutionNotes[language] || problem.solutionNotes.en,
    };

    if (userSubmission) {
      response.userSolution = userSubmission.code;
    }

    res.json({
      success: true,
      problem: response,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getNextProblem = async (req, res) => {
  try {
    const { topic, difficulty, ladder } = req.query;

    const problem = await adaptiveEngine.getNextProblem(req.user.id, {
      topic,
      difficulty,
      ladder,
    });

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "No problems available",
      });
    }

    const language = req.user?.preferences?.language || "en";

    res.json({
      success: true,
      problem: {
        ...problem.toObject(),
        description: problem.description[language] || problem.description.en,
        hints: problem.hints.map((hint) => ({
          level: hint.level,
          hint: hint.hint[language] || hint.hint.en,
        })),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getVariant = async (req, res) => {
  try {
    const { problemId } = req.params;
    const variant = await adaptiveEngine.generateVariant(problemId);

    if (!variant) {
      return res.status(404).json({
        success: false,
        message: "No variant found",
      });
    }

    const language = req.user?.preferences?.language || "en";

    res.json({
      success: true,
      problem: {
        ...variant.toObject(),
        description: variant.description[language] || variant.description.en,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createProblem = async (req, res) => {
  try {
    const problem = await Problem.create(req.body);

    res.status(201).json({
      success: true,
      problem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

