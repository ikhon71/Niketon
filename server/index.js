require("dotenv").config();
const express = require("express");
const { dbConfig } = require("./config/db.config");
const router = require("./route");
const { globalErrorhandling } = require("./utils/globalErrorhandling");

dbConfig();

const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());

//localhost:3000/api
app.use("/api", router);
app.use(globalErrorhandling);

if (require.main === module) {
  app.listen(port, () => {
    console.log(`App is running on port ${port}`);
  });
}

module.exports = app;
