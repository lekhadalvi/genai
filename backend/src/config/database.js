const { default: mongoose } = require("mongoose")
const dns = require("dns")

// Node's c-ares resolver (used for the SRV lookup that `mongodb+srv://` needs)
// can be pointed at an unreachable server (e.g. 127.0.0.1 with nothing
// listening), which makes the Atlas connection fail with `Srv ECONNREFUSED`.
// Pin a reliable public resolver so SRV/TXT lookups always succeed.
dns.setServers(["8.8.8.8", "1.1.1.1"])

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