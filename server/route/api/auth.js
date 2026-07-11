const express = require("express");
const {
  signupController,
  loginController,
  profileController,
} = require("../../controllers/auth.controller");
const authenticate = require("../../middleware/auth.middleware");
const router = express.Router();

//localhost:3000/api/v1/auth/signup
router.post("/signup", signupController);
router.post("/login", loginController);
router.get("/profile", authenticate, profileController);

module.exports = router;
