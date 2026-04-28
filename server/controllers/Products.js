import Product from '../model/ProductSchema.js'

// GET: Dhamaan alaabta leh Pagination & Search
export const getPageProducts =  async (req, res) => {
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
}



export const stats = async (req, res) => {
    try {
       
        const products = await Product.find({}).select('price stock');
        let totalValuation = 0;
        let outOfStockItems = 0;
        const totalProducts = products.length;

        products.forEach(item => {
            totalValuation += (item.price * item.stock);
            if (item.stock <= 0) {
                outOfStockItems++;
            }
        });

        const averagePrice = totalProducts > 0 ? (totalValuation / totalProducts) : 0;
        res.json({
            totalValuation,
            totalProducts,
            averagePrice,
            outOfStockItems
        });

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

export const getallproducts = async(req,res)=>{
    try {
        const data = await Product.find({})
        res.json(data)
    } catch (error) {
        res.send(error)
    }
}

// POST: Create Product
export const createProduct = async (req, res) => {
    try {
        const { name, stock, price, category, description } = req.body;

        let existingProduct = await Product.findOne({ 
            name: { $regex: new RegExp(`^${name}$`, 'i') } 
        });

        if (existingProduct) {
            existingProduct.stock += Number(stock);
            if (price) existingProduct.price = price;
            
            await existingProduct.save();
            
            return res.status(200).json({
                success: true,
                message: "Product exists. Stock updated successfully!",
                data: existingProduct
            });
        }

       
        const img = req.file ? `http://localhost:4000/uploads/${req.file.filename}` : "";
        
        const newProduct = new Product({ 
            name,
            price,
            stock,
            category,
            description,
            image: img 
        });

        await newProduct.save();
        
        res.status(201).json({
            success: true,
            message: "New product created successfully!",
            data: newProduct
        });

    } catch (error) {
        res.status(400).json({ 
            success: false, 
            message: error.message 
        });
    }
};
// DELETE: Tirtir alaabta
export const deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Product Deleted Successfully" });
    } catch (error) {
        res.status(404).json({ message: "Product not found" });
    }
};

// PUT: Cusboonaysii alaabta (Update)
export const updateProduct =  async (req, res) => {
    try {
        const { id } = req.params;
        let updateData = { ...req.body };

        // Haddii sawir cusub la soo geliyo, update garee URL-ka
        if (req.file) {
            updateData.image = `http://localhost:4000/uploads/${req.file.filename}`;
        }

        const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true });
        
        if (!updatedProduct) return res.status(404).json({ message: "Alaabta lama helin" });
        res.json(updatedProduct);
        res.send("product updated susccess")
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};