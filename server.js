
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");
const authRoutes = require("./auth");

const app = express();
const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing");
}

// Middleware
app.use(cors());
app.use(express.json({ limit: "16kb" }));

// Home Route
app.get("/", (req, res) => {
    res.send("TREADE11 Backend Running!");
});

// Authentication Routes
app.use("/api/auth", authRoutes);

// Database Test
app.get("/test-db", async (req, res) => {
    try {
        await db.query("SELECT 1");

        res.json({
            success: true,
            message: "Database Connected!"
        });

    } catch (error) {
        console.error("Database Error:", error.code);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

// 404 Route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Start Server
app.listen(PORT, "0.0.0.0", () => {
    console.log("==============================");
    console.log("TREADE11 Backend Started");
    console.log(`Server running on port ${PORT}`);
    console.log("==============================");
});

