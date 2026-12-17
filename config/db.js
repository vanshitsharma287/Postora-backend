const mongoose = require("mongoose");
const settings = require("./index");

const databaseUrl = settings.getConfig("databaseUrl");

const connectDb = async () => {
    try {
        await mongoose.connect(databaseUrl);
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
};
module.exports = connectDb;