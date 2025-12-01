import Problem from "../models/Problem.js";
import Submission from "../models/Submission.js";
import ProgressMetric from "../models/ProgressMetric.js";

class AdaptiveEngine {
  /**
   * Calculate user skill level for a topic
   */
  async calculateSkillLevel(userId, topic) {
    const progress = await ProgressMetric.findOne({ user: userId, topic });
    
    if (!progress) {
      return {
        skillLevel: "beginner",
        masteryScore: 0,
        accuracy: 0,
        averageTime: 0,
      };
    }

    const { metrics } = progress;
    let skillLevel = "beginner";
    
    if (metrics.masteryScore >= 80) {
      skillLevel = "expert";
    } else if (metrics.masteryScore >= 60) {
      skillLevel = "advanced";
    } else if (metrics.masteryScore >= 40) {
      skillLevel = "intermediate";
    }

    return {
      skillLevel,
      masteryScore: metrics.masteryScore,
      accuracy: metrics.accuracy,
      averageTime: metrics.averageTime,
    };
  }

  /**
   * Get next problem based on user performance
   */
  async getNextProblem(userId, options = {}) {
    const { topic, difficulty, ladder } = options;
    
    // Get user's weakest and strongest topics
    const allProgress = await ProgressMetric.find({ user: userId });
    
    let weakestTopic = null;
    let lowestMastery = 100;
    
    allProgress.forEach((progress) => {
      if (progress.metrics.masteryScore < lowestMastery) {
        lowestMastery = progress.metrics.masteryScore;
        weakestTopic = progress.topic;
      }
    });

    // Determine target topic
    const targetTopic = topic || weakestTopic || "arrays";
    
    // Get user skill level for target topic
    const skillData = await this.calculateSkillLevel(userId, targetTopic);
    
    // Determine difficulty based on skill level
    let targetDifficulty = difficulty;
    if (!targetDifficulty) {
      if (skillData.skillLevel === "beginner") {
        targetDifficulty = "easy";
      } else if (skillData.skillLevel === "intermediate") {
        targetDifficulty = "medium";
      } else if (skillData.skillLevel === "advanced") {
        targetDifficulty = "hard";
      } else {
        targetDifficulty = "hard";
      }
    }

    // Get problems user hasn't solved yet
    const solvedProblems = await Submission.distinct("problem", {
      user: userId,
      status: "accepted",
    });

    // Build query
    const query = {
      isActive: true,
      _id: { $nin: solvedProblems },
    };

    if (targetTopic) {
      query.topics = targetTopic;
    }

    if (targetDifficulty) {
      query.difficulty = targetDifficulty;
    }

    if (ladder) {
      query.ladder = ladder;
    }

    // Find problems matching criteria
    let problems = await Problem.find(query).limit(10);

    // If no problems found, try with easier difficulty
    if (problems.length === 0 && targetDifficulty !== "easy") {
      query.difficulty = targetDifficulty === "hard" ? "medium" : "easy";
      problems = await Problem.find(query).limit(10);
    }

    // If still no problems, get any unsolved problem
    if (problems.length === 0) {
      problems = await Problem.find({
        isActive: true,
        _id: { $nin: solvedProblems },
      }).limit(10);
    }

    // Select random problem from results
    if (problems.length > 0) {
      const randomIndex = Math.floor(Math.random() * problems.length);
      return problems[randomIndex];
    }

    // Fallback: return any problem
    return await Problem.findOne({ isActive: true });
  }

  /**
   * Generate variant problem
   */
  async generateVariant(originalProblemId, variantType = "similar") {
    const original = await Problem.findById(originalProblemId);
    if (!original) return null;

    // Find similar problems (same topics, different difficulty or different problem)
    const variants = await Problem.find({
      _id: { $ne: originalProblemId },
      topics: { $in: original.topics },
      isActive: true,
    }).limit(5);

    if (variants.length > 0) {
      return variants[Math.floor(Math.random() * variants.length)];
    }

    return null;
  }

  /**
   * Update progress metrics after submission
   */
  async updateProgress(userId, problemId, submissionData) {
    const problem = await Problem.findById(problemId);
    if (!problem) return;

    const { status, timeSpent, hintsUsed, isFirstAccept } = submissionData;
    
    // Update or create progress metric for each topic
    for (const topic of problem.topics) {
      let progress = await ProgressMetric.findOne({
        user: userId,
        topic,
      });

      if (!progress) {
        progress = new ProgressMetric({
          user: userId,
          topic,
          metrics: {
            totalAttempts: 0,
            correctAttempts: 0,
            accuracy: 0,
            averageTime: 0,
            averageHintsUsed: 0,
            skillLevel: "beginner",
            masteryScore: 0,
          },
        });
      }

      // Update metrics
      progress.metrics.totalAttempts += 1;
      
      if (status === "accepted") {
        progress.metrics.correctAttempts += 1;
      }

      // Calculate accuracy
      progress.metrics.accuracy =
        (progress.metrics.correctAttempts / progress.metrics.totalAttempts) * 100;

      // Update average time
      const totalTime = progress.metrics.averageTime * (progress.metrics.totalAttempts - 1) + (timeSpent || 0);
      progress.metrics.averageTime = totalTime / progress.metrics.totalAttempts;

      // Update average hints
      const totalHints = progress.metrics.averageHintsUsed * (progress.metrics.totalAttempts - 1) + (hintsUsed?.length || 0);
      progress.metrics.averageHintsUsed = totalHints / progress.metrics.totalAttempts;

      // Calculate mastery score (0-100)
      const accuracyWeight = 0.4;
      const speedWeight = 0.3;
      const hintsWeight = 0.3;

      const accuracyScore = progress.metrics.accuracy;
      const speedScore = Math.max(0, 100 - (progress.metrics.averageTime / 60) * 10); // Penalize slow solutions
      const hintsScore = Math.max(0, 100 - progress.metrics.averageHintsUsed * 20); // Penalize hint usage

      progress.metrics.masteryScore =
        accuracyScore * accuracyWeight +
        speedScore * speedWeight +
        hintsScore * hintsWeight;

      // Update skill level
      if (progress.metrics.masteryScore >= 80) {
        progress.metrics.skillLevel = "expert";
      } else if (progress.metrics.masteryScore >= 60) {
        progress.metrics.skillLevel = "advanced";
      } else if (progress.metrics.masteryScore >= 40) {
        progress.metrics.skillLevel = "intermediate";
      } else {
        progress.metrics.skillLevel = "beginner";
      }

      progress.metrics.lastPracticed = new Date();

      // Add trend data
      progress.trends.push({
        date: new Date(),
        accuracy: progress.metrics.accuracy,
        speed: progress.metrics.averageTime,
        problemsSolved: progress.metrics.correctAttempts,
      });

      // Keep only last 30 days of trends
      if (progress.trends.length > 30) {
        progress.trends = progress.trends.slice(-30);
      }

      await progress.save();
    }
  }

  /**
   * Get user's strongest and weakest topics
   */
  async getUserSkillProfile(userId) {
    const allProgress = await ProgressMetric.find({ user: userId });

    const profile = {
      strongest: [],
      weakest: [],
      allTopics: [],
    };

    allProgress.forEach((progress) => {
      const topicData = {
        topic: progress.topic,
        masteryScore: progress.metrics.masteryScore,
        skillLevel: progress.metrics.skillLevel,
        accuracy: progress.metrics.accuracy,
      };

      profile.allTopics.push(topicData);

      if (progress.metrics.masteryScore >= 60) {
        profile.strongest.push(topicData);
      } else if (progress.metrics.masteryScore < 40) {
        profile.weakest.push(topicData);
      }
    });

    // Sort by mastery score
    profile.strongest.sort((a, b) => b.masteryScore - a.masteryScore);
    profile.weakest.sort((a, b) => a.masteryScore - b.masteryScore);

    return profile;
  }
}

export default new AdaptiveEngine();

