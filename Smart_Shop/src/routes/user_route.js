import express from "express";
import { createUser, deleteUser, loginUser, updateUser } from "../controllers/user_controller.js";
const router = express.Router();


router.post("/user_create", createUser);
router.post("/user_login", loginUser);
router.patch("/user_update/:id", updateUser);
router.delete("/user_delete/:id", deleteUser);



export default router;