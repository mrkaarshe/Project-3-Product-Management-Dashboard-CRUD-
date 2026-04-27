import Product from "../model/orderSchema.js";// Soo qaado Model-kaaga

// GET: Dhamaan alaabta leh Pagination & Search
export const getProducts = async (req, res) => {
    try {
        // 1. Hel xogta URL-ka laga soo diray (Default waa bogga 1aad iyo 10 xabbo)
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || "";
        const category = req.query.category || "";

        // 2. Filter Logic: Raadi magaca ama category-ga
        const query = {
            name: { $regex: search, $options: "i" } // "i" waxay ka dhigan tahay Case-insensitive
        };

        if (category) {
            query.category = category;
        }

        // 3. Xisaabi inta xog ee la dhaafayo (Skip)
        const skip = (page - 1) * limit;

        // 4. Query-ga dhabta ah ee Database-ka (MongoDB)
        const products = await Product.find(query)
            .sort({ createdAt: -1 }) // Kuwa ugu dambeeyay soo hor mari
            .skip(skip)
            .limit(limit);

        // 5. Tirada guud ee alaabta filter-ka waafaqsan (Pagination-ka loogu talagalay)
        const total = await Product.countDocuments(query);

        res.status(200).json({
            success: true,
            data: products,
            total: total,
            page: page,
            pages: Math.ceil(total / limit)
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// POST: Create Product
export const createProduct = async (req, res) => {
    try {
        const newProduct = await Product.create(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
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
export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Hel xogta cusub ee laga soo diray Frontend-ka
        const updatedProduct = await Product.findByIdAndUpdate(
            id, 
            req.body, 
            { new: true, runValidators: true } // 'new: true' wuxuu soo celinayaa xogta kadib isbedelka
        );

        if (!updatedProduct) {
            return res.status(404).json({ success: false, message: "Alaabta lama helin" });
        }

        res.status(200).json({
            success: true,
            data: updatedProduct
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};