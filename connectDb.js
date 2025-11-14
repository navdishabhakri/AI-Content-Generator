const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect("mongodb+srv://navdishaaaa:xpNEJUSTh1sk6hP7@cluster0.trxg9ks.mongodb.net/navu-mern-ai?retryWrites=true&w=majority&appName=Cluster0");
    console.log(`MongoDB connected ${conn.connection.host}`);
  } catch (e) {
    console.log(`Error connecting to MongoDB ${e.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
