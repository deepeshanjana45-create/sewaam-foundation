
const express = require("express");
const router = express.Router();

const {
    getDonationItems,
    getDonationItemById,
    createDonationItem,
    updateDonationItem,
    deleteDonationItem,
} = require("../controllers/donationItemController");
const { protectAdmin } = require("../middlewares/authMiddleware");

// Public routes
router.get("/", getDonationItems);
router.get("/:id", getDonationItemById);

// Admin routes
router.post("/", protectAdmin, createDonationItem);
router.put("/:id", protectAdmin, updateDonationItem);
router.delete("/:id", protectAdmin, deleteDonationItem);

module.exports = router;
