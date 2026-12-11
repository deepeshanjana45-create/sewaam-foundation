const express = require("express");
const router = express.Router();
const { getBannerTemplates, updateBannerTemplates } = require("../controllers/bannerTemplateController");
const { protectAdmin } = require("../middlewares/authMiddleware");

router.get("/", getBannerTemplates);
router.put("/", protectAdmin, updateBannerTemplates);

module.exports = router;
