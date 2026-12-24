
const express = require("express");

const router = express.Router();

const {
  getAllTags,
  getPostsByTag
} = require("../controllers/tagController");

// Get all tags
router.get("/", getAllTags);

// Get posts by tag
router.get("/:tag", getPostsByTag);

module.exports = router;
