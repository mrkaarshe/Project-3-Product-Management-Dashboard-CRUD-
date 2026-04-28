// Product Middleware
// also you haVE TO chake if he has atoken or not in the header and if the token is valid or not
// also you have to check if the user is admin or not before allowing him to create, update or delete a product
import jwt from "jsonwebtoken";
import User from "../model/userSchema.js";

export const verifyToken = async (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1]; // Bearer <token>
    if (!token) return res.status(401).json({ message: "Access Denied" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select('-password'); // Attach user info to request
        next();
    } catch (error) {
        res.status(400).json({ message: "Invalid Token" });
    }
};
// i dont need admin middleware because i will check if the user is admin or not in the controller itself before allowing him to create, update or delete a product
// make form validation middleware for create and update product routes
export const validateProductForm = (req, res, next) => {
    const { name, price, stock } = req.body;
    if (!name || !price || !stock) {
        return res.status(400).json({ message: "All fields are required" });
    }
    if (isNaN(price) || isNaN(stock)) {
        return res.status(400).json({ message: "Price and Stock must be numbers" });
    }
    next();
};