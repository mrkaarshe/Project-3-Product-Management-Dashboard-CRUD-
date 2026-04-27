import express from "express"
// Ku dar functions-ka cusub ee controllers-ka
import {createProduct,getProducts,updateProduct,deleteProduct} from "../controllers/orders.js"

const router = express.Router()

// 1. Read: Soo qaado dhamaan products/orders
router.get('/get', getProducts)

router.post('/create', createProduct)

// 3. Update: Wax ka bedel product jira (u baahan ID)
router.put('/update/:id', updateProduct)

// 4. Delete: Tirtir product (u baahan ID)
router.delete('/delete/:id', deleteProduct)

export default router