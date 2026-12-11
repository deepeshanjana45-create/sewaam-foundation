
const express = require("express");
const router = express.Router();

const {
    getServices,
    getServiceById,
    createService,
    updateService,
    deleteService,
} = require("../controllers/serviceController");
const { protectAdmin } = require("../middlewares/authMiddleware");

router.get("/", getServices);
router.get("/:id", getServiceById);

// Admin routes
router.post("/", protectAdmin, createService);
router.put("/:id", protectAdmin, updateService);
router.delete("/:id", protectAdmin, deleteService);

module.exports = router;
