import { createContext, useState, useContext } from "react";

// Context banaya - isse hum "user login hai ya nahi" ye info kisi bhi component me use kar sakte hain
const AuthContext = createContext();

// Ye ek custom hook hai jisse hum easily context use kar sakte hain
// (isse baar baar useContext(AuthContext) likhne ki zarurat nahi padegi)
export const useAuth = () => useContext(AuthContext);

// AuthProvider component - App.jsx me pura app isse wrap kiya gaya hai
export const AuthProvider = ({ children }) => {
  // Page refresh hone par bhi login state bani rahe, isliye localStorage se initial value uthayi
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // LOGIN function - signup/login ke baad ye call hoga
  const login = (userData, accessToken, refreshToken) => {
    // User data aur tokens ko localStorage me save kiya taaki refresh hone par login state na jaaye
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);
    setUser(userData);
  };

  // LOGOUT function - localStorage clear karke user ko null kar diya
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
