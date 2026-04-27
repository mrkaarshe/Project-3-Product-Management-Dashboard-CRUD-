import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";

const app = express();
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('uploads'));

// 1. Create Uploads Folder
if (!fs.existsSync('./uploads')) fs.mkdirSync('./uploads');

// 2. Multer Configuration (Improved naming)
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// 3. DB Connection
mongoose.connect('mongodb://127.0.0.1:27017/modern_store')
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch(err => console.error("❌ MongoDB Connection Error:", err));

// 4. Product Model (With Timestamps for sorting)
const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    description: { type: String, required: false },
    stock: { type: Number, default: 0 },
    image: { type: String },
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

app.get('/api/products', async (req, res) => {
    try {
        const { search = "" } = req.query;
        const page = parseInt(req.query.page) || 1;
        const limit = req.query.limit || 10;
        const skip = (page - 1) * limit;
        const query = { name: { $regex: search, $options: 'i' } };
        
        const data = await Product.find(query)
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });

        const total = await Product.countDocuments(query);
        const length = data.length;

        res.json({ data, length, total, pages: Math.ceil(total / limit) });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


app.get('/api/products/stats-summary', async (req, res) => {
    try {
        const stats = await Product.aggregate([
            {
                $group: {
                    _id: null,
                    totalValuation: { $sum: { $multiply: ["$price", "$stock"] } },
                    totalProducts: { $sum: 1 },
                    avgPrice: { $avg: "$price" },
                    outOfStock: { $sum: { $cond: [{ $lte: ["$stock", 0] }, 1, 0] } }
                }
            }
        ]);

        const result = stats[0] || { totalValuation: 0, totalProducts: 0, avgPrice: 0, outOfStock: 0 };
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// --- POST: Create Product ---
app.post('/api/products', upload.single('image'), async (req, res) => {
    try {
        const img = req.file ? `http://localhost:5000/uploads/${req.file.filename}` : "";
        const product = new Product({ 
            ...req.body, 
            image: img 
        });
        await product.save();
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// --- PUT: Update Product (Fixed Syntax) ---
app.put('/api/products/:id', upload.single('image'), async (req, res) => {
    try {
        const { id } = req.params;
        let updateData = { ...req.body };

        // Haddii sawir cusub la soo geliyo, update garee URL-ka
        if (req.file) {
            updateData.image = `http://localhost:5000/uploads/${req.file.filename}`;
        }

        const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true });
        
        if (!updatedProduct) return res.status(404).json({ message: "Alaabta lama helin" });
        res.json(updatedProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// --- DELETE: Delete Product ---
app.delete('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: "Alaabta horey ayaa loo tirtiray" });
        res.json({ success: true, message: "Alaabta waa la tirtiray" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.listen(5000, () => console.log("🚀 Server is running on: http://localhost:5000"));