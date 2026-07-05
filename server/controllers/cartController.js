const Cart = require("../models/Cart");

// =======================
// Add to Cart
// =======================
const addToCart = async (req, res) => {
  try {
    const { book, quantity } = req.body;

    // Check if book already exists in cart
    let cartItem = await Cart.findOne({
      user: req.user.id,
      book: book,
    });

    if (cartItem) {
      cartItem.quantity += quantity || 1;
      await cartItem.save();

      return res.status(200).json({
        message: "Cart Updated Successfully",
        cartItem,
      });
    }

    // Create new cart item
    cartItem = await Cart.create({
      user: req.user.id,
      book,
      quantity: quantity || 1,
    });

    res.status(201).json({
      message: "Book Added to Cart",
      cartItem,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Get User Cart
// =======================
const getCart = async (req, res) => {
  try {
    const cart = await Cart.find({
      user: req.user.id,
    }).populate("book");

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Update Cart Quantity
// =======================
const updateCart = async (req, res) => {
  try {
    const { quantity } = req.body;

    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart Item Not Found",
      });
    }

    cartItem.quantity = quantity;
    await cartItem.save();

    res.status(200).json({
      message: "Cart Updated Successfully",
      cartItem,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Remove From Cart
// =======================
const removeFromCart = async (req, res) => {
  try {
    const cartItem = await Cart.findByIdAndDelete(req.params.id);

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart Item Not Found",
      });
    }

    res.status(200).json({
      message: "Book Removed From Cart",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Export All Functions
// =======================
module.exports = {
  addToCart,
  getCart,
  updateCart,
  removeFromCart,
};