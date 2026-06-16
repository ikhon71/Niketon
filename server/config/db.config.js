const { default: mongoose } = require("mongoose");

exports.dbConfig = () => {
  mongoose
    .connect(process.env.DB_URL)
    .then(() => {
      console.log("Database is Connected.........");
    })
    .catch((err) => {
      console.log(err.message);
    });
};
