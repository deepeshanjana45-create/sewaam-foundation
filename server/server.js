
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");
require("dotenv").config();
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const connectDB = require("./config/db");

// Import routes FIRST
const campaignRoutes     = require("./routes/campaignRoutes");
const serviceRoutes      = require("./routes/serviceRoutes");
const donationRoutes     = require("./routes/donationRoutes");
const paymentRoutes      = require("./routes/paymentRoutes");
const donationItemRoutes = require("./routes/donationItemRoutes");
const galleryRoutes      = require("./routes/galleryRoutes");
const volunteerRoutes    = require("./routes/volunteerRoutes");
const contactRoutes      = require("./routes/contactRoutes");
const uploadRoutes       = require("./routes/uploadRoutes");
const heroSliderRoutes   = require("./routes/heroSliderRoutes");
const authRoutes         = require("./routes/authRoutes");
const blogRoutes         = require("./routes/blogRoutes");
const reviewRoutes         = require("./routes/reviewRoutes");
const adminRoutes          = require("./routes/adminRoutes");
const { protectUpload }      = require("./middlewares/authMiddleware");
const bannerTemplateRoutes = require("./routes/bannerTemplateRoutes");
const storySliderRoutes    = require("./routes/storySliderRoutes");

const app = express();

// Security headers
app.use(helmet());

// CORS — restrict to known front-end origins (comma-separated in CLIENT_URL).
const allowedOrigins = (process.env.CLIENT_URL || "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);
allowedOrigins.push("http://localhost:5173", "http://localhost:3000");

// Also auto-allow this project's Vercel production + preview deployments.
const isAllowedOrigin = (origin) =>
    allowedOrigins.includes(origin) ||
    /^https:\/\/(sewaam-foundation|sewa-foundation)-[a-z0-9-]+\.vercel\.app$/i.test(origin);

app.use(cors({
    origin: (origin, cb) => {
        // Allow same-origin / server-to-server (no Origin header) and allowed origins.
        if (!origin || isAllowedOrigin(origin)) return cb(null, true);
        return cb(null, false);
    },
    credentials: true,
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// Rate limiting — slows OTP bombing and password brute force.
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: "Too many attempts. Please try again later." },
});
const otpLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 8,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: "Too many verification requests. Please try again later." },
});
// Throttles only write methods so public read (GET) traffic is unaffected.
const writeLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 40,
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => !["POST", "PUT", "PATCH", "DELETE"].includes(req.method),
    message: { success: false, message: "Too many requests. Please try again later." },
});
app.use("/api/auth/login", authLimiter);
app.use("/api/auth/send-otp", otpLimiter);
app.use("/api/admin/login", authLimiter);
app.use("/api/admin/send-otp", otpLimiter);
app.use("/api/contact", writeLimiter);
app.use("/api/volunteers", writeLimiter);
app.use("/api/reviews", writeLimiter);
app.use("/api/payments", writeLimiter);
app.use("/api/upload", writeLimiter);
app.use("/api/donations", writeLimiter);

app.use("/api/campaigns",     campaignRoutes);
app.use("/api/services",      serviceRoutes);
app.use("/api/donations",     donationRoutes);
app.use("/api/payments",      paymentRoutes);
app.use("/api/donation-items",donationItemRoutes);
app.use("/api/gallery",       galleryRoutes);
app.use("/api/volunteers",    volunteerRoutes);
app.use("/api/contact",       contactRoutes);
app.use("/api/upload",        protectUpload, uploadRoutes);
app.use("/api/hero-slides",   heroSliderRoutes);
app.use("/api/auth",          authRoutes);
app.use("/api/blogs",         blogRoutes);
app.use("/api/reviews",          reviewRoutes);
app.use("/api/admin",            adminRoutes);
app.use("/api/banner-templates", bannerTemplateRoutes);
app.use("/api/story-slides",     storySliderRoutes);

// Health check — also verifies MongoDB is connected
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Sewaam Foundation API is running",
    });
});

app.get("/api/health", async (req, res) => {
    const mongoose = require("mongoose");
    const state = mongoose.connection.readyState;
    // 0=disconnected, 1=connected, 2=connecting, 3=disconnecting
    const stateMap = { 0: "disconnected", 1: "connected", 2: "connecting", 3: "disconnecting" };
    try {
        if (state === 1) {
            await mongoose.connection.db.admin().ping();
            return res.json({ success: true, db: "connected", state: stateMap[state] });
        }
        return res.json({ success: false, db: stateMap[state] || "unknown", state });
    } catch (err) {
        return res.status(500).json({ success: false, db: "error", error: err.message });
    }
});

// Global error handler — a single failed request can never crash the server.
app.use((err, req, res, next) => {
    console.error("[Route error]", err.message);
    if (res.headersSent) return next(err);
    return res.status(500).json({ success: false, message: "Something went wrong on our side." });
});

// Never let an unhandled error or rejected promise take the whole server down.
process.on("uncaughtException", (err) => {
    console.error("[uncaughtException]", err);
});
process.on("unhandledRejection", (reason) => {
    console.error("[unhandledRejection]", reason);
});

// Start the HTTP server first, then connect to MongoDB with retries.
// A transient DB outage must not prevent the API from staying up.
const startServer = async () => {
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on http://0.0.0.0:${PORT}`);

        // Self-ping every 10 minutes to prevent Railway cold starts
        const SELF_URL = process.env.RAILWAY_PUBLIC_DOMAIN
            ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`
            : `http://localhost:${PORT}`;

        setInterval(() => {
            fetch(`${SELF_URL}/`)
                .then(() => console.log("[Keep-alive] ping sent"))
                .catch(() => {});
        }, 10 * 60 * 1000); // every 10 minutes
    });

    // Connect with retries — never exit. Mongoose reconnects automatically
    // once the first connection is established.
    const connectWithRetry = async () => {
        try {
            await connectDB();
        } catch (error) {
            console.error("MongoDB connect failed, retrying in 5s:", error.message);
            setTimeout(connectWithRetry, 5000);
        }
    };
    connectWithRetry();
};

startServer();


