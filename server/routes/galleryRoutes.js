
const express = require("express");
const router = express.Router();

const {
    getGalleryItems,
    getGalleryItemById,
    createGalleryItem,
    updateGalleryItem,
    deleteGalleryItem,
} = require("../controllers/galleryController");
const { protectAdmin } = require("../middlewares/authMiddleware");

// Public routes
router.get("/", getGalleryItems);
router.get("/:id", getGalleryItemById);

// Admin routes
router.post("/", protectAdmin, createGalleryItem);
router.put("/:id", protectAdmin, updateGalleryItem);
router.delete("/:id", protectAdmin, deleteGalleryItem);

module.exports = router;
