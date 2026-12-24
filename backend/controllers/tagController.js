
const Post = require("../models/post");

// Get all tags with published post counts
const getAllTags = async (req, res) => {
  try {
    const tags = await Post.aggregate([
      {
        $match: {
          status: "published"
        }
      },
      {
        $unwind: "$tags"
      },
      {
        $group: {
          _id: {
            $toLower: "$tags"
          },
          count: {
            $sum: 1
          }
        }
      },
      {
        $sort: {
          count: -1
        }
      }
    ]);

    res.status(200).json(tags);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch tags",
      error: error.message
    });
  }
};

// Get published posts by tag
const getPostsByTag = async (req, res) => {
  try {
    const tag = req.params.tag;

    const posts = await Post.find({
      status: "published",
      tags: {
        $regex: `^${tag}$`,
        $options: "i"
      }
    })
      .populate("author", "name avatar")
      .sort({ createdAt: -1 });

    res.status(200).json(posts);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch posts by tag",
      error: error.message
    });
  }
};

module.exports = {
  getAllTags,
  getPostsByTag
};
