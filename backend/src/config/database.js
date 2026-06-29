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
            console.log("successfully connected to MongoDB");
        }
        else {
            console.log("error in connection");
        }


    } catch (error) {
        // Fail fast: a server with no database connection can only serve
        // 500s, so exit and let the process manager restart us.
        console.error(`error in db ${error.message}`);
        process.exit(1);
    }
}
module.exports = connectDB