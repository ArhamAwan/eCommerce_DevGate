import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const OrderList = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders"); // Requires admin middleware on backend
        setOrders(data);
      } catch (error) {
        // Orders fetch failed
      }
    };
    fetchOrders();
  }, []);

  const deliverHandler = async (id) => {
    try {
      await api.put(`/orders/${id}/status`, { status: "delivered" });
      // Refresh
      const { data } = await api.get("/orders");
      setOrders(data);
    } catch (err) {
      alert("Failed to update status");
    }
  };

  return (
    <div className="container" style={{ marginTop: "3rem" }}>
      <h1>Orders</h1>
      <div className="table-responsive">
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "1rem",
          }}
        >
          <thead>
            <tr
              style={{
                textAlign: "left",
                borderBottom: "1px solid var(--border-color)",
              }}
            >
              <th style={{ padding: "0.5rem" }}>ID</th>
              <th style={{ padding: "0.5rem" }}>USER</th>
              <th style={{ padding: "0.5rem" }}>DATE</th>
              <th style={{ padding: "0.5rem" }}>TOTAL</th>
              <th style={{ padding: "0.5rem" }}>PAID</th>
              <th style={{ padding: "0.5rem" }}>DELIVERED</th>
              <th style={{ padding: "0.5rem" }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order._id}
                style={{ borderBottom: "1px solid var(--border-color)" }}
              >
                <td style={{ padding: "0.5rem" }}>
                  {order._id.substring(0, 10)}...
                </td>
                <td style={{ padding: "0.5rem" }}>
                  {order.user
                    ? order.user.name
                    : order.shippingAddress?.fullName ||
                      order.guestEmail + " (Guest)" ||
                      "Deleted User"}
                </td>
                <td style={{ padding: "0.5rem" }}>
                  {order.createdAt.substring(0, 10)}
                </td>
                <td style={{ padding: "0.5rem" }}>
                  ${order.totalAmount?.toFixed(2)}
                </td>
                <td style={{ padding: "0.5rem" }}>
                  {order.isPaid ? "Yes" : "No"}
                </td>
                <td style={{ padding: "0.5rem" }}>
                  {order.isDelivered ? "Yes" : "No"}
                </td>
                <td style={{ padding: "0.5rem" }}>
                  {!order.isDelivered && (
                    <button
                      onClick={() => deliverHandler(order._id)}
                      className="btn btn-primary"
                      style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}
                    >
                      Mark Delivered
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderList;
