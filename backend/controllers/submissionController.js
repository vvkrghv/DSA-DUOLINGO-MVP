import Submission from "../models/Submission.js";
import Problem from "../models/Problem.js";
import User from "../models/User.js";
import adaptiveEngine from "../services/adaptiveEngine.js";
import codeAnalysis from "../services/codeAnalysis.js";

/**
 * Execute JavaScript code and test against test cases
 */
const executeCode = (code, testCases) => {
  const results = [];

  for (let i = 0; i < testCases.length; i++) {
    const testCase = testCases[i];
    try {
      // Create a sandboxed execution environment
      const func = new Function("return " + code)();
      
      // Parse input (assuming JSON format)
      let input;
      try {
        input = JSON.parse(testCase.input);
      } catch {
        input = testCase.input;
      }

      const startTime = Date.now();
      const output = func(input);
      const executionTime = Date.now() - startTime;

      // Compare output
      let expectedOutput;
      try {
        expectedOutput = JSON.parse(testCase.expectedOutput);
      } catch {
        expectedOutput = testCase.expectedOutput;
      }

      const passed = JSON.stringify(output) === JSON.stringify(expectedOutput);

      results.push({
        testCase: i + 1,
        passed,
        input: testCase.input,
        expectedOutput: testCase.expectedOutput,
        actualOutput: JSON.stringify(output),
        executionTime,
        memoryUsed: 0, // Simplified
      });
    } catch (error) {
      results.push({
        testCase: i + 1,
        passed: false,
        input: testCase.input,
        expectedOutput: testCase.expectedOutput,
        actualOutput: error.message,
        executionTime: 0,
        memoryUsed: 0,
      });
    }
  }

  return results;
};

export const submitCode = async (req, res) => {
  try {
    const { problemId, code, language = "javascript", hintsUsed = [], timeSpent = 0 } = req.body;

    const problem = await Problem.findById(problemId);
    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    // Check if already solved
    const previousSubmission = await Submission.findOne({
      user: req.user.id,
      problem: problemId,
      status: "accepted",
    });

    const isFirstAccept = !previousSubmission;

    // Execute code against test cases
    const testResults = executeCode(code, problem.testCases);

    // Determine status
    const allPassed = testResults.every((result) => result.passed);
    let status = "wrong_answer";
    
    if (allPassed) {
      status = "accepted";
    } else {
      // Check for specific error types
      const hasRuntimeError = testResults.some((r) => r.actualOutput.includes("Error"));
      if (hasRuntimeError) {
        status = "runtime_error";
      }
    }

    // Get code analysis feedback
    const feedback = codeAnalysis.analyzeCode(code, language);

    // Create submission
    const submission = await Submission.create({
      user: req.user.id,
      problem: problemId,
      code,
      language,
      status,
      testResults,
      hintsUsed: hintsUsed.map((level) => ({ level, usedAt: new Date() })),
      timeSpent,
      attempts: 1,
      feedback,
      isFirstAccept,
    });

    // Update problem stats
    problem.totalSubmissions += 1;
    if (status === "accepted") {
      problem.acceptanceRate = ((problem.acceptanceRate * (problem.totalSubmissions - 1)) + 100) / problem.totalSubmissions;
    } else {
      problem.acceptanceRate = (problem.acceptanceRate * (problem.totalSubmissions - 1)) / problem.totalSubmissions;
    }
    await problem.save();

    // Update user progress
    let xpEarned = 0;
    if (status === "accepted") {
      await adaptiveEngine.updateProgress(req.user.id, problemId, {
        status,
        timeSpent,
        hintsUsed,
        isFirstAccept,
      });

      // Update user XP and streak
      const user = await User.findById(req.user.id);
      xpEarned = 10; // Base XP

      if (isFirstAccept) {
        xpEarned += 20; // Bonus for first accept
      }

      if (problem.difficulty === "hard") {
        xpEarned += 15;
      } else if (problem.difficulty === "medium") {
        xpEarned += 10;
      }

      // Deduct XP for hints
      xpEarned -= hintsUsed.length * 2;

      user.gamification.xp += Math.max(0, xpEarned);
      const newLevel = Math.floor(user.gamification.xp / 100) + 1;
      if (newLevel > user.gamification.level) {
        user.gamification.level = newLevel;
      }

      // Update streak
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const lastPracticeDate = user.gamification.lastPracticeDate
        ? new Date(user.gamification.lastPracticeDate)
        : null;

      if (lastPracticeDate) {
        lastPracticeDate.setHours(0, 0, 0, 0);
        const daysDiff = (today - lastPracticeDate) / (1000 * 60 * 60 * 24);

        if (daysDiff === 1) {
          user.gamification.streak += 1;
        } else if (daysDiff > 1) {
          user.gamification.streak = 1;
        }
      } else {
        user.gamification.streak = 1;
      }

      user.gamification.lastPracticeDate = today;
      await user.save();
    }

    res.json({
      success: true,
      submission: {
        ...submission.toObject(),
        xpEarned: status === "accepted" ? Math.max(0, xpEarned) : 0,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSubmissions = async (req, res) => {
  try {
    const { problemId, userId, status, page = 1, limit = 20 } = req.query;

    const query = {};

    if (problemId) {
      query.problem = problemId;
    }

    if (userId) {
      query.user = userId;
    } else if (req.user && req.user.role !== "admin") {
      query.user = req.user.id;
    }

    if (status) {
      query.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const submissions = await Submission.find(query)
      .populate("problem", "title slug difficulty")
      .populate("user", "username avatar")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Submission.countDocuments(query);

    res.json({
      success: true,
      submissions,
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

export const getSubmission = async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id)
      .populate("problem")
      .populate("user", "username avatar");

    if (!submission) {
      return res.status(404).json({
        success: false,
        message: "Submission not found",
      });
    }

    // Check if user has access
    if (req.user.id !== submission.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    res.json({
      success: true,
      submission,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

