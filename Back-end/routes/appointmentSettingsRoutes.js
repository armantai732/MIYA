
import express from "express";

import {
  createAppointmentSettings,
  getAppointmentSettings,
  updateAppointmentSettings,
} from "../controller/appointmentSettingsController.js";

import {
  verifyToken,
  verifyAdmin,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route: Appointment page can fetch available slots
router.get("/", getAppointmentSettings);

// Admin-only routes
router.post("/", verifyToken, verifyAdmin, createAppointmentSettings);
router.put("/", verifyToken, verifyAdmin, updateAppointmentSettings);

export default router;
