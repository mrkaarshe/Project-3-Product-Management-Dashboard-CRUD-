import express from "express";
import { upload } from "../middlewares/uploadMiddleware.js";
import { createProduct, updateProduct, getPageProducts,stats } from "../controllers/Products.js";
const router = express.Router();

router.get('/products', getPageProducts);
router.get('/stats-summary',stats)
router.post('/products', upload.single('image'), createProduct);
router.put('/products/:id', upload.single('image'), updateProduct);

export default router;