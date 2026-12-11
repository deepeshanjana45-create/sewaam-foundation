const express = require("express");
const router = express.Router();
const {
    adminLogin,
    adminSendOtp,
    adminVerifyOtp,
    getStaffList,
    createStaffAdmin,
    updateStaffAdmin,
    deleteStaffAdmin,
} = require("../controllers/adminController");
const { protectAdmin, requireSuperAdmin } = require("../middlewares/authMiddleware");

router.post("/login", adminLogin);
router.post("/send-otp", adminSendOtp);
router.post("/verify-otp", adminVerifyOtp);
router.get("/staff", protectAdmin, requireSuperAdmin, getStaffList);
router.post("/staff", protectAdmin, requireSuperAdmin, createStaffAdmin);
router.put("/staff/:id", protectAdmin, requireSuperAdmin, updateStaffAdmin);
router.delete("/staff/:id", protectAdmin, requireSuperAdmin, deleteStaffAdmin);

module.exports = router;

