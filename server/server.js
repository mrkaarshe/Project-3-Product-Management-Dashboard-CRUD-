import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import productRouter from "./routers/productsRouters.js";
import userRouter from "./routers/userRouters.js";
import connectDB from "./config/db.js";
import { verifyToken } from "./middlewares/productMiddleware.js";
import { createDefaultAdmin } from "./controllers/userController.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:3000", // Meesha Nuxt ka socdo
  credentials: true,               // Si Cookies-ka loo ogolaado
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"] // MUHIIM: In Authorization la ogolaado
}));

app.use('/uploads', express.static('uploads'));
app.use('/api/auth', userRouter);
app.use('/api/products', verifyToken, productRouter);

const startServer = async () => {
  try {
    await connectDB();
    console.log("Database connected successfully");

    await createDefaultAdmin();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Initialization error:", error.message);
    process.exit(1);
  }
};

startServer();