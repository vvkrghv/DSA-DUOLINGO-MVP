import ForumPost from "../models/ForumPost.js";
import PeerReview from "../models/PeerReview.js";
import Submission from "../models/Submission.js";

export const createForumPost = async (req, res) => {
  try {
    const { title, content, problemId, tags, language } = req.body;

    const post = await ForumPost.create({
      author: req.user.id,
      problem: problemId,
      title,
      content,
      language: language || req.user.preferences?.language || "en",
      tags: tags || [],
    });

    await post.populate("author", "username avatar");

    res.status(201).json({
      success: true,
      post,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getForumPosts = async (req, res) => {
  try {
    const { problemId, tag, search, page = 1, limit = 20 } = req.query;

    const query = {};

    if (problemId) {
      query.problem = problemId;
    }

    if (tag) {
      query.tags = tag;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const posts = await ForumPost.find(query)
      .populate("author", "username avatar")
      .populate("problem", "title slug")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await ForumPost.countDocuments(query);

    res.json({
      success: true,
      posts,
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

export const getForumPost = async (req, res) => {
  try {
    const post = await ForumPost.findById(req.params.id)
      .populate("author", "username avatar")
      .populate("problem", "title slug")
      .populate("comments.author", "username avatar");

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    res.json({
      success: true,
      post,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const addComment = async (req, res) => {
  try {
    const { content } = req.body;

    const post = await ForumPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    post.comments.push({
      author: req.user.id,
      content,
    });

    await post.save();
    await post.populate("comments.author", "username avatar");

    res.json({
      success: true,
      post,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const votePost = async (req, res) => {
  try {
    const { type } = req.body; // "upvote" or "downvote"

    const post = await ForumPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    const userId = req.user.id.toString();

    if (type === "upvote") {
      if (post.upvotes.includes(userId)) {
        post.upvotes = post.upvotes.filter((id) => id.toString() !== userId);
      } else {
        post.upvotes.push(userId);
        post.downvotes = post.downvotes.filter((id) => id.toString() !== userId);
      }
    } else if (type === "downvote") {
      if (post.downvotes.includes(userId)) {
        post.downvotes = post.downvotes.filter((id) => id.toString() !== userId);
      } else {
        post.downvotes.push(userId);
        post.upvotes = post.upvotes.filter((id) => id.toString() !== userId);
      }
    }

    await post.save();

    res.json({
      success: true,
      post,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createPeerReview = async (req, res) => {
  try {
    const { submissionId, ratings, feedback, suggestions } = req.body;

    const submission = await Submission.findById(submissionId);

    if (!submission) {
      return res.status(404).json({
        success: false,
        message: "Submission not found",
      });
    }

    // Check if reviewer is not the same as reviewee
    if (submission.user.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: "Cannot review your own submission",
      });
    }

    const review = await PeerReview.create({
      submission: submissionId,
      reviewer: req.user.id,
      reviewee: submission.user,
      ratings,
      feedback,
      suggestions: suggestions || [],
    });

    await review.populate("reviewer", "username avatar");
    await review.populate("reviewee", "username avatar");

    res.status(201).json({
      success: true,
      review,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getPeerReviews = async (req, res) => {
  try {
    const { submissionId, userId } = req.query;

    const query = {};

    if (submissionId) {
      query.submission = submissionId;
    }

    if (userId) {
      query.reviewee = userId;
    }

    const reviews = await PeerReview.find(query)
      .populate("reviewer", "username avatar")
      .populate("reviewee", "username avatar")
      .populate("submission", "code language")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

