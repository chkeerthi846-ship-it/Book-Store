import { useEffect, useState } from "react";
import API from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await API.get("/orders", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setOrders(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    loadOrders();
  }, []);

  return (
    <div className="container mt-4">
      <h2>📦 My Orders</h2>

      {orders.length === 0 ? (
        <h4>No Orders Found</h4>
      ) : (
        orders.map((order) => (
          <div className="card mb-3" key={order._id}>
            <div className="card-body">
              <h5>Order ID: {order._id}</h5>
              <p>Total: ₹{order.totalAmount}</p>
              <p>Status: {order.status}</p>
              <p>
                Date: {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;