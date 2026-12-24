
const User = require("../models/user");
const Post = require("../models/post");

const getPublicProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("name bio avatar createdAt");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const posts = await Post.find({
      author: req.params.id,
      status: "published"
    })
      .sort({ createdAt: -1 })
      .select("title slug content coverImage tags createdAt");

    res.status(200).json({
      user,
      posts
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to load public profile",
      error: error.message
    });
  }
};

// Export the controller function
module.exports = {
  getPublicProfile
};
