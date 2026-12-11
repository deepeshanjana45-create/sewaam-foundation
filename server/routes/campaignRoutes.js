
const express = require("express");

const router = express.Router();

const {
    getCampaigns,
    getCampaignById,
    createCampaign,
    updateCampaign,
    deleteCampaign,
} = require("../controllers/campaignController");
const { protectAdmin } = require("../middlewares/authMiddleware");

// Public routes
router.get("/", getCampaigns);
router.get("/:id", getCampaignById);

// Admin routes
router.post("/", protectAdmin, createCampaign);
router.put("/:id", protectAdmin, updateCampaign);
router.delete("/:id", protectAdmin, deleteCampaign);

module.exports = router;
