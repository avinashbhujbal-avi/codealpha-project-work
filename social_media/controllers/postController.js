const Post = require("../models/Post");
const User = require("../models/User");

const postController = {
  
  showHome: async (req, res) => {
    try {
      const posts = await Post.find()
        .populate("author", "username profilePicture fullName")
        .populate("likes", "username")
        .populate("comments.user", "username profilePicture")
        .sort({ createdAt: -1 })
        .limit(20);

      res.render("home", { posts });
    } catch (err) {
      res.render("home", { posts: [] });
    }
  },

  showUpload: (req, res) => {
    res.render("upload", { error: null });
  },

  createPost: async (req, res) => {
    try {
      const { caption } = req.body;

      if (!req.file) {
        return res.render("upload", {
          error: "Please select an image to upload"
        });
      }

      const imagePath = "/uploads/" + req.file.filename;

      const post = new Post({
        image: imagePath,
        caption: caption || "",
        author: req.session.user.id
      });

      await post.save();

      await User.findByIdAndUpdate(req.session.user.id, {
        $push: { posts: post._id }
      });

      req.session.message = {
        type: "success",
        text: "Post created successfully!"
      };

      res.redirect("/");
    } catch (err) {
      res.render("upload", {
        error: "Failed to create post. Try again."
      });
    }
  },

  likePost: async (req, res) => {
    try {
      const postId = req.params.id;
      const userId = req.session.user.id;

      const post = await Post.findById(postId);

      if (!post) {
        return res.status(404).json({
          success: false,
          error: "Post not found"
        });
      }

      const hasLiked = post.likes.includes(userId);

      if (hasLiked) {
        post.likes.pull(userId);
      } else {
        post.likes.push(userId);
      }

      await post.save();

      res.json({
        success: true,
        likes: post.likes.length,
        hasLiked: !hasLiked
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Server error"
      });
    }
  },

  addComment: async (req, res) => {
    try {
      const postId = req.params.id;
      const { text } = req.body;
      const userId = req.session.user.id;

      if (!text || text.trim() === "") {
        return res.status(400).json({
          success: false,
          error: "Comment cannot be empty"
        });
      }

      const post = await Post.findById(postId);

      if (!post) {
        return res.status(404).json({
          success: false,
          error: "Post not found"
        });
      }

      post.comments.push({
        user: userId,
        text: text.trim()
      });

      await post.save();
      await post.populate("comments.user", "username profilePicture");

      const newComment = post.comments[post.comments.length - 1];

      res.json({
        success: true,
        comment: newComment
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        error: "Server error"
      });
    }
  }
};

module.exports = postController;
