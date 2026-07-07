const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
  getUsers,
  getOrders,
  updateOrderStatus,
} = require("../controllers/adminController");

router.get("/users", authMiddleware, adminMiddleware, getUsers);

router.get("/orders", authMiddleware, adminMiddleware, getOrders);

router.put("/orders/:id", authMiddleware, adminMiddleware, updateOrderStatus);

module.exports = router;