import { useEffect, useState } from "react";
import api from "../api/axios";

const AdminPanel = () => {
  const [users, setUsers] = useState([]); // sabhi users ki list
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Edit karte waqt kaunsa user select hai, uska data yahan rakhenge
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", role: "user" });

  // Page load hote hi sabhi users fetch karo
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      // Backend route: GET /api/users/get -> sabhi users deta hai
      const res = await api.get("/users/get");
      setUsers(res.data.data);
    } catch (err) {
      setMessage("Users load nahi ho paye.");
    } finally {
      setLoading(false);
    }
  };

  // Delete button click hone par
  const handleDelete = async (id) => {
    // Confirm kar liya taaki galti se delete na ho jaye
    const isSure = window.confirm("Kya aap sach me is user ko delete karna chahte hain?");
    if (!isSure) return;

    try {
      // Backend route: DELETE /api/users/delete/:id
      await api.delete(`/users/delete/${id}`);
      setMessage("User delete ho gaya.");
      // List me se turant hata diya (dubara fetch karne ki zarurat nahi)
      setUsers(users.filter((u) => u._id !== id));
    } catch (err) {
      setMessage(err.response?.data?.message || "Delete fail ho gaya");
    }
  };

  // Edit button click karne par form ko us user ke data se bhar do
  const startEdit = (user) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email, role: user.role });
    setMessage("");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Edit form submit hone par update API call
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      // Backend route: PUT /api/users/update/:id
      const res = await api.put(`/users/update/${editingUser._id}`, formData);

      // List me us user ka data update kar diya
      setUsers(
        users.map((u) => (u._id === editingUser._id ? res.data.data : u)),
      );

      setMessage("User update ho gaya!");
      setEditingUser(null); // modal band kar diya
    } catch (err) {
      setMessage(err.response?.data?.message || "Update fail ho gaya");
    }
  };

  if (loading) {
    return <p className="text-center mt-20 text-slate-500">Loading users...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Admin Panel</h1>
          <p className="text-slate-500 text-sm">
            Total Users: {users.length}
          </p>
        </div>
      </div>

      {message && (
        <div className="bg-primary-50 text-primary-700 text-sm px-4 py-3 rounded-lg mb-4">
          {message}
        </div>
      )}

      {/* ===== USERS TABLE ===== */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-600 text-sm">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Joined</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-t border-slate-100 text-sm">
                <td className="px-6 py-4 font-medium text-slate-800">
                  {u.name}
                </td>
                <td className="px-6 py-4 text-slate-600">{u.email}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                      u.role === "admin"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-500">
                  {new Date(u.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right space-x-3">
                  <button
                    onClick={() => startEdit(u)}
                    className="text-primary-600 font-medium hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(u._id)}
                    className="text-red-500 font-medium hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <p className="text-center text-slate-400 py-10">
            Koi user nahi mila.
          </p>
        )}
      </div>

      {/* ===== EDIT MODAL ===== */}
      {/* Jab editingUser set hota hai tab hi ye popup dikhega */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-6">
          <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">
            <h2 className="text-xl font-bold text-slate-800 mb-4">
              Edit User
            </h2>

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

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="bg-primary-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-primary-700 transition"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="bg-slate-100 text-slate-700 px-5 py-2 rounded-lg font-medium hover:bg-slate-200 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
