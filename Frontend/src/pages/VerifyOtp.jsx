import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const VerifyOtp = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  // Signup/Login page se email state ke through aata hai
  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState("");

  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  // Agar koi direct is page pe aa gaya bina email ke, to signup pe bhej do
  useEffect(() => {
    if (!location.state?.email) {
      setInfo("Email nahi mila. Neeche apna email daal kar OTP maangein.");
    }
  }, [location.state]);

  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);

    try {
      // Backend route: POST /api/auth/verify-otp
      const response = await api.post("/auth/verify-otp", { email, otp });
      const { data, accessToken, refreshToken } = response.data;

      // Verify hote hi login state save karke aage bhej do
      login(data, accessToken, refreshToken);

      if (data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "OTP verify nahi ho paya");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setInfo("");

    if (!email) {
      setError("Pehle email daalein");
      return;
    }

    setResending(true);
    try {
      // Backend route: POST /api/auth/resend-otp
      await api.post("/auth/resend-otp", { email });
      setInfo("Naya OTP aapke email par bhej diya gaya hai.");
    } catch (err) {
      setError(err.response?.data?.message || "OTP resend nahi ho paya");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md bg-white border border-slate-100 rounded-2xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-1">
          Verify your email
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          Humne aapke email par ek 6-digit OTP bheja hai. Neeche daal kar
          verify karein.
        </p>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {info && (
          <div className="bg-primary-50 text-primary-700 text-sm px-4 py-3 rounded-lg mb-4">
            {info}
          </div>
        )}

        <form onSubmit={handleVerify} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              OTP
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              required
              placeholder="6-digit OTP"
              className="w-full border border-slate-300 rounded-lg px-4 py-2 tracking-[0.5em] text-center font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 text-white py-2.5 rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        <button
          onClick={handleResend}
          disabled={resending}
          className="w-full text-sm text-primary-600 font-medium mt-4 hover:underline disabled:opacity-60"
        >
          {resending ? "Sending..." : "Resend OTP"}
        </button>

        <p className="text-sm text-slate-500 text-center mt-6">
          Already verified?{" "}
          <Link to="/login" className="text-primary-600 font-medium">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default VerifyOtp;
