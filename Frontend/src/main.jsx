import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // routing ke liye
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx"; // login state pura app me share karne ke liye

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* BrowserRouter pura app ko routing ki suvidha deta hai */}
    <BrowserRouter>
      {/* AuthProvider ke andar app hai, isliye har page se login info mil sakti hai */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
