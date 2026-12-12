
import express from "express";

import {
  createDonationOrder,
  getAllDonations,
  getDonationById,
  verifyDonationPayment,
} from "../controller/donationController.js";

const router = express.Router();

router.post("/create-order", createDonationOrder);
router.post("/verify", verifyDonationPayment);
router.get("/", getAllDonations);
router.get("/:id", getDonationById);

export default router;