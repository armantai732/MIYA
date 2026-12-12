
import AppointmentSettings from "../model/appointmentSettingsModel.js";

// Validate time format: HH:mm
const isValidTime = (time) => {
  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(time);
};


// ================= CREATE APPOINTMENT SETTINGS =================
export const createAppointmentSettings = async (req, res) => {
  try {
    const existing = await AppointmentSettings.findOne({
      settingsKey: "main",
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Appointment settings already exist. Please update them.",
      });
    }

    const {
      defaultMode,
      autoConfirmPaid,
      timeSlots,
    } = req.body;

    if (
      defaultMode !== undefined &&
      !["In Person", "Online"].includes(defaultMode)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid consultation mode",
      });
    }

    const slots = timeSlots ?? ["10:00", "11:00", "12:00", "16:00"];

    if (
      !Array.isArray(slots) ||
      slots.length === 0 ||
      !slots.every(isValidTime) ||
      new Set(slots).size !== slots.length
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid, unique time slots. At least one slot is required.",
      });
    }

    const settings = await AppointmentSettings.create({
      settingsKey: "main",
      defaultMode: defaultMode ?? "In Person",
      autoConfirmPaid: autoConfirmPaid ?? true,
      timeSlots: slots,
    });

    return res.status(201).json({
      success: true,
      message: "Appointment settings created successfully",
      settings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ================= GET APPOINTMENT SETTINGS =================
export const getAppointmentSettings = async (req, res) => {
  try {
    const settings = await AppointmentSettings.findOne({
      settingsKey: "main",
    });

    return res.status(200).json({
      success: true,
      settings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ================= UPDATE APPOINTMENT SETTINGS =================
export const updateAppointmentSettings = async (req, res) => {
  try {
    const {
      defaultMode,
      autoConfirmPaid,
      timeSlots,
    } = req.body;

    const updateData = {};

    if (defaultMode !== undefined) {
      if (!["In Person", "Online"].includes(defaultMode)) {
        return res.status(400).json({
          success: false,
          message: "Invalid consultation mode",
        });
      }

      updateData.defaultMode = defaultMode;
    }

    if (autoConfirmPaid !== undefined) {
      if (typeof autoConfirmPaid !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "autoConfirmPaid must be true or false",
        });
      }

      updateData.autoConfirmPaid = autoConfirmPaid;
    }

    if (timeSlots !== undefined) {
      if (
        !Array.isArray(timeSlots) ||
        timeSlots.length === 0 ||
        !timeSlots.every(isValidTime) ||
        new Set(timeSlots).size !== timeSlots.length
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide valid, unique time slots. At least one slot is required.",
        });
      }

      updateData.timeSlots = timeSlots;
    }

    const settings = await AppointmentSettings.findOneAndUpdate(
      { settingsKey: "main" },
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!settings) {
      return res.status(404).json({
        success: false,
        message: "Appointment settings not found. Please create them first.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Appointment settings updated successfully",
      settings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
