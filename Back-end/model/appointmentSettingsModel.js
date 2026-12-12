import mongoose from "mongoose";

const appointmentSettingsSchema = new mongoose.Schema(
    {
        settingsKey: {
            type: String,
            default: "main",
            unique: true
        },

        defaultMode: {
            type: String,
            enum: ["In Person", "Online"],
            default: "In Person"
        },

        autoConfirmPaid: {
            type: Boolean,
            default: true
        },

        timeSlots: {
            type: [String],
            default: ["10:00", "11:00", "12:00", "16:00"]
        }
    },
    {
        timestamps: true
    }
);

const AppointmentSettings = mongoose.model(
    "AppointmentSettings",
    appointmentSettingsSchema
);

export default AppointmentSettings;