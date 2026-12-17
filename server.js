require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

const port = process.env.PORT || 5000;
const connectDb = require("./config/db.js");
const API_PREFIX = "/api/v1";

app.use(express.json());

const userRoutes = require("./routes/user.routes.js");
app.use(API_PREFIX, userRoutes);
app.listen(port, () => {
    try {
        console.log("Server started successfully on ", port);
        connectDb();
    } catch (error) {
        console.log("Server Failed to Start !!",error)
    }
})

