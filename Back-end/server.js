import "dotenv/config";

import express from "express";
import cors from "cors";

import connectDB from "./config/DB.js";
import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import donationRoutes from "./routes/donationRoutes.js";
import portalSettingsRoutes from "./routes/portalSettingsRoutes.js";
import appointmentSettingsRoutes from "./routes/appointmentSettingsRoutes.js";

// Express App
const app = express();

// Database Connection
connectDB();

// Middleware
const allowedOrigins = [
    "http://localhost:5173",
    "https://miya-eight.vercel.app",
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/portal-settings", portalSettingsRoutes);
app.use("/api/appointment-settings", appointmentSettingsRoutes);

// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running successfully",
    });
});

// Server Port
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});