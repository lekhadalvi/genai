const mongoose = require("mongoose")


const tokenSchema = new mongoose.Schema({
    token:{ type: String, required: [true,"Token is required"], index: true }

},{timestamps:true})

// A blacklisted token only needs to be remembered until the JWT itself expires
// (1h). After that the token is invalid on its own, so auto-expire the record
// via a TTL index to stop the collection growing unbounded (a slow DoS vector).
tokenSchema.index({ createdAt: 1 }, { expireAfterSeconds: 60 * 60 })

const Blacklist = mongoose.model("Blacklisttoken",tokenSchema)


module.exports = Blacklist;