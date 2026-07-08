import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/auth.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  // Load Cart
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/cart");
        setCartItems(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  // Remove Item
  const removeItem = async (id) => {
    try {
      await API.delete(`/cart/${id}`);

      setCartItems((prevItems) =>
        prevItems.filter((item) => item._id !== id)
      );
    } catch (err) {
      console.log(err);
    }
  };

  // Place Order
  const placeOrder = async () => {
    try {
      await API.post("/orders");

      alert("✅ Order Placed Successfully!");

      navigate("/orders");
    } catch (err) {
      console.log(err);
      alert("Failed to place order");
    }
  };

  // Calculate Total
  const total = cartItems.reduce(
    (sum, item) => sum + item.book.price * item.quantity,
    0
  );

  return (
    <div className="page-bg">
      <div className="container py-5">

        <h2 className="page-title text-center mb-5">
          🛒 My Shopping Cart
        </h2>

        {cartItems.length === 0 ? (
          <div className="glass-card text-center">
            <h4>Your Cart is Empty 😔</h4>
          </div>
        ) : (
          <>
            {cartItems.map((item) => (
              <div className="glass-card mb-4" key={item._id}>
                <div className="row align-items-center">

                  <div className="col-md-3 text-center">
                    <img
                      src={item.book.image}
                      alt={item.book.title}
                      className="img-fluid rounded"
                      style={{
                        height: "220px",
                        objectFit: "cover",
                      }}
                    />
                  </div>

                  <div className="col-md-6">
                    <h3>{item.book.title}</h3>

                    <h5 className="text-secondary">
                      {item.book.author}
                    </h5>

                    <h4 className="text-success mt-3">
                      ₹ {item.book.price}
                    </h4>

                    <span className="badge bg-primary fs-6 mt-2">
                      Quantity : {item.quantity}
                    </span>
                  </div>

                  <div className="col-md-3 text-center">
                    <button
                      className="btn btn-danger"
                      onClick={() => removeItem(item._id)}
                    >
                      Remove
                    </button>
                  </div>

                </div>
              </div>
            ))}

            <div className="glass-card text-center">

              <h2 className="mb-4">
                Total : ₹ {total}
              </h2>

              <button
                className="btn btn-success btn-lg"
                onClick={placeOrder}
              >
                🛍️ Place Order
              </button>

            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;