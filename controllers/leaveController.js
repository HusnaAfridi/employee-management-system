const Leave = require("../models/Leave");
const Employee = require("../models/Employee");

// Apply for Leave
exports.applyLeave = async (req, res) => {
    try {
        const { startDate, endDate, reason } = req.body;

        if (!startDate || !endDate || !reason) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({
                message: "End date cannot be before start date"
            });
        }

        const employee = await Employee.findOne({
            user: req.user.id
        });

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        const leave = await Leave.create({
            employee: employee._id,
            startDate,
            endDate,
            reason
        });

        res.status(201).json({
            message: "Leave application submitted",
            leave
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Leave Applications
exports.getLeaves = async (req, res) => {
    try {
        let query = {};

        if (req.user.role === "employee") {
            const employee = await Employee.findOne({
                user: req.user.id
            });

            if (!employee) {
                return res.status(404).json({
                    message: "Employee not found"
                });
            }

            query.employee = employee._id;
        }

        const leaves = await Leave.find(query).populate({
            path: "employee",
            populate: {
                path: "user",
                select: "name email"
            }
        });

        res.json(leaves);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Approve or Reject Leave
exports.updateLeaveStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["approved", "rejected"].includes(status)) {
            return res.status(400).json({
                message: "Status must be approved or rejected"
            });
        }

        const leave = await Leave.findById(req.params.id);

        if (!leave) {
            return res.status(404).json({
                message: "Leave application not found"
            });
        }

        leave.status = status;

        await leave.save();

        res.json({
            message: `Leave ${status} successfully`,
            leave
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};