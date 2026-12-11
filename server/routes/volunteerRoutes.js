
const express = require("express");
const router = express.Router();

const {
    getAllVolunteers,
    getVolunteerById,
    createVolunteer,
    updateVolunteerStatus,
    deleteVolunteer,
} = require("../controllers/volunteerController");
const { protectAdmin } = require("../middlewares/authMiddleware");

// Public: submit an application
router.post("/", createVolunteer);

// Admin: list, view, update and remove applications
router.get("/", protectAdmin, getAllVolunteers);
router.get("/:id", protectAdmin, getVolunteerById);
router.patch("/:id/status", protectAdmin, updateVolunteerStatus);
router.delete("/:id", protectAdmin, deleteVolunteer);

module.exports = router;
