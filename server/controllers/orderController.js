const Order = require("../models/Order");
const Cart = require("../models/Cart");

// =======================
// Place Order
// =======================
const placeOrder = async (req, res) => {
  try {
    // Get user's cart
    const cartItems = await Cart.find({
      user: req.user.id,
    }).populate("book");

    if (cartItems.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty",
      });
    }

    // Prepare order items
    const items = cartItems.map((item) => ({
      book: item.book._id,
      quantity: item.quantity,
    }));

    // Calculate total amount
    let totalAmount = 0;

    cartItems.forEach((item) => {
      totalAmount += item.book.price * item.quantity;
    });

    // Create order
    const order = await Order.create({
      user: req.user.id,
      items,
      totalAmount,
    });

    // Clear user's cart
    await Cart.deleteMany({
      user: req.user.id,
    });

    res.status(201).json({
      message: "Order Placed Successfully",
      order,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Get My Orders
// =======================
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id,
    })
      .populate("items.book")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Get Single Order
// =======================
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("items.book");

    if (!order) {
      return res.status(404).json({
        message: "Order Not Found",
      });
    }

    res.status(200).json(order);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Export Controllers
// =======================
module.exports = {
  placeOrder,
  getMyOrders,
  getOrderById,
};