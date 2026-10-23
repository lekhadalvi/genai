const mongoose = require("mongoose");
const dns = require("dns");

const connectDB = async () => {
    const primaryUri = process.env.MONGO_URI;
    const localUri = "mongodb://127.0.0.1:27017/genai";

    if (primaryUri && primaryUri.startsWith("mongodb+srv://")) {
        try {
            dns.setServers(["8.8.8.8", "1.1.1.1"]);
        } catch (e) {
            console.warn("Could not set custom DNS servers:", e.message);
        }
    }

    try {
        if (!primaryUri) {
            throw new Error("MONGO_URI is not set in environment variables");
        }
        await mongoose.connect(primaryUri, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log("Successfully connected to primary MongoDB");
        return;
    } catch (primaryErr) {
        console.warn(`Primary MongoDB connection failed (${primaryErr.message}).`);
        if (primaryUri !== localUri) {
            console.log(`Attempting fallback to local MongoDB at ${localUri}...`);
            try {
                await mongoose.connect(localUri, {
                    serverSelectionTimeoutMS: 3000,
                });
                console.log("Successfully connected to local fallback MongoDB");
                return;
            } catch (fallbackErr) {
                console.error(`Local MongoDB fallback also failed: ${fallbackErr.message}`);
            }
        }
        console.error("Unable to connect to any MongoDB instance. Please check your database connection.");
    }
};

module.exports = connectDB;
