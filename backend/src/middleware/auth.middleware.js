const Blacklist = require("../models/blacklist.models");
const jwt = require("jsonwebtoken");



const authMiddleware = async (res, req, next) => {
    const token = req.cookies.token
    try {
        if (!token) {
            return res.status(404).json({ message: "unauthorised:invalid or token not found" })

        }
        const blacklisted = await Blacklist.findOne({
            token
        })
        if (blacklisted) {
            return res.status(409).json({ message: "token expired or invalid" })
        }
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decode
        next()

    } catch (error) {
        return res.status(500).json({ message: "internal server error" })
    }
}


module.exports = authMiddleware