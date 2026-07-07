const Review = require("../models/Review");
const Book = require("../models/Book");

// Add Review
const addReview = async (req, res) => {
  try {
    const { book, rating, comment } = req.body;

    const bookExists = await Book.findById(book);

    if (!bookExists) {
      return res.status(404).json({
        message: "Book Not Found",
      });
    }

    const alreadyReviewed = await Review.findOne({
      user: req.user.id,
      book,
    });

    if (alreadyReviewed) {
      return res.status(400).json({
        message: "You already reviewed this book",
      });
    }

    const review = await Review.create({
      user: req.user.id,
      book,
      rating,
      comment,
    });

    const reviews = await Review.find({ book });

    const avgRating =
      reviews.reduce((acc, item) => acc + item.rating, 0) / reviews.length;

    await Book.findByIdAndUpdate(book, {
      rating: avgRating.toFixed(1),
    });

    res.status(201).json({
      message: "Review Added Successfully",
      review,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Reviews
const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      book: req.params.bookId,
    }).populate("user", "name email");

    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Review
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.reviewId);

    if (!review) {
      return res.status(404).json({
        message: "Review Not Found",
      });
    }

    if (review.user.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Not Authorized",
      });
    }

    const bookId = review.book;

    await review.deleteOne();

    const reviews = await Review.find({ book: bookId });

    let avgRating = 0;

    if (reviews.length > 0) {
      avgRating =
        reviews.reduce((acc, item) => acc + item.rating, 0) / reviews.length;
    }

    await Book.findByIdAndUpdate(bookId, {
      rating: avgRating.toFixed(1),
    });

    res.status(200).json({
      message: "Review Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addReview,
  getReviews,
  deleteReview,
};