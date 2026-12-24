
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createPost,
  getAllPosts,
  getSinglePost,
  getMyPosts,
  updatePost,
  deletePost
} = require("../controllers/postController");

// Public routes
router.get("/", getAllPosts);

// Protected routes
// Keep this route BEFORE /:slug
router.get("/my-posts", protect, getMyPosts);

router.post("/", protect, createPost);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

// Single published blog
// Keep this dynamic route LAST
router.get("/:slug", getSinglePost);

module.exports = router;
