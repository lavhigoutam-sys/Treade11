
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("TREADE11 Backend Running!");
});

// Database Connection Test
app.get("/test-db", async (req, res) => {
    try {
        await db.query("SELECT 1");

        res.json({
            success: true,
            message: "Database Connected!"
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

// Start Server - Render Compatible
app.listen(PORT, "0.0.0.0", () => {
    console.log("==============================");
    console.log("TREADE11 Backend Started");
    console.log(`Server running on port ${PORT}`);
    console.log("==============================");
}).on("error", (error) => {
    console.error("Server Error:", error.message);
});

