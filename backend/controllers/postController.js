const Post = require("../models/post");

// Treat typed text as plain text, so "C++" does not break the search
const escapeRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// CREATE POST
const createPost = async (req, res) => {
  try {
    const {
      title,
      content,
      coverImage,
      tags,
      status
    } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required"
      });
    }

    const slug =
      title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "-" +
      Date.now();

    const post = await Post.create({
      title,
      slug,
      content,
      coverImage: coverImage || "",
      tags: Array.isArray(tags) ? tags : [],
      status: status === "published" ? "published" : "draft",
      author: req.user
    });

    res.status(201).json({
      message: "Post created successfully",
      post
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET ALL PUBLISHED POSTS WITH SEARCH
const getAllPosts = async (req, res) => {
  try {
    const { search } = req.query;

    let filter = {
      status: "published"
    };

    if (search) {
      filter.title = {
        $regex: escapeRegex(search),
        $options: "i"
      };
    }

    const posts = await Post.find(filter)
      .populate("author", "name avatar")
      .sort({ createdAt: -1 });

    res.json({
      posts
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET SINGLE PUBLISHED POST
const getSinglePost = async (req, res) => {
  try {
    const post = await Post.findOne({
      slug: req.params.slug,
      status: "published"
    }).populate("author", "name avatar bio");

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    res.json({
      post
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET LOGGED-IN USER POSTS
const getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({
      author: req.user
    }).sort({ createdAt: -1 });

    res.json({
      posts
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// UPDATE POST
const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    if (post.author.toString() !== req.user.toString()) {
      return res.status(403).json({
        message: "You are not allowed to edit this post"
      });
    }

    const {
      title,
      content,
      coverImage,
      tags,
      status
    } = req.body;

    if (title !== undefined) {
      post.title = title;
      post.slug =
        title
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") +
        "-" +
        Date.now();
    }

    if (content !== undefined) post.content = content;
    if (coverImage !== undefined) post.coverImage = coverImage;
    if (Array.isArray(tags)) post.tags = tags;

    if (status !== undefined) {
      if (!["draft", "published"].includes(status)) {
        return res.status(400).json({
          message: "Invalid post status"
        });
      }

      post.status = status;
    }

    await post.save();

    res.json({
      message: "Post updated successfully",
      post
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// DELETE POST
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    if (post.author.toString() !== req.user.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this post"
      });
    }

    await post.deleteOne();

    res.json({
      message: "Post deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createPost,
  getAllPosts,
  getSinglePost,
  getMyPosts,
  updatePost,
  deletePost
};