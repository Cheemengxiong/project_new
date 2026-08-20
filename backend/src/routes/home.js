const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

router.get("/home", authMiddleware, (req, res) => {

    res.json({
        success: true,
        id: req.user.id,
        username: req.user.username,
        message: `ສະບາຍດີ ${req.user.username}`
    });

});

module.exports = router;