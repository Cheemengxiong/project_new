const express = require("express");
const cookieParser = require("cookie-parser");
const db = require("./config/db");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cookieParser());


// Import Routes
const loginRoute = require("./routes/login");
const registerRoute = require("./routes/register");
const homeRoute = require("./routes/home");
const logoutRoute = require("./routes/logout");


// Use Routes
app.use("/api", loginRoute);
app.use("/api", registerRoute);
app.use("/api", homeRoute);
app.use("/api", logoutRoute);


// Test Database Connection
async function connectDatabase() {
    try {
        const connection = await db.getConnection();

        console.log("✅ MySQL Connected Successfully");

        connection.release();

    } catch (error) {
        console.error("❌ Database Connection Failed");
        console.error(error.message);
    }
}

connectDatabase();


// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});