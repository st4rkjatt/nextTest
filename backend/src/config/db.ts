// config/db.ts
import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose.connect("mongodb://localhost:27017/nextauth");
  console.log("MongoDB Connected");
};