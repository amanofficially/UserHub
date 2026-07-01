import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, login } = useAuth();

  const [profile, setProfile] = useState(null); // backend se aayi profile
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(""); // success/error message
  const [isEditing, setIsEditing] = useState(false);

  // Edit form ka data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "", // khali rakhenge, sirf tab bhejenge jab user kuch type kare
  });

  // Component load hote hi profile fetch karo
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      // Backend route: GET /api/users/profile (protected route, token lagta hai)
      const res = await api.get("/users/profile");
      setProfile(res.data.data);
      setFormData({
        name: res.data.data.name,
        email: res.data.data.email,
        password: "",
      });
    } catch (err) {
      setMessage("Profile load nahi ho payi. Dobara login karein.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Update profile form submit
  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage("");

    // Sirf wahi fields bhejo jo khali nahi hai
    const updates = {
      name: formData.name,
      email: formData.email,
    };
    if (formData.password) {
      updates.password = formData.password;
    }

    try {
      // Backend route: PUT /api/users/update/:id
      const res = await api.put(`/users/update/${profile._id}`, updates);
      setProfile(res.data.data);
      setMessage("Profile update ho gayi!");
      setIsEditing(false);

      // Navbar me naam turant update dikhe isliye context ka user bhi refresh kar diya
      const currentAccessToken = localStorage.getItem("accessToken");
      const currentRefreshToken = localStorage.getItem("refreshToken");
      login(res.data.data, currentAccessToken, currentRefreshToken);
    } catch (err) {
      setMessage(err.response?.data?.message || "Update fail ho gaya");
    }
  };

  if (loading) {
    return <p className="text-center mt-20 text-slate-500">Loading...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">My Dashboard</h1>

      {message && (
        <div className="bg-primary-50 text-primary-700 text-sm px-4 py-3 rounded-lg mb-4">
          {message}
        </div>
      )}

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-8">
        {/* Header row with avatar circle */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-2xl font-bold">
            {profile?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-800">
              {profile?.name}
            </h2>
            <span className="inline-block mt-1 bg-slate-100 text-slate-600 text-xs px-3 py-1 rounded-full capitalize">
              {profile?.role}
            </span>
          </div>
        </div>

        {!isEditing ? (
          // ===== VIEW MODE =====
          <div className="space-y-3">
            <p className="text-slate-600">
              <span className="font-medium text-slate-800">Email:</span>{" "}
              {profile?.email}
            </p>
            <p className="text-slate-600">
              <span className="font-medium text-slate-800">
                Joined on:
              </span>{" "}
              {new Date(profile?.createdAt).toLocaleDateString()}
            </p>

            <button
              onClick={() => setIsEditing(true)}
              className="mt-4 bg-primary-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-primary-700 transition"
            >
              Edit Profile
            </button>
          </div>
        ) : (
          // ===== EDIT MODE =====
          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                New Password (optional)
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Blank chhod dein agar change nahi karni"
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-primary-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-primary-700 transition"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="bg-slate-100 text-slate-700 px-5 py-2 rounded-lg font-medium hover:bg-slate-200 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
