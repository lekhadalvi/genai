const Blacklist = require("../models/blacklist.models");
const jwt = require("jsonwebtoken");



const authMiddleware = async (req, res, next) => {
    const token = req.cookies.token
    try {
        if (!token) {
            return res.status(401).json({ message: "unauthorised: token not found" })

        }
        const blacklisted = await Blacklist.findOne({
            token
        })
        if (blacklisted) {
            return res.status(401).json({ message: "token expired or invalid" })
        }
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decode
        next()

    } catch (error) {
        // jwt.verify throws TokenExpiredError / JsonWebTokenError / NotBeforeError
        // for expired or malformed tokens — those are client auth failures (401),
        // not server faults (500).
        if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.NotBeforeError) {
            return res.status(401).json({ message: "unauthorised: invalid or expired token" })
        }
        return res.status(500).json({ message: "internal server error" })
    }
}


module.exports = authMiddleware