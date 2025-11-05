import mongoose from "mongoose";

mongoose.connect("mongodb://127.0.0.1:27017/miniProject2", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

export const DB = mongoose.connection;
