const { default: mongoose } = require("mongoose")



const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI)
        if (connection) {
            console.log("sucessfully conected to mongo db");
        }
        else {
            console.log("error in connection");
        }


    } catch (error) {
        console.log(`error in db ${error.message}`);
    }
}
module.exports = connectDB