import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";

import jotsRoutes from "./routes/jotsRoutes.js";
import imagesRoutes from "./routes/imagesRoutes.js";
import authRoutes from "./routes/authRoutes.js";


import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";


/* const express = require("express"); */
dotenv.config();

/* console.log(process.env.MONGO_URI); */
const app = express();
const PORT = process.env.PORT || 5001;
const __dirname=path.resolve();

console.log(__dirname);


// middleware
if (process.env.NODE_ENV !== "production") {
    app.use(
        cors({
            origin: "http://localhost:5173",

        })
    );
}


app.use(express.json()); // this middleware will parse JSON bodies
// app.use(cookieParser);
app.use(rateLimiter);



// our simple custom middleware
/* app.use((req, res, next) => {
    console.log(`Req method is ${req.method} and Req URL is ${req.url}`);
    next();
}) */

app.use("/api/jots", jotsRoutes)
app.use("/api/images", imagesRoutes)
app.use("/api/auth", authRoutes)

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")))
    
    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend","dist", "index.html"));
    })
}

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server started on PORT:", PORT);
    })
});