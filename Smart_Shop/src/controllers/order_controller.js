import Order from "../models/order_model.js";

// OrderPlace...
export const placeOrder = async (req, res) => {
  try {
    const { user, products, totalPrice } = req.body;

    const order = await Order.create({
      user,
      products,
      totalPrice,
    });

    await order.save();
    return res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// GetallOrders...
export const getallOrder = async (req, res) => {
  try {
    const order = await Order.find()
      .populate("user")
      .populate("products.product");
    if (!order) {
      return res.status(401).json({ message: "Order not found" });
    }
    return res.status(201).json({
      message: "Order Retrive successfull",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Order unretrive found",
      error: error.message,
    });
  }
};

// OrderUpdate...
export const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { products, totalPrice } = req.body;
    const updateOrder = await Order.findByIdAndUpdate(
      id,
      { products, totalPrice },
      { new: true }
    );
    if (!updateOrder) {
      return res.status(401).json({ message: "Order not found" });
    }
    return res.status(200).json({
      message: "Order update successfully",
      Order: updateOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server Error",
      error: error.message,
    });
  }
};

// OrderDelete...
export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const deleteorder = await Order.findByIdAndDelete(id);
    if (!deleteorder) {
      return res.status(201).json({
        message: "Order not found",
      });
    };
    return res.status(200).json({
        message: "Order delete successfully",
        data: deleteorder,
    })
  } catch (error) {
    res.status(500).json({
        message: "Internal server error",
        error: error.message,
    })
  }
};
