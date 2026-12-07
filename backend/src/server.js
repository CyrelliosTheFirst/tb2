import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";

import jotsRoutes from "./routes/jotsRoutes.js";
import imagesRoutes from "./routes/imagesRoutes.js";

import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

import authsRoutes from "./routes/authsRoutes.js";

import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import cookieParser from "cookie-parser"
import User from "./models/User.js"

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
            credentials: true,
        })
    );
}


app.use(express.json()); // this middleware will parse JSON bodies
app.use(cookieParser());
app.use(rateLimiter);



// our simple custom middleware
/* app.use((req, res, next) => {
    console.log(`Req method is ${req.method} and Req URL is ${req.url}`);
    next();
}) */

app.use("/api/jots", jotsRoutes)
app.use("/api/images", imagesRoutes)
app.use("/api/auths", authsRoutes)

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")))
    
    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend","dist", "index.html"));
    })
}

connectDB().then(() => {
    // app.listen(PORT, () => {
    //     console.log("Server started on PORT:", PORT);
    // })
});

// POST /api/login
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Find user in MongoDB
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials1" });

    // 2. Compare submitted password with hashed password in DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials2" });

    // 3. Sign JWT and attach as an HTTP-only cookie
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    res.status(200).json({ user: { id: user._id, email: user.email } });
    console.log("user logged in", user)
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/register
app.post("/api/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // 2. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email is already registered" });
    }

    // 3. Hash the password (10 salt rounds is standard)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Save the new user to MongoDB
    const newUser = await User.create({
      email,
      password: hashedPassword,
    });

    // 5. Sign JWT and set HTTP-only cookie (auto-login after register)
    const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    res.status(201).json({
      user: { id: newUser._id, email: newUser.email },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error during registration" });
  }
});

// GET /api/me - Verify JWT cookie and return current user
app.get("/api/me", async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    res.status(200).json({ user: { id: user._id, email: user.email } });
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
});

// POST /api/logout - Clear the HTTP-only JWT cookie
app.post("/api/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  res.status(200).json({ message: "Logged out successfully" });
});


app.listen(PORT, () => {
        console.log("Server started on PORT:", PORT);
    })

// app.listen(5000, () => console.log("Server running on port 5000"));
