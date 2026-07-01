import express from "express";
import {
  signUp,
  login,
  verifyOtp,
  resendOtp,
  regenerateAccessToken,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signUp);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);
router.post("/login", login);
router.post("/regenerate-token", regenerateAccessToken);

export default router;
