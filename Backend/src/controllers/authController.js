import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateToken.js";
import {
  generateOtp,
  hashOtp,
  compareOtp,
  getOtpExpiry,
} from "../services/otpService.js";
import sendEmail from "../utils/sendEmail.js";
import { otpEmailTemplate } from "../templates/otpEmailTemplate.js";

// ==========================
// SIGNUP
// ==========================
export const signUp = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    // Check Existing User
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // OTP generate karo aur hash karke store karo
    const otp = generateOtp();
    const hashedOtp = await hashOtp(otp);

    // Create User (unverified state me)
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      isVerified: false,
      otp: hashedOtp,
      otpExpiry: getOtpExpiry(),
    });

    // Plain OTP email par bhejo (DB me hamesha hashed hi rehta hai)
    await sendEmail({
      to: user.email,
      subject: "Verify Your Email - OTP",
      html: otpEmailTemplate(otp),
    });

    return res.status(201).json({
      message: "Signup successful. OTP sent to your email for verification.",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// VERIFY EMAIL OTP
// ==========================
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        message: "Email and OTP are required",
      });
    }

    // otp/otpExpiry select:false hain, isliye explicitly select karna padega
    const user = await User.findOne({ email }).select("+otp +otpExpiry");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        message: "Email is already verified",
      });
    }

    if (!user.otp || !user.otpExpiry) {
      return res.status(400).json({
        message: "No OTP found. Please request a new one.",
      });
    }

    // OTP expiry check
    if (user.otpExpiry < new Date()) {
      return res.status(400).json({
        message: "OTP has expired. Please request a new one.",
      });
    }

    // Hashed OTP se compare karo
    const isOtpValid = await compareOtp(otp, user.otp);
    if (!isOtpValid) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    // Mark verified, OTP fields clear karo
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;

    // Verify hote hi seedha login karwa do
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    user.refreshToken = refreshToken;

    await user.save({ validateBeforeSave: false });

    return res.status(200).json({
      message: "Email verified successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// RESEND OTP
// ==========================
export const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        message: "Email is already verified",
      });
    }

    // Naya OTP generate + hash karo
    const otp = generateOtp();
    user.otp = await hashOtp(otp);
    user.otpExpiry = getOtpExpiry();
    await user.save({ validateBeforeSave: false });

    await sendEmail({
      to: user.email,
      subject: "Verify Your Email - OTP",
      html: otpEmailTemplate(otp),
    });

    return res.status(200).json({
      message: "OTP sent successfully to your email",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// LOGIN
// ==========================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // password select:false hai, isliye explicitly select karo
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Unverified user ko login karne se roko
    if (!user.isVerified) {
      return res.status(403).json({
        message: "Please verify your email before logging in",
      });
    }

    // Compare Password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    // Generate Tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // Save Refresh Token
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    return res.status(200).json({
      message: "Login successful",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      accessToken,
      refreshToken,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================
// REFRESH TOKEN
// ==========================
export const regenerateAccessToken = async (req, res) => {
  try {
    const token = req.cookies?.refreshToken || req.body.refreshToken;

    if (!token) {
      return res.status(401).json({
        message: "Refresh token is required",
      });
    }

    // Verify Refresh Token
    const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);

    // refreshToken select:false hai, isliye explicitly select karo
    const user = await User.findById(decoded.id).select("+refreshToken");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Compare with DB
    if (user.refreshToken !== token) {
      return res.status(401).json({
        message: "Invalid refresh token",
      });
    }

    // Generate New Access Token
    const accessToken = generateAccessToken(user);

    return res.status(200).json({
      message: "Access token regenerated successfully",
      accessToken,
    });
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired refresh token",
    });
  }
};
