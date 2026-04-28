import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv"; // 1. Soo dhoobso dotenv
import router from "./routers/productsRouters.js";
import userRouter from "./routers/userRouters.js";
import connectDB from "./config/db.js";
import { verifyToken } from "./middlewares/productMiddleware.js";
import { createDefaultAdmin } from "./controllers/userController.js"; // 2. Muhiim: Soo dhoobso kan

dotenv.config(); // 3. Load garee .env kaaga

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

// 4. CORS saxid: origin-ku waa inuu ahaadaa Nuxt App-kaaga
app.use(cors());

// Connect Database & Start Server
const start = async () => {
  try {
    await connectDB();
    console.log("✅ MongoDB Connected...");

    // 5. Halkan ku wac Default Admin-ka markii DB-gu xirmo
    await createDefaultAdmin();

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server is running: http://localhost:${PORT}`));
  } catch (err) {
    console.error("❌ Database Connection Error:", err.message);
  }
};

start();

// Routes
app.use('/api/auth', userRouter); 
app.use('/api', verifyToken, router);
app.use('/uploads', express.static('uploads'));