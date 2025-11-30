const jwt = require("jsonwebtoken");

const authJWT = (req, res, next) => {
  const token = req.cookies.token;
  
  if (!token) {
    req.flash("error", "Please login first");

    return res.redirect("/login");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.clearCookie("token");
    req.flash("error", "Session expired");
    res.redirect("/login");
  }
};

const ensureUser = (req, res, next) => {
  
  if (req.user && !req.user.gstin) {
    return next();
  }
  req.flash("error", "Please login as user");
  res.redirect("/login");
};

const ensureOwner = (req, res, next) => {
  if (req.user && req.user.gstin) {
    return next();
  }
  req.flash("error", "Please login as owner");
  res.redirect("/login");
};

module.exports = { authJWT, ensureUser, ensureOwner };