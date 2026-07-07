const express = require("express");
const router = express.Router();

const {
  addReview,
  getReviews,
  deleteReview,
} = require("../controllers/reviewController");

const authMiddleware = require("../middleware/authMiddleware");

// Add Review
router.post("/", authMiddleware, addReview);

// Get Reviews of a Book
router.get("/:bookId", getReviews);

// Delete Review
router.delete("/:reviewId", authMiddleware, deleteReview);

module.exports = router;