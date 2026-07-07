import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <div className="card h-100">
      <img
        src={book.image}
        className="card-img-top"
        alt={book.title}
        style={{ height: "300px", objectFit: "cover" }}
      />

      <div className="card-body">
        <h5>{book.title}</h5>
        <p>{book.author}</p>
        <h6>₹{book.price}</h6>

        <Link
          to={`/books/${book._id}`}
          className="btn btn-primary w-100"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default BookCard;