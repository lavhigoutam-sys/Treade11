
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 5000;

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

// Start Server
app.listen(PORT, "127.0.0.1", () => {
    console.log("==============================");
    console.log("TREADE11 Backend Started");
    console.log("Server: http://127.0.0.1:5000");
    console.log("==============================");
}).on("error", (error) => {
    console.error("Server Error:", error.message);
});
