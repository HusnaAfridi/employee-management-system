const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");

// Mark Attendance
exports.markAttendance = async (req, res) => {
    try {
        let employee;

        if (req.user.role === "admin" && req.body.employeeId) {
            employee = await Employee.findById(req.body.employeeId);
        } else {
            employee = await Employee.findOne({ user: req.user.id });
        }

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        const attendance = await Attendance.create({
            employee: employee._id,
            status: req.body.status || "present"
        });

        res.status(201).json({
            message: "Attendance marked successfully",
            attendance
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Attendance
exports.getAttendance = async (req, res) => {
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

        const attendance = await Attendance.find(query)
            .populate({
                path: "employee",
                populate: {
                    path: "user",
                    select: "name email"
                }
            });

        res.json(attendance);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Check Out
exports.checkOutAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.findById(req.params.id);

        if (!attendance) {
            return res.status(404).json({
                message: "Attendance record not found"
            });
        }

        if (req.user.role === "employee") {
            const employee = await Employee.findOne({
                user: req.user.id
            });

            if (!employee || !attendance.employee.equals(employee._id)) {
                return res.status(403).json({
                    message: "Access denied"
                });
            }
        }

        if (attendance.checkOut) {
            return res.status(400).json({
                message: "Already checked out"
            });
        }

        attendance.checkOut = new Date();

        await attendance.save();

        res.json({
            message: "Check-out successful",
            attendance
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};