import bcrypt from "bcrypt";

const OTP_LENGTH = 6;
const OTP_EXPIRY_MINUTES = 10;

// 6 digit random OTP generate karta hai
export const generateOtp = () => {
  const min = 10 ** (OTP_LENGTH - 1);
  const max = 10 ** OTP_LENGTH - 1;
  return Math.floor(min + Math.random() * (max - min + 1)).toString();
};

// OTP ko hash karta hai — DB me kabhi plain OTP store nahi karte
export const hashOtp = async (otp) => {
  return bcrypt.hash(otp, 10);
};

// User ke entered OTP ko DB ke hashed OTP se compare karta hai
export const compareOtp = async (enteredOtp, hashedOtp) => {
  return bcrypt.compare(enteredOtp, hashedOtp);
};

// OTP ki expiry (10 minutes se ab tak) return karta hai
export const getOtpExpiry = () => {
  return new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);
};
