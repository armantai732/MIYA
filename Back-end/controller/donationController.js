import Razorpay from "razorpay";
import crypto from "crypto";
import Donation from "../model/donationModel.js";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// CREATE DONATION ORDER
export const createDonationOrder = async (req, res) => {
  try {
    const { fullName, email, phone, amount, frequency } = req.body;

    if (!fullName || !email || !phone || amount === undefined) {
      return res.status(400).json({
        success: false,
        message: "All donation details are required.",
      });
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit phone number.",
      });
    }

    const donationAmount = Number(amount);

    if (
      !Number.isSafeInteger(donationAmount) ||
      donationAmount < 1 ||
      donationAmount > 1000000
    ) {
      return res.status(400).json({
        success: false,
        message: "Donation amount must be between ₹1 and ₹10,00,000.",
      });
    }

    const donation = await Donation.create({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone,
      amount: donationAmount,
      frequency: frequency === "Monthly" ? "Monthly" : "One Time",
      paymentStatus: "Pending",
    });

    const order = await razorpay.orders.create({
      amount: donationAmount * 100,
      currency: "INR",
      receipt: `donation_${donation._id}`,
      notes: {
        donationId: donation._id.toString(),
        donorName: donation.fullName,
      },
    });

    donation.razorpayOrderId = order.id;
    await donation.save();

    return res.status(201).json({
      success: true,
      message: "Donation order created successfully.",
      donationId: donation._id,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("Create donation order error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create donation order.",
    });
  }
};

// VERIFY DONATION PAYMENT
export const verifyDonationPayment = async (req, res) => {
  try {
    const {
      donationId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (
      !donationId ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment verification details are missing.",
      });
    }

    const donation = await Donation.findById(donationId);

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found.",
      });
    }

    if (donation.paymentStatus === "Paid") {
      return res.status(200).json({
        success: true,
        message: "Donation already verified.",
      });
    }

    if (donation.razorpayOrderId !== razorpay_order_id) {
      return res.status(400).json({
        success: false,
        message: "Order ID does not match.",
      });
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const signatureBuffer = Buffer.from(expectedSignature, "hex");
    const receivedBuffer = Buffer.from(razorpay_signature, "hex");

    if (
      signatureBuffer.length !== receivedBuffer.length ||
      !crypto.timingSafeEqual(signatureBuffer, receivedBuffer)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature.",
      });
    }

    donation.paymentStatus = "Paid";
    donation.razorpayPaymentId = razorpay_payment_id;
    donation.razorpaySignature = razorpay_signature;

    await donation.save();

    return res.status(200).json({
      success: true,
      message: "Donation payment verified successfully.",
    });
  } catch (error) {
    console.error("Verify donation payment error:", error);

    return res.status(500).json({
      success: false,
      message: "Payment verification failed.",
    });
  }
};

// GET ALL DONATIONS (FOR ADMIN)
export const getAllDonations = async (req, res) => {
  try {
    const { paymentStatus, frequency, search } = req.query;
    const filter = {};

    if (paymentStatus && paymentStatus !== "All") {
      filter.paymentStatus = paymentStatus;
    }

    if (frequency && frequency !== "All") {
      filter.frequency = frequency;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [
        { fullName: regex },
        { email: regex },
        { phone: regex },
        { razorpayPaymentId: regex },
        { razorpayOrderId: regex },
      ];
    }

    const donations = await Donation.find(filter)
      .select("-razorpaySignature")
      .sort({ createdAt: -1 });

    const totalPaidAmount = donations
      .filter((item) => item.paymentStatus === "Paid")
      .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);

    return res.status(200).json({
      success: true,
      total: donations.length,
      totalPaidAmount,
      donations,
    });
  } catch (error) {
    console.error("Get all donations error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch donations.",
    });
  }
};

// GET SINGLE DONATION BY ID
export const getDonationById = async (req, res) => {
  try {
    const { id } = req.params;

    const donation = await Donation.findById(id).select("-razorpaySignature");

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found.",
      });
    }

    return res.status(200).json({
      success: true,
      donation,
    });
  } catch (error) {
    console.error("Get donation by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch donation.",
    });
  }
};