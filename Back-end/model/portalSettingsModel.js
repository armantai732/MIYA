
import mongoose from "mongoose";

const portalSettingsSchema = new mongoose.Schema(
  {
    settingsKey: {
      type: String,
      default: "main",
      unique: true,
    },

    portalName: {
      type: String,
      required: true,
      trim: true,
    },

    brandSubtitle: {
      type: String,
      default: "",
      trim: true,
    },

    supportEmail: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
    },

    supportPhone: {
      type: String,
      default: "",
      trim: true,
    },

    address: {
      type: String,
      default: "",
      trim: true,
    },

    sidebarQuote: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const PortalSettings = mongoose.model(
  "PortalSettings",
  portalSettingsSchema
);

export default PortalSettings;
