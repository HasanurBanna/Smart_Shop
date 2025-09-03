import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRouter from "./src/routes/user_route.js"
import productRouter from "./src/routes/product_route.js"
import OrderRouter from "./src/routes/order_routes.js";
import { conectDB } from "./src/config/db.js";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// middlewares
app.use(express.json());
app.use(cors());

// Database connection
const url = process.env.MONGO_URL;
conectDB({ url });

// routes

app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use("/api/order", OrderRouter);







app.get("/", (req, res) => {
  res.send("Welcome to Our Smart Shop");
});

// server
app.listen(PORT, () => {
  console.log(`Server is running: http://localhost:${PORT}`);
});
