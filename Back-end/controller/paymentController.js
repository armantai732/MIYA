
import Razorpay from "razorpay";
import crypto from "crypto";
import Appointment from "../model/appointmentModel.js";



// IMPORTANT:
// Ye example fees hain. Apni actual service fees ke hisaab se change karna.
const SERVICE_FEES = {
    "Istikhara Guidance": 1000,
    "Ruqyah Support": 1000,
    "Spiritual Counseling": 1000,
    "Personal Guidance": 1000,
    "Online Consultation": 1000,
    "Islamic Lifestyle Guidance": 1000,
};

// CREATE RAZORPAY ORDER
export const createOrder = async (req, res) => {
    try {

        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET,
        });

        const { appointmentId } = req.body;

        if (!appointmentId) {
            return res.status(400).json({
                success: false,
                message: "Appointment ID is required.",
            });
        }

        const appointment = await Appointment.findById(appointmentId);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found.",
            });
        }

        if (appointment.paymentStatus === "Paid") {
            return res.status(400).json({
                success: false,
                message: "This appointment is already paid.",
            });
        }

        const amount = SERVICE_FEES[appointment.service];

        if (!amount || amount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid appointment service fee.",
            });
        }

        const order = await razorpay.orders.create({
            amount: amount * 100,
            currency: "INR",
            receipt: `appointment_${appointment._id}`,
            notes: {
                appointmentId: appointment._id.toString(),
                service: appointment.service,
            },
        });

        appointment.amount = amount;
        appointment.paymentStatus = "Pending";
        appointment.razorpayOrderId = order.id;

        await appointment.save();

        return res.status(200).json({
            success: true,
            orderId: order.id,
            amount: order.amount,
            currency: order.currency,
            keyId: process.env.RAZORPAY_KEY_ID,
        });

    } catch (error) {
        console.error("Create Order Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to create payment order.",
        });
    }
};

// VERIFY RAZORPAY PAYMENT
export const verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            appointmentId,
        } = req.body;

        if (
            !razorpay_order_id ||
            !razorpay_payment_id ||
            !razorpay_signature ||
            !appointmentId
        ) {
            return res.status(400).json({
                success: false,
                verified: false,
                message: "Payment verification details are missing.",
            });
        }

        const appointment = await Appointment.findById(appointmentId);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                verified: false,
                message: "Appointment not found.",
            });
        }

        if (appointment.paymentStatus === "Paid") {
            return res.status(200).json({
                success: true,
                verified: true,
                message: "Payment is already verified.",
            });
        }

        // Check that the order belongs to this appointment
        if (appointment.razorpayOrderId !== razorpay_order_id) {
            return res.status(400).json({
                success: false,
                verified: false,
                message: "Order does not match this appointment.",
            });
        }

        // Verify Razorpay signature
        const body = `${razorpay_order_id}|${razorpay_payment_id}`;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest("hex");

        const signatureBuffer = Buffer.from(razorpay_signature, "hex");
        const expectedBuffer = Buffer.from(expectedSignature, "hex");

        const isAuthentic =
            signatureBuffer.length === expectedBuffer.length &&
            crypto.timingSafeEqual(signatureBuffer, expectedBuffer);

        if (!isAuthentic) {
            return res.status(400).json({
                success: false,
                verified: false,
                message: "Invalid payment signature.",
            });
        }

        // Save verified payment
        appointment.paymentStatus = "Paid";
        appointment.paymentMethod = "Razorpay";
        appointment.razorpayPaymentId = razorpay_payment_id;
        appointment.razorpaySignature = razorpay_signature;
        appointment.status = "Confirmed";

        await appointment.save();

        return res.status(200).json({
            success: true,
            verified: true,
            message: "Payment verified and appointment confirmed.",
            appointment,
        });

    } catch (error) {
        console.error("Verify Payment Error:", error);

        return res.status(500).json({
            success: false,
            verified: false,
            message: "Payment verification failed.",
        });
    }
};
