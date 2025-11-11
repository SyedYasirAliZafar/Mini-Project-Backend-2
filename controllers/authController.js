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
    if (!user) return res.status(400).send("Email or Password is incorrect");

    bcrypt.compare(password, user.password, (err, result) => {
      if (err) return res.status(500).send("Server error");

      if (result) {
        const token = generateToken(user);
        res.cookie("token", token);
        return res.send("Login successful ✅");
      } else {
        return res.status(400).send("Email or Password is incorrect");
      }
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
}

const logoutUser = async (req, res) =>{
    res.clearCookie("token")
    req.flash("Success", "You have logged out successfully")
    res.redirect("/")
}

export {registerUser, loginUser}
