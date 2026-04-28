import express from "express";
// 1. Markasta raaci .js dhamaadka file-ka aad soo dhoobsanayso (Muhiim u ah ES Modules)
// Ka saar "s" haddii file-kaaga rasmiga ah uusan lahayn
import { loginUser, registerUser,getAllUsers, updateUserProfile } from "../controllers/userController.js";
const userRouter = express.Router();

// Routes
userRouter.post('/login', loginUser);
userRouter.post('/register', registerUser);
userRouter.get('/users', getAllUsers);
userRouter.put('/updateProfile',updateUserProfile )
export default userRouter;