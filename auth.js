
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const db = require("./db");

const router = express.Router();

// Register API
router.post("/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (
            typeof username !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !username.trim() ||
            username.trim().length > 30 ||
            email.length > 100 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            password.length < 8 ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid registration details"
            });
        }

        const uid = crypto.randomBytes(10).toString("hex");
        const passwordHash = await bcrypt.hash(password, 12);

        await db.query(
            "INSERT INTO users (uid, username, email, password_hash) VALUES (?, ?, ?, ?)",
            [
                uid,
                username.trim(),
                email.trim().toLowerCase(),
                passwordHash
            ]
        );

        res.status(201).json({
            success: true,
            message: "Registration successful",
            uid
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                success: false,
                message: "Account already exists"
            });
        }

        console.error("Registration error:", error.code);

        res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
});

// Login API
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid input"
            });
        }

        const [users] = await db.query(
            "SELECT * FROM users WHERE email = ?",
            [email.trim().toLowerCase()]
        );

        const user = users[0];

        if (
            !user ||
            !(await bcrypt.compare(password, user.password_hash))
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                uid: user.uid
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h",
                algorithm: "HS256"
            }
        );

        res.json({
            success: true,
            message: "Login successful",
            token,
            user: {
                uid: user.uid,
                username: user.username
            }
        });

    } catch (error) {
        console.error("Login error:", error.code);

        res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
});

module.exports = router;
