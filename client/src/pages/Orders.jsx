import { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/auth.css";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get("/orders");
        setOrders(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="page-bg">
      <div className="container py-5">

        <h1 className="page-title text-center mb-5">
          📦 My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="glass-card text-center">
            <h3>No Orders Yet</h3>
          </div>
        ) : (
          orders.map((order) => (
            <div className="glass-card mb-4" key={order._id}>

              {order.items.map((item) => (
                <div className="row align-items-center mb-4" key={item._id}>

                  <div className="col-md-3 text-center">
                    <img
                      src={item.book?.image}
                      alt={item.book?.title}
                      className="img-fluid rounded shadow"
                      style={{
                        width: "170px",
                        height: "230px",
                        objectFit: "cover",
                      }}
                    />
                  </div>

                  <div className="col-md-6">
                    <h2>{item.book?.title}</h2>

                    <h5 className="text-muted">
                      {item.book?.author}
                    </h5>

                    <h3 className="text-success mt-3">
                      ₹ {item.book?.price}
                    </h3>

                    <span className="badge bg-primary">
                      Quantity : {item.quantity}
                    </span>
                  </div>

                  <div className="col-md-3 text-center">
                    <span className="badge bg-success fs-6">
                      {order.status}
                    </span>
                  </div>

                </div>
              ))}

              <hr />

              <div className="d-flex justify-content-between align-items-center">

                <h4 className="text-success">
                  Total : ₹ {order.totalAmount}
                </h4>

                <p className="mb-0">
                  <strong>Date :</strong>{" "}
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>

              </div>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default Orders;