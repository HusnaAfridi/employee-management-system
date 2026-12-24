const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    checkIn: {
        type: Date,
        default: Date.now
    },
    checkOut: {
        type: Date,
        default: null
    },
    status: {
        type: String,
        enum: ["present", "absent", "late"],
        default: "present"
    }
}, { timestamps: true });

module.exports = mongoose.model("Attendance", attendanceSchema);