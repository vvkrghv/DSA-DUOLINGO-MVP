import TutorSession from "../models/TutorSession.js";
import Problem from "../models/Problem.js";
import aiTutorService from "../services/aiTutorService.js";

export const createSession = async (req, res) => {
  try {
    const { problemId } = req.body;

    let problem = null;
    if (problemId) {
      problem = await Problem.findById(problemId);
    }

    const session = await TutorSession.create({
      user: req.user.id,
      problem: problemId,
      messages: [],
      context: {
        topic: problem?.topics[0] || "general",
        difficulty: problem?.difficulty || "medium",
        userSkillLevel: "intermediate", // Could be fetched from progress metrics
      },
      isActive: true,
    });

    res.status(201).json({
      success: true,
      session,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { sessionId, message, language } = req.body;

    const session = await TutorSession.findById(sessionId);

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found",
      });
    }

    // Check access
    if (session.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    // Add user message
    session.messages.push({
      role: "user",
      content: message,
      language: language || req.user.preferences?.language || "en",
    });

    // Get AI response
    const userLanguage = language || req.user.preferences?.language || "en";
    const aiResponse = await aiTutorService.generateResponse(
      message,
      {
        topic: session.context.topic,
        difficulty: session.context.difficulty,
        problemTitle: session.problem?.title || "",
      },
      userLanguage
    );

    // Add AI response
    session.messages.push({
      role: "assistant",
      content: aiResponse.response,
      language: userLanguage,
    });

    await session.save();

    res.json({
      success: true,
      session,
      response: aiResponse.response,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSessions = async (req, res) => {
  try {
    const sessions = await TutorSession.find({
      user: req.user.id,
      isActive: true,
    })
      .populate("problem", "title slug")
      .sort({ updatedAt: -1 });

    res.json({
      success: true,
      sessions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSession = async (req, res) => {
  try {
    const session = await TutorSession.findById(req.params.id)
      .populate("problem", "title slug description");

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found",
      });
    }

    // Check access
    if (session.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    res.json({
      success: true,
      session,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const endSession = async (req, res) => {
  try {
    const session = await TutorSession.findById(req.params.id);

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found",
      });
    }

    // Check access
    if (session.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    session.isActive = false;
    await session.save();

    res.json({
      success: true,
      message: "Session ended",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

