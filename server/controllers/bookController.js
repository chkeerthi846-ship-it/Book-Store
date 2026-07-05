const Book = require("../models/Book");

// =======================
// Add Book
// =======================
const addBook = async (req, res) => {
  try {
    const {
      title,
      author,
      genre,
      description,
      price,
      stock,
      image,
      rating,
    } = req.body;

    const book = await Book.create({
      title,
      author,
      genre,
      description,
      price,
      stock,
      image,
      rating,
    });

    res.status(201).json({
      message: "Book Added Successfully",
      book,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Get All Books
// =======================
const getBooks = async (req, res) => {
  try {
    const books = await Book.find();

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Search Books
// =======================
const searchBooks = async (req, res) => {
  try {
    const keyword = req.query.keyword;

    const books = await Book.find({
      $or: [
        {
          title: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          author: {
            $regex: keyword,
            $options: "i",
          },
        },
      ],
    });

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Filter Books
// =======================
const filterBooks = async (req, res) => {
  try {
    const { genre, author, rating, maxPrice } = req.query;

    let filter = {};

    if (genre) {
      filter.genre = genre;
    }

    if (author) {
      filter.author = {
        $regex: author,
        $options: "i",
      };
    }

    if (rating) {
      filter.rating = {
        $gte: Number(rating),
      };
    }

    if (maxPrice) {
      filter.price = {
        $lte: Number(maxPrice),
      };
    }

    const books = await Book.find(filter);

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Get Single Book
// =======================
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book Not Found",
      });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Update Book
// =======================
const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!book) {
      return res.status(404).json({
        message: "Book Not Found",
      });
    }

    res.status(200).json({
      message: "Book Updated Successfully",
      book,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =======================
// Delete Book
// =======================
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book Not Found",
      });
    }

    res.status(200).json({
      message: "Book Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addBook,
  getBooks,
  searchBooks,
  filterBooks,
  getBookById,
  updateBook,
  deleteBook,
};