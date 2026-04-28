import express from "express"
import {createProduct,updateProduct,deleteProduct,getPageProducts,stats, getallproducts} from "../controllers/Products.js"
import multer from "multer";
import path from "path";
import fs from "fs";



const router = express.Router()



router.use('/uploads', express.static('uploads'));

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



// 1. Read: Soo qaado dhamaan products/orders
router.get('/products', getPageProducts)
router.get('/getProducts',getallproducts)
router.post('/products', upload.single('image'), createProduct)

router.get('/products/stats-summary',stats)
// 3. Update: Wax ka bedel product jira (u baahan ID)
router.put('/products/:id', upload.single('image'), updateProduct)

// 4. Delete: Tirtir product (u baahan ID)
router.delete('/products/:id', deleteProduct)

export default router