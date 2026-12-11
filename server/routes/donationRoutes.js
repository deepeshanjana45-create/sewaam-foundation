
const express = require("express");
const router = express.Router();

const {
    getRecentDonations,
    getAllDonations,
    getDonationById,
    updateDonation,
} = require("../controllers/donationController");
const { protectAdmin } = require("../middlewares/authMiddleware");

// Public route: recent verified donations for the website popup
router.get("/recent", getRecentDonations);

// Admin routes
router.get("/", protectAdmin, getAllDonations);
router.get("/:id", protectAdmin, getDonationById);
router.put("/:id", protectAdmin, updateDonation);

module.exports = router;
