import express from "express";
import { deleteOrder, getallOrder, placeOrder, updateOrder } from "../controllers/order_controller.js";
const router = express.Router();


router.post("/order_create", placeOrder)
router.get("/order_allorder", getallOrder)
router.post("/order_updateorder/:id", updateOrder)
router.post("/order_deleteorder/:id", deleteOrder)


export default router;