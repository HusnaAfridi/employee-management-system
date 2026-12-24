const Employee = require("../models/Employee");
const User = require("../models/User");

// Get All Employees
exports.getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find()
            .populate("user", "name email role");

        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Single Employee
exports.getEmployee = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id)
            .populate("user", "name email role");

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json(employee);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Employee
exports.updateEmployee = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        const { department, position, phone, joiningDate } = req.body;

        if (department !== undefined) employee.department = department;
        if (position !== undefined) employee.position = position;
        if (phone !== undefined) employee.phone = phone;
        if (joiningDate !== undefined) employee.joiningDate = joiningDate;

        await employee.save();

        res.json({
            message: "Employee updated successfully",
            employee
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Employee
exports.deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        await User.findByIdAndDelete(employee.user);
        await employee.deleteOne();

        res.json({
            message: "Employee deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};