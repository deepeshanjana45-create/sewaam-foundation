const express = require("express");
const router = express.Router();
const { getReviews, createReview, deleteReview } = require("../controllers/reviewController");
const { protectAdmin } = require("../middlewares/authMiddleware");

router.get("/", getReviews);
router.post("/", createReview);
router.delete("/:id", protectAdmin, deleteReview);

module.exports = router;

