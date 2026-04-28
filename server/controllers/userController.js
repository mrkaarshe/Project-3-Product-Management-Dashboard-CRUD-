import User from "../model/userSchema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid Credentials" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid Credentials" });

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({ message: "JWT Secret is missing in server config" });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '7d' }
        );

        res.cookie('auth_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000 
        });

        res.json({ 
            success: true,
            token,
            user: { 
                id: user._id, 
                name: user.username || user.name, 
                email: user.email, 
                role: user.role 
            } 
        });
    } catch (error) {
        res.status(500).json({ message: error.message || "Server Error" });
    }
};

export const registerUser = async (req, res) => {
    const { email, password, username } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "Email already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);
        user = new User({ 
            email, 
            password: hashedPassword, 
            username: username || email.split('@')[0],
            role: 'user' 
        });
        await user.save();

        res.status(201).json({ success: true, message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createDefaultAdmin = async () => {
    try {
        const existingAdmin = await User.findOne({ role: 'admin' });
        if (existingAdmin) return;

        const hashedPassword = await bcrypt.hash('admin123', 10);
        const adminUser = new User({ 
            username: 'admin', 
            email: 'admin@dashboard.com',
            password: hashedPassword, 
            role: 'admin'
        });

        await adminUser.save();
        console.log("✅ Default admin created: admin@dashboard.com / admin123");
    } catch (error) {
        console.error(`❌ Admin creation error: ${error.message}`);
    }
};

export const updateUserProfile = async (req, res) => {
    try {
        const { email, name, role } = req.body;
        
        // MUHIIM: Hubi in req.user uu jiro (waxaa keena auth middleware)
        if (!req.user) return res.status(401).json({ message: "Unauthorized" });

        const user = await User.findByIdAndUpdate(
            req.user.id, 
            { email, name, role }, 
            { new: true }
        ).select('-password');

        if (!user) return res.status(404).json({ message: "User not found" });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "User Deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};