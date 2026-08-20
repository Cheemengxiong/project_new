const express = require("express");
const router = express.Router();

const db = require("../config/db");
const bcrypt = require("bcryptjs");


// POST /api/register
router.post("/register", async (req, res) => {

    const { username, email, password } = req.body;


    // Check input
    if (!username || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Please fill all fields"
        });
    }


    try {

        // Check user already exists
        const [existingUser] = await db.query(
            "SELECT * FROM users WHERE username = ? OR email = ?",
            [username, email]
        );


        if (existingUser.length > 0) {
            return res.status(400).json({
                success:false,
                message:"Username or Email already exists"
            });
        }


        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);


        // Insert user
        await db.query(
            "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
            [
                username,
                email,
                hashedPassword
            ]
        );


        res.json({
            success:true,
            message:"Register successful"
        });


    } catch(error) {

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

});


module.exports = router;