const express = require("express");
const router = express.Router();
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/login", async (req, res) => {

    const { username, password } = req.body;


    try {

        const [users] = await db.query(
            "SELECT * FROM users WHERE username = ?",
            [username]
        );


        if (users.length === 0) {
            return res.status(401).json({
                success:false,
                message:"User not found"
            });
        }


        const user = users[0];


        const checkPassword = await bcrypt.compare(
            password,
            user.password
        );


        if (!checkPassword) {
            return res.status(401).json({
                success:false,
                message:"Wrong password"
            });
        }


        const token = jwt.sign(
            {
                id: user.id,
                username: user.username,
                role: user.role
            },
            process.env.JWT_SECRET || "dev-secret",
            { expiresIn: "1h" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "lax",
            maxAge: 60 * 60 * 1000
        });

        res.json({
            success:true,
            message:"Login successful",
            token,
            user:{
                id:user.id,
                username:user.username,
                role:user.role
            }
        });


    } catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

});


module.exports = router;