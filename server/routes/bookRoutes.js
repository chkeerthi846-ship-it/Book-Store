const express = require("express");
const router = express.Router();

const {
  addBook,
  getBooks,
  searchBooks,
  filterBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

const authMiddleware = require("../middleware/authMiddleware");

// Add Book
router.post("/", authMiddleware, addBook);

// Get All Books
router.get("/", getBooks);

// Search Books
router.get("/search", searchBooks);

// Filter Books
router.get("/filter", filterBooks);

// Get Single Book
router.get("/:id", getBookById);

// Update Book
router.put("/:id", authMiddleware, updateBook);

// Delete Book
router.delete("/:id", authMiddleware, deleteBook);

module.exports = router;