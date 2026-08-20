const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    const tokenFromHeader = authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : null;
    const tokenFromQuery = req.query && req.query.token ? req.query.token : null;
    const tokenFromCookie = req.cookies && req.cookies.token ? req.cookies.token : null;
    const token = tokenFromHeader || tokenFromQuery || tokenFromCookie;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "ກະລຸນາລ໋ອກອິນກ່ອນ (ສົ່ງ Authorization: Bearer <token> ຫຼື ໃຊ້ ?token=... ຫຼື cookie token)"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "dev-secret");

        req.user = {
            id: decoded.id,
            username: decoded.username,
            role: decoded.role
        };

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Token ບໍ່ຖືກຕ້ອງ"
        });
    }
};

module.exports = authMiddleware;