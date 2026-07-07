import { useEffect, useState } from "react";
import API from "../services/api";
import BookCard from "../components/BookCard";

function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const getBooks = async () => {
      try {
        const res = await API.get("/books");
        setBooks(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    getBooks();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Books</h2>

      <div className="row">
        {books.map((book) => (
          <div className="col-md-4 mb-4" key={book._id}>
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Books;