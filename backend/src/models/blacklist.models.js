const mongoose = require("mongoose")


const tokenSchema = new mongoose.Schema({
    token:{ type: String, required: [true,"Token is required"] }

},{timestamps:true})



const Blacklist = mongoose.model("Blacklisttoken",tokenSchema)


module.exports = Blacklist;