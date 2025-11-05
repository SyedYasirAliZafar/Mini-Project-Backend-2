import mongoose from "mongoose";
import config from 'config'
import debug from "debug";

const log = debug("development:mongoose");

mongoose
.connect(`${config.get("MONGODB_URI")}/miniProject2`, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => log("✅ MongoDB connected successfully"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

export const DB = mongoose.connection;
