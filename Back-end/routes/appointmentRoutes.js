
import express from "express";

import {
  createAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  deleteAppointment,
} from "../controller/appointmentController.js";

const router = express.Router();

// CREATE APPOINTMENT
router.post("/", createAppointment);

// GET ALL APPOINTMENTS
router.get("/", getAllAppointments);

// GET SINGLE APPOINTMENT
router.get("/:id", getAppointmentById);

// UPDATE APPOINTMENT STATUS
router.put("/:id/status", updateAppointmentStatus);

// DELETE APPOINTMENT
router.delete("/:id", deleteAppointment);

export default router;