import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadCart = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await API.get("/cart", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setCartItems(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    loadCart();
  }, []);

  const removeItem = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(`/cart/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCartItems(cartItems.filter((item) => item._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const placeOrder = async () => {
    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/orders",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order Placed Successfully!");
      navigate("/orders");
    } catch (err) {
      console.log(err);
      alert("Failed to place order");
    }
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.book.price * item.quantity,
    0
  );

  return (
    <div className="container mt-4">
      <h2>🛒 My Cart</h2>

      {cartItems.length === 0 ? (
        <h4>Your Cart is Empty</h4>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="card mb-3" key={item._id}>
              <div className="card-body">
                <h4>{item.book.title}</h4>
                <p>Price: ₹{item.book.price}</p>
                <p>Quantity: {item.quantity}</p>

                <button
                  className="btn btn-danger"
                  onClick={() => removeItem(item._id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>

          <button
            className="btn btn-success"
            onClick={placeOrder}
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;