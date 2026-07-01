import express from "express";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  userProfile,
} from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/authorize.js";

const router = express.Router();

// self profile
router.get("/profile", authMiddleware, userProfile);

// admin only
router.get("/get", authMiddleware, authorize("admin"), getAllUsers);
router.delete("/delete/:id", authMiddleware, authorize("admin"), deleteUser);
router.get("/admin", authMiddleware, authorize("admin"), (req, res) => {
  res.json({ message: "Welcome Admin" });
});

// logged in users
router.get("/get/:id", authMiddleware, getUserById);
router.put("/update/:id", authMiddleware, updateUser);

export default router;
