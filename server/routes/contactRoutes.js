
const express = require("express");
const router = express.Router();

const {
    getAllContacts,
    getContactById,
    createContact,
    updateContactStatus,
    deleteContact,
} = require("../controllers/contactController");
const { protectAdmin } = require("../middlewares/authMiddleware");

// Public: submit a contact form
router.post("/", createContact);

// Admin routes
router.get("/", protectAdmin, getAllContacts);
router.get("/:id", protectAdmin, getContactById);
router.patch("/:id/status", protectAdmin, updateContactStatus);
router.delete("/:id", protectAdmin, deleteContact);

module.exports = router;
