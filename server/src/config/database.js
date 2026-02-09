const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      `mongodb+srv://${process.env.DbUserName}:${process.env.DbPassword}@storagedatadb.kvzwohn.mongodb.net/${process.env.DbName}?retryWrites=true&w=majority`
    );
    console.log("Database connected ✅");
  } catch (err) {
    console.error("Database connection failed ❌", err);
  }
};

module.exports = connectDB;
