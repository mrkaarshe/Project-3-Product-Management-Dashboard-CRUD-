import jwt from "jsonwebtoken";
import User from "../model/userSchema.js";

export const verifyToken = async (req, res, next) => {
    let token = req.headers.authorization?.split(" ")[1] || req.cookies.auth_token;

    if (!token) {
        return res.status(401).json({ message: "Authentication required" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select("-password").lean();

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("JWT Error:", error.message);
        res.status(403).json({ message: "Invalid or expired token" });
    }
};

export const validateProductForm = (req, res, next) => {
    const { name, price, stock } = req.body;

    if (!name || price === undefined || stock === undefined) {
        return res.status(400).json({ message: "All product fields are required" });
    }

    if (isNaN(price) || isNaN(stock) || price < 0 || stock < 0) {
        return res.status(400).json({ message: "Price and stock must be valid non-negative numbers" });
    }

    next();
};