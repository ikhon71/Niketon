require("dotenv").config();
const express = require("express");
const { dbConfig } = require("./config/db.config");
const router = require("./route");
dbConfig();

const app = express();
const port = process.env.PORT;

//localhost:3000/api
app.use("/api", router);

app.listen(port, () => {
  console.log(`App is running on port ${port}`);
});
