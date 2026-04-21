// models/User.ts
import mongoose, { Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  password: string;
  role: "user" | "admin";
  otp?: string;
  otpExpiry?: Date;
  isVerified: boolean;
}

const userSchema = new mongoose.Schema<IUser>({
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["user", "admin"], default: "user" },
  otp: String,
  otpExpiry: Date,
  isVerified: { type: Boolean, default: false },
});

export default mongoose.model<IUser>("User", userSchema);