
import PortalSettings from "../model/portalSettingsModel.js";

// ==============================
// GET PORTAL SETTINGS
// ==============================
export const getPortalSettings = async (req, res) => {
    try {
        let settings = await PortalSettings.findOne({
            settingsKey: "main"
        });

        return res.status(200).json({
            success: true,
            message: "Portal settings fetched successfully",
            settings
        });

    } catch (error) {
        console.log("GET PORTAL SETTINGS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ==============================
// CREATE PORTAL SETTINGS
// ==============================
export const createPortalSettings = async (req, res) => {
    try {
        const existingSettings = await PortalSettings.findOne({
            settingsKey: "main"
        });

        if (existingSettings) {
            return res.status(409).json({
                success: false,
                message: "Portal settings already exist. Please update instead."
            });
        }

        const {
            portalName,
            brandSubtitle,
            supportEmail,
            supportPhone,
            address,
            sidebarQuote
        } = req.body;

        if (!portalName || !portalName.trim()) {
            return res.status(400).json({
                success: false,
                message: "Portal name is required"
            });
        }

        const settings = await PortalSettings.create({
            settingsKey: "main",
            portalName,
            brandSubtitle,
            supportEmail,
            supportPhone,
            address,
            sidebarQuote
        });

        return res.status(201).json({
            success: true,
            message: "Portal settings created successfully",
            settings
        });

    } catch (error) {
        console.log("CREATE PORTAL SETTINGS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// ==============================
// UPDATE PORTAL SETTINGS
// ==============================
export const updatePortalSettings = async (req, res) => {
    try {
        const {
            portalName,
            brandSubtitle,
            supportEmail,
            supportPhone,
            address,
            sidebarQuote
        } = req.body;

        if (!portalName || !portalName.trim()) {
            return res.status(400).json({
                success: false,
                message: "Portal name is required"
            });
        }

        const settings = await PortalSettings.findOneAndUpdate(
            { settingsKey: "main" },
            {
                $set: {
                    portalName,
                    brandSubtitle,
                    supportEmail,
                    supportPhone,
                    address,
                    sidebarQuote
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!settings) {
            return res.status(404).json({
                success: false,
                message: "Portal settings not found. Please create settings first."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Portal settings updated successfully",
            settings
        });

    } catch (error) {
        console.log("UPDATE PORTAL SETTINGS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};