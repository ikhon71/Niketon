const express = require("express");
const router = express.Router();
const apiRouter = require("./api/index");

//localhost:3000/api/v1
router.use(process.env.BASE_ROUTE, apiRouter);

module.exports = router;
