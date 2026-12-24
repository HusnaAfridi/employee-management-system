const express = require("express");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Employee Management System API is running!");
});

// API Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/employees", require("./routes/employeeRoutes"));
app.use("/api/attendance", require("./routes/attendanceRoutes"));
app.use("/api/leaves", require("./routes/leaveRoutes"));

// Start Server
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();