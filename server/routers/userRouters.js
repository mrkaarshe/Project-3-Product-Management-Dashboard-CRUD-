import express from "express";
import {  registerUser,loginUser, updateProfile } from "../controllers/userController.js";

import { protect } from "../middlewares/auth.js";
import multer from "multer";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/register", registerUser);
router.post("/login", loginUser);
router.put("/user/profile", protect, upload.single("avatar"),updateProfile);

export default router;