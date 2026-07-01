import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; // naya footer import kiya
import ProtectedRoute from "./components/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import VerifyOtp from "./pages/VerifyOtp";
import Dashboard from "./pages/Dashboard";
import AdminPanel from "./pages/AdminPanel";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar har page pe upar dikhega */}
      <Navbar />

      {/* flex-grow taaki footer hamesha page ke bottom pe hi rahe, chahe content chhota ho */}
      <div className="flex-grow">
        {/* Yahan par route ke hisab se sahi page load hoga */}
        <Routes>
          {/* Public pages - koi bhi dekh sakta hai */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />

          {/* Protected page - sirf login user hi dekh sakta hai */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Admin only page - sirf role="admin" wale dekh sakte hain */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly={true}>
                <AdminPanel />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>

      {/* Footer har page pe niche dikhega */}
      <Footer />
    </div>
  );
}

export default App;
