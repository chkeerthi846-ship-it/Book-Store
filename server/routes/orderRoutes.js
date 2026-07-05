const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getMyOrders,
  getOrderById,
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");

// Place Order
router.post("/", authMiddleware, placeOrder);

// Get My Orders
router.get("/", authMiddleware, getMyOrders);

// Get Single Order
router.get("/:id", authMiddleware, getOrderById);

module.exports = router;