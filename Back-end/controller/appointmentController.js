import Appointment from "../model/appointmentModel.js";

const ALLOWED_STATUSES = ["Pending", "Confirmed", "Cancelled", "Completed"];

// CREATE APPOINTMENT
export const createAppointment = async (req, res) => {
  try {
    const {
      fullName,
      mobileNumber,
      email,
      service,
      consultationMode,
      date,
      timeSlot,
      message,
      agreeTerms,
      amount,
      paymentStatus,
      paymentMethod,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      status,
    } = req.body;

    // Required field validation
    if (!fullName || !mobileNumber || !service || !date || !timeSlot) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    if (agreeTerms !== true) {
      return res.status(400).json({
        success: false,
        message: "Please accept the terms and conditions.",
      });
    }

    // Check whether payment is completed
    const isPaymentDone =
      paymentStatus === "Paid" ||
      Boolean(razorpayPaymentId && String(razorpayPaymentId).trim());

    const resolvedPaymentStatus = isPaymentDone
      ? "Paid"
      : paymentStatus === "Failed"
      ? "Failed"
      : "Pending";

    // Payment ho gayi ho to status "Confirmed", warna request ka valid status ya "Pending"
    const resolvedStatus = isPaymentDone
      ? "Confirmed"
      : ALLOWED_STATUSES.includes(status)
      ? status
      : "Pending";

    // Create appointment
    const appointment = await Appointment.create({
      fullName,
      mobileNumber,
      email,
      service,
      consultationMode,
      date,
      timeSlot,
      message,
      agreeTerms,
      amount: Number(amount) || 0,
      paymentStatus: resolvedPaymentStatus,
      paymentMethod: paymentMethod || "Razorpay",
      razorpayOrderId: razorpayOrderId || "",
      razorpayPaymentId: razorpayPaymentId || "",
      razorpaySignature: razorpaySignature || "",
      status: resolvedStatus,
    });

    return res.status(201).json({
      success: true,
      message: "Appointment booked successfully.",
      appointment,
    });
  } catch (error) {
    console.error("Create Appointment Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to book appointment.",
    });
  }
};

// GET ALL APPOINTMENTS
export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      total: appointments.length,
      appointments,
    });
  } catch (error) {
    console.error("Get Appointments Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch appointments.",
    });
  }
};

// GET SINGLE APPOINTMENT
export const getAppointmentById = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found.",
      });
    }

    return res.status(200).json({
      success: true,
      appointment,
    });
  } catch (error) {
    console.error("Get Appointment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch appointment.",
    });
  }
};

// UPDATE APPOINTMENT STATUS
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment status.",
      });
    }

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Appointment status updated successfully.",
      appointment,
    });
  } catch (error) {
    console.error("Update Appointment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update appointment status.",
    });
  }
};

// DELETE APPOINTMENT
export const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findByIdAndDelete(id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Appointment deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Appointment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete appointment.",
    });
  }
};