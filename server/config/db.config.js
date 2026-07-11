const { default: mongoose } = require("mongoose");

exports.dbConfig = () => {
  const dbUrl = process.env.DB_URL || "mongodb://127.0.0.1:27017/niketon";

  mongoose
    .connect(dbUrl)
    .then(() => {
      console.log("Database is Connected.........");
    })
    .catch((err) => {
      console.log(err.message);
    });
};
