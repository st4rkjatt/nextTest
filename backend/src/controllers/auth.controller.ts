// controllers/auth.controller.ts
import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User";
import { generateAccessToken, generateRefreshToken } from "../utils/jwt";
import { generateOTP } from "../utils/otp";


export const signup = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hash = await bcrypt.hash(password, 10);

        const otp = generateOTP();

        const user = await User.create({
            email,
            password: hash,
            otp,
            otpExpiry: new Date(Date.now() + 5 * 60 * 1000),
            isVerified: false,
        });

        // 👉 Replace this with email service
        console.log("Signup OTP:", otp);

        res.json({
            message: "Signup successful, OTP sent",
            email: user.email,
        });
    } catch (err) {
        res.status(500).json({ message: "Signup error" });
    }
};

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });



    const otp = generateOTP();
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

    await user.save();
   

    console.log("OTP:", otp); // replace with email/SMS

    res.json({ message: "OTP sent" });
};

export const verifyOtp = async (req: Request, res: Response) => {
    const { email, otp } = req.body;
    console.log("VERIFY OTP CALLED:", email, otp);
    const user = await User.findOne({ email });
    console.log("VERIFY OTP:", user);
    if (!user) return res.status(400).json({ message: "User not found" });
    console.log("VERIFY OTP:", email, otp, user.otp, user.otpExpiry);
    if (user.otp !== otp || user.otpExpiry! < new Date()) {
        return res.status(400).json({ message: "Invalid OTP" });
    }

    user.isVerified = true;
    user.otp = undefined;
    await user.save();

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    res.json({
        user: {
            _id: user._id,
            email: user.email,
            role: user.role,
        },
        accessToken,
        refreshToken,
    });
};


