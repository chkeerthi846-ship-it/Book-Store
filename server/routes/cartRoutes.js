const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  updateCart,
  removeFromCart,
} = require("../controllers/cartController");

const authMiddleware = require("../middleware/authMiddleware");

// Add Book to Cart
router.post("/", authMiddleware, addToCart);

// Get User Cart
router.get("/", authMiddleware, getCart);

// Update Cart Quantity
router.put("/:id", authMiddleware, updateCart);

// Remove Book From Cart
router.delete("/:id", authMiddleware, removeFromCart);

module.exports = router;