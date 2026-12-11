const express = require("express");
const router  = express.Router();
const { getHeroSlides, updateHeroSlides } = require("../controllers/heroSliderController");
const { protectAdmin } = require("../middlewares/authMiddleware");

router.get("/",  getHeroSlides);
router.put("/",  protectAdmin, updateHeroSlides);

module.exports = router;
