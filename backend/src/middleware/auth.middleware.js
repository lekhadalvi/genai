const Blacklist = require("../models/blacklist.models");
const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {
    let token = req.cookies.token;
    if (!token && req.headers.authorization) {
        const parts = req.headers.authorization.split(" ");
        if (parts.length === 2 && parts[0] === "Bearer") {
            token = parts[1];
        }
    }

    try {
        if (!token) {
            return res.status(401).json({ message: "unauthorised: token not found" });
        }

        const blacklisted = await Blacklist.findOne({ token });
        if (blacklisted) {
            return res.status(401).json({ message: "token expired or invalid" });
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decode;
        next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.NotBeforeError) {
            return res.status(401).json({ message: "unauthorised: invalid or expired token" });
        }
        return res.status(500).json({ message: "internal server error" });
    }
};

module.exports = authMiddleware;
