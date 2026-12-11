const express = require("express");
const router = express.Router();
const { getStorySlides, updateStorySlides } = require("../controllers/storySliderController");
const { protectAdmin } = require("../middlewares/authMiddleware");

router.get("/", getStorySlides);
router.put("/", protectAdmin, updateStorySlides);

module.exports = router;
