import { json } from "express";
import Product from "../models/product_model.js";

// createProduct...
export const createProduct = async (req, res) => {
  try {
    const { name, price, image, category, description } = req.body;
    if (!name || !price || !image || !category || !description) {
      return res.status(401).json({ message: "All fielder required" });
    }

    const product = await Product.create({
      name,
      price,
      image,
      category,
      description,
    });

    await product.save();
    return res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

// productfiend...
export const productFiend = async (req, res) => {
  try {
    const fiendproduct = await Product.find();
    if (!fiendproduct.length) {
      return res.status(401).json({
        message: "Product not found",
      });
    }
    res.status(201).json({
      message: "Product Fiend successfull",
      data: fiendproduct,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// productUpdate...
export const productUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    const { price, stock } = req.body;
    const updateProduct = await Product.findByIdAndUpdate(
      id,
      { price, stock },
      { new: true }
    );
    if (!updateProduct) {
      return res.status(401).json({ message: "Product not found" });
    }
    return res.status(201).json({
      message: "Product update successfully",
      data: updateProduct,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// productDelete...
export const productDelete = async (req, res) => {
    try {
        const {id} = req.params;
        const deletrProduct = await Product.findByIdAndDelete(id)
        if(!deletrProduct){
            return res.status(401).json({message: "Product not found"});
        };
        return res.status(201).json({
            message: "Product Delete succerssfully",
            data: deletrProduct,
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error: error.message,
        })
    }
}

