const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const asyncHandler = require("../utils/asyncHandler");

const createToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET || "secret-key",
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" },
  );
};

exports.signupController = asyncHandler(async (req, res) => {
  const { name, email, password, age } = req.body;
  const normalizedEmail = String(email ?? "")
    .trim()
    .toLowerCase();
  const normalizedPassword =
    typeof password === "string" ? password : String(password ?? "");

  if (!name || !normalizedEmail || !normalizedPassword || !age) {
    return res.status(400).json({
      success: false,
      message: "Name, email, password, and age are required",
    });
  }

  if (normalizedPassword.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 6 characters long",
    });
  }

  try {
    const existingUser = await userModel.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already in use",
      });
    }

    const user = await userModel.create({
      name,
      email: normalizedEmail,
      password: normalizedPassword,
      age,
    });
    const token = createToken(user);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

exports.loginController = async (req, res) => {
  const { email, password } = req.body;
  const normalizedEmail = String(email ?? "")
    .trim()
    .toLowerCase();
  const normalizedPassword =
    typeof password === "string" ? password : String(password ?? "");

  if (!normalizedEmail || !normalizedPassword) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  try {
    const user = await userModel.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isMatch = await user.comparePassword(normalizedPassword);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = createToken(user);

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.profileController = async (req, res) => {
  res.status(200).json({ success: true, user: req.user });
};
