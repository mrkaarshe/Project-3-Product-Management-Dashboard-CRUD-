import User from "../model/userSchema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (user && (await bcrypt.compare(password, user.password))) {
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
            res.status(200).json({
                success: true,
                auth_token: {
                    token: token
                },
                user: {
                    id: user._id,
                    name: user.username || user.name,
                    email: user.email,
                    role: user.role,
                    avatar: user.avatar || "" 
                }
            });
        } else {
            res.status(401).json({ success: false, message: "Invalid email or password" });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const registerUser = async (req, res) => {
    const { email, password, username } = req.body;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "Email already registered" });

        const hashedPassword = await bcrypt.hash(password, 12);
        const user = new User({
            email,
            password: hashedPassword,
            username: username || email.split('@')[0],
            role: 'user'
        });

        await user.save();
        res.status(201).json({ success: true, message: "User created successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createDefaultAdmin = async () => {
    try {
        const adminExists = await User.findOne({ role: 'admin' });
        if (adminExists) return;

        const hashedPassword = await bcrypt.hash('admin123', 12);
        await User.create({
            username: 'admin',
            email: 'admin@dashboard.com',
            password: hashedPassword,
            role: 'admin'
        });
        console.log("Default admin created: admin@dashboard.com");
    } catch (error) {
        console.error("Admin creation failed:", error.message);
    }
};




export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name } = req.body;
    
    let updateData = { name };
    if (req.file) {
      updateData.avatar = `http://localhost:4000/uploads/${req.file.filename}`;
    }
    const updatedUser = await User.findByIdAndUpdate(
      userId, 
      updateData, 
      { new: true }
    ).select("-password");

    if (!updatedUser) return res.status(404).json({ message: "User not found" });
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};