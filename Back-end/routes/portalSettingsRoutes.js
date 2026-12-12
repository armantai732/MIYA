
import express from "express";

import {
    createPortalSettings,
    getPortalSettings,
    updatePortalSettings
} from "../controller/portalSettingsController.js";

import {
    verifyAdmin,
    verifyToken
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, verifyAdmin, createPortalSettings);
router.get("/", verifyToken, verifyAdmin, getPortalSettings);
router.put("/", verifyToken, verifyAdmin, updatePortalSettings);

export default router;
