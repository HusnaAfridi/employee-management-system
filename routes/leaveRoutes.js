const express = require("express");
const router = express.Router();

const {
    applyLeave,
    getLeaves,
    updateLeaveStatus
} = require("../controllers/leaveController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.use(protect);

router.post("/", authorizeRoles("employee"), applyLeave);
router.get("/", authorizeRoles("admin", "employee"), getLeaves);
router.patch("/:id/status", authorizeRoles("admin"), updateLeaveStatus);

module.exports = router;