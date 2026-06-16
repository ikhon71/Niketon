const express = require("express");
const router = express.Router();
const authRouter = require("./auth");

//localhost:3000/api/v1/auth
router.use("/auth", authRouter);
module.exports = router;
