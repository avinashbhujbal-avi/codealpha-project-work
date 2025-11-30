const User = require("../models/User");
const Post = require("../models/Post");

const userController = {
  showProfile: async (req, res) => {
    try {
      const username = req.params.username;

      const user = await User.findOne({ username })
        .populate("followers", "username profilePicture fullName")
        .populate("following", "username profilePicture fullName");

      if (!user) {
        req.session.message = { type: "error", text: "User not found" };
        return res.redirect("/");
      }

      const posts = await Post.find({ author: user._id }).sort({
        createdAt: -1
      });

      const isOwnProfile =
        req.session.user && user._id.toString() === req.session.user.id;

      const isFollowing =
        req.session.user && user.followers.includes(req.session.user.id);

      res.render("profile", {
        profileUser: user,
        posts,
        isOwnProfile,
        isFollowing
      });
    } catch (err) {
      req.session.message = { type: "error", text: "User not found" };
      res.redirect("/");
    }
  },
 //foll function
  followUser: async (req, res) => {
    try {
      const targetUserId = req.params.id;
      const currentUserId = req.session.user.id;

      if (targetUserId === currentUserId) {
        return res
          .status(400)
          .json({ success: false, error: "Cannot follow yourself" });
      }

      const targetUser = await User.findById(targetUserId);
      const currentUser = await User.findById(currentUserId);

      if (!targetUser || !currentUser) {
        return res
          .status(404)
          .json({ success: false, error: "User not found" });
      }

      const isFollowing = currentUser.following.includes(targetUserId);

      if (isFollowing) {
        await User.findByIdAndUpdate(currentUserId, {
          $pull: { following: targetUserId }
        });
        await User.findByIdAndUpdate(targetUserId, {
          $pull: { followers: currentUserId }
        });
      } else {
        await User.findByIdAndUpdate(currentUserId, {
          $push: { following: targetUserId }
        });
        await User.findByIdAndUpdate(targetUserId, {
          $push: { followers: currentUserId }
        });
      }

      const updatedUser = await User.findById(targetUserId);

      res.json({
        success: true,
        followers: updatedUser.followers.length,
        isFollowing: !isFollowing
      });
    } catch (err) {
      res.status(500).json({ success: false, error: "Server error" });
    }
  },
//search function
  searchUsers: async (req, res) => {
    try {
      const searchQuery = req.query.q || "";

      if (!searchQuery.trim()) {
        return res.render("search", {
          users: [],
          searchQuery: "",
          message: "Enter a username or name to search"
        });
      }

      const users = await User.find({
        $or: [
          { username: { $regex: searchQuery, $options: "i" } },
          { fullName: { $regex: searchQuery, $options: "i" } }
        ]
      }).select("username fullName profilePicture followers");

      res.render("search", {
        users,
        searchQuery,
        message: users.length === 0 ? "No users found" : ""
      });
    } catch (err) {
      res.render("search", {
        users: [],
        searchQuery: "",
        message: "Search failed. Please try again."
      });
    }
  }
};

module.exports = userController;
