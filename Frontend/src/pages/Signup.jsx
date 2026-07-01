import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

const Signup = () => {
  const navigate = useNavigate();

  // Form ka saara data ek hi object me rakha - beginner friendly tarika
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user", // default role "user" rakha, dropdown se admin bhi select kar sakte hain
  });

  const [error, setError] = useState(""); // error message dikhane ke liye
  const [loading, setLoading] = useState(false); // button disable/loading state ke liye

  // Har input field change hone par ye function chalega
  const handleChange = (e) => {
    setFormData({
      ...formData, // purana data waisa hi rakho
      [e.target.name]: e.target.value, // sirf jo field change hui usko update karo
    });
  };

  // Form submit hone par signup API call hogi
  const handleSubmit = async (e) => {
    e.preventDefault(); // page reload hone se roka
    setError("");
    setLoading(true);

    try {
      // Backend route: POST /api/auth/signup
      // Ab signup pe direct login nahi hota - backend email pe OTP bhejta hai
      await api.post("/auth/signup", formData);

      // OTP verify page pe email ke saath bhej diya
      navigate("/verify-otp", { state: { email: formData.email } });
    } catch (err) {
      // Backend se aayi error message dikha do, warna generic message
      setError(err.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md bg-white border border-slate-100 rounded-2xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-1">
          Create your account
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          Sign up karke user management system use karna shuru karein.
        </p>

        {/* Agar error hai to red box me dikhao */}
        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g. Rahul Sharma"
              className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Email field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Password field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              placeholder="At least 6 characters"
              className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Role dropdown - backend User model me sirf "admin" ya "user" allowed hai */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Role
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 text-white py-2.5 rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="text-sm text-slate-500 text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-primary-600 font-medium">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
