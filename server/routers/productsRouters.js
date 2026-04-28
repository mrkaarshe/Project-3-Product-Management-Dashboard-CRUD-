import express from "express";
import { upload } from "../middlewares/uploadMiddleware.js";
import { createProduct, updateProduct, getPageProducts,stats, deleteProduct } from "../controllers/Products.js";
const router = express.Router();

router.get('/getPage', getPageProducts);
router.get('/stats-summary',stats)
router.post('/create', upload.single('image'), createProduct);
router.put('/update/:id', upload.single('image'), updateProduct);
router.delete('/delete/:id',deleteProduct)
export default router;