import User from "../model/userSchema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ message: "Invalid email or password" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 Days in milliseconds
        });

        res.json({
            success: true,
            user: {
                id: user._id,
                name: user.username || user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Login server error" });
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

export const logoutUser = (req, res) => {
    res.clearCookie('token');
    res.json({ message: "Logged out successfully" });
};
