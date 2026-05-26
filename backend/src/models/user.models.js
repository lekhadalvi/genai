const { default: mongoose } = require("mongoose");


const userSchema = new mongoose.Schema({
    name:{type:String,
        require:true
    }
})