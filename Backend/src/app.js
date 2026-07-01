import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  }),
);

app.get("/health", (req, res) => {
  res.json({ message: "API running successfully" });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// 404 handler — kisi bhi undefined route ke liye
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Global error handler — koi bhi uncaught error yaha catch hoga
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal server error" });
});

export default app;
