import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";

const registerUser = async (req, res) => {
  try {
    const { email, fullname, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).send("User already exists");

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      email,
      fullname,
      password: hash,
    });

    // Generate token
    const token = generateToken(user);
    res.cookie("token", token);

    res.status(201).send("User created successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      req.flash("error", "Email or password is incorrect ❌");
      return res.redirect("/"); // redirect back to login page
    }

    bcrypt.compare(password, user.password, (err, result) => {
      if (err) {
        req.flash("error", "Server error, please try again later");
        return res.redirect("/");
      }

      if (result) {
        const token = generateToken(user);
        res.cookie("token", token);
        req.flash("success", "Login successful ✅");
        return res.redirect("/shop");
      } else {
        req.flash("error", "Email or password is incorrect ❌");
        return res.redirect("/");
      }
    });
  } catch (error) {
    req.flash("error", "Something went wrong: " + error.message);
    res.redirect("/");
  }
};


const logoutUser = async (req, res) =>{
    res.clearCookie("token")
    req.flash("success", "You have logged out successfully")
    res.redirect("/")
}

export {registerUser, loginUser, logoutUser}
