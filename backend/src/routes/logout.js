const express = require("express");
const router = express.Router();

router.post("/logout", (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax"
    });

    res.json({
        success: true,
        message: "ອອກຈາກລະບົບສຳເລັດ"
    });
});

module.exports = router;
