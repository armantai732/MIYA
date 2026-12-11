
import express from "express";

import {
  createDonationOrder,
  verifyDonationPayment,
} from "../controller/donationController.js";

const router = express.Router();

router.post("/create-order", createDonationOrder);
router.post("/verify", verifyDonationPayment);

export default router;