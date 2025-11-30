// check if user is logged in
const requireAuth = (req, res, next) => {
  if (!req.session.user) {
    req.session.message = {
      type: "error",
      text: "Please log in first"
    };
    return res.redirect("/auth/login");
  }
  next();
};

// check if user is already logged in
const requireGuest = (req, res, next) => {
  if (req.session.user) {
    return res.redirect("/");
  }
  next();
};

module.exports = {
  requireAuth,
  requireGuest
};
