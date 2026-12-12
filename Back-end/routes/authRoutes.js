
import express from "express";

import {
  register,
  login,
  getAllUsers,
  changePassword,
  updateUser,
  deleteUser,
} from "../controller/authController.js";

import { verifyToken, verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public Routes
router.post("/register", register);
router.post("/login", login);

// Logged-in User Routes
router.patch("/change-password", verifyToken, changePassword);

// Admin Only Routes
router.get("/users", verifyToken, verifyAdmin, getAllUsers);
router.patch("/users/:id", verifyToken, verifyAdmin, updateUser);
router.delete("/users/:id", verifyToken, verifyAdmin, deleteUser);

export default router;
