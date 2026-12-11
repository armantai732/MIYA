
import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: [true, "Full name is required"],
            trim: true,
        },

        mobileNumber: {
            type: String,
            required: [true, "Mobile number is required"],
            match: [/^[0-9]{10}$/, "Please enter a valid 10-digit mobile number"],
        },

        email: {
            type: String,
            trim: true,
            lowercase: true,
            default: "",
        },

        service: {
            type: String,
            required: [true, "Please select a service"],
            enum: [
                "Istikhara Guidance",
                "Ruqyah Support",
                "Spiritual Counseling",
                "Personal Guidance",
                "Online Consultation",
                "Islamic Lifestyle Guidance",
            ],
        },

        consultationMode: {
            type: String,
            required: true,
            enum: ["In Person", "Online"],
            default: "In Person",
        },

        date: {
            type: Date,
            required: [true, "Appointment date is required"],
        },

        timeSlot: {
            type: String,
            required: [true, "Please select a time slot"],
            enum: ["10:00 AM", "11:00 AM", "12:00 PM", "04:00 PM"],
            default: "10:00 AM",
        },

        message: {
            type: String,
            trim: true,
            default: "",
        },

        agreeTerms: {
            type: Boolean,
            required: true,
            validate: {
                validator: (value) => value === true,
                message: "You must agree to the privacy policy and terms",
            },
        },

        status: {
            type: String,
            enum: ["Pending", "Confirmed", "Cancelled", "Completed"],
            default: "Pending",
        },
        amount: {
            type: Number,
            default: 0,
        },

        paymentStatus: {
            type: String,
            enum: ["Pending", "Paid", "Failed"],
            default: "Pending",
        },

        paymentMethod: {
            type: String,
            default: "Razorpay",
        },

        razorpayOrderId: {
            type: String,
            default: "",
        },

        razorpayPaymentId: {
            type: String,
            default: "",
        },

        razorpaySignature: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

const Appointment = mongoose.model("Appointment", appointmentSchema);

export default Appointment;
