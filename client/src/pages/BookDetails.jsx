import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await API.get(`/books/${id}`);
        setBook(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchBook();
  }, [id]);

  // ==========================
  // Add To Cart
  // ==========================
  const addToCart = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        navigate("/login");
        return;
      }

      await API.post(
        "/cart",
        {
          book: book._id,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Book Added to Cart Successfully!");

      navigate("/cart");
    } catch (err) {
      console.log(err);
      alert("Failed to add book to cart");
    }
  };

  if (!book) {
    return <h3 className="text-center mt-5">Loading...</h3>;
  }

  return (
    <div className="container mt-5">
      <div className="row">

        <div className="col-md-5">
          <img
            src={book.image}
            alt={book.title}
            className="img-fluid rounded"
          />
        </div>

        <div className="col-md-7">
          <h2>{book.title}</h2>

          <h5 className="text-secondary">{book.author}</h5>

          <h6>Genre: {book.genre}</h6>

          <p className="mt-3">{book.description}</p>

          <h3 className="text-success">₹ {book.price}</h3>

          <p>Stock: {book.stock}</p>

          <button
            className="btn btn-success"
            onClick={addToCart}
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
}

export default BookDetails;