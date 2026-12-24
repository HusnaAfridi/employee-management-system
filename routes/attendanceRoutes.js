const express = require("express");
const router = express.Router();

const {
    markAttendance,
    getAttendance,
    checkOutAttendance
} = require("../controllers/attendanceController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.use(protect);

router.post("/", authorizeRoles("admin", "employee"), markAttendance);
router.get("/", authorizeRoles("admin", "employee"), getAttendance);
router.patch("/:id/checkout", authorizeRoles("admin", "employee"), checkOutAttendance);

module.exports = router;