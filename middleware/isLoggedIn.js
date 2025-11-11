import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const isLoggedIn = async (req, res, next) => {
  // Check if cookie exists
  if (!req.cookies.token) {
    req.flash("error", "You need to login first");
    return res.redirect("/"); 
  }

  try {
    // Verify token
    let decoded = jwt.verify(req.cookies.token, process.env.JWT_KEY);

    // Find user
    let user = await User.findOne({ email: decoded.email })
      .select("-password");

    req.user = user;
    next();
  } catch (err) {
    req.flash("error", "Something went wrong");
    res.redirect("/");
  }
};

export default isLoggedIn;
