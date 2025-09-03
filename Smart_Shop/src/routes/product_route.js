import express from "express";
import { createProduct, productDelete, productFiend, productUpdate } from "../controllers/product_controller.js";
const router = express.Router();


router.post("/product_create", createProduct);
router.get("/product_fiend", productFiend);
router.patch("/product_update/:id", productUpdate);
router.delete("/product_delete/:id", productDelete);



export default router;