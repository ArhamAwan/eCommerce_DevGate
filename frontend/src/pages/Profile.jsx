import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders/myorders");
        setOrders(data);
      } catch (err) {
        // Orders fetch failed
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div
      className="container"
      style={{ marginTop: "3rem", marginBottom: "4rem" }}
    >
      <h1 style={{ marginBottom: "2rem" }}>My Profile</h1>
      <div className="profile-grid">
        {/* User Info Card */}
        <div
          style={{
            background: "white",
            padding: "2rem",
            borderRadius: "var(--radius)",
            boxShadow: "var(--card-shadow)",
            border: "1px solid var(--border-color)",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              background: "var(--primary-color)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem",
              color: "white",
              margin: "0 auto 1.5rem",
            }}
          >
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <h2
            style={{
              textAlign: "center",
              marginBottom: "0.5rem",
              fontSize: "1.25rem",
            }}
          >
            {user?.name}
          </h2>
          <p
            style={{
              textAlign: "center",
              color: "var(--text-secondary)",
              fontSize: "0.9rem",
              wordBreak: "break-all",
            }}
          >
            {user?.email}
          </p>
        </div>

        {/* Orders Card */}
        <div
          style={{
            background: "white",
            padding: "2rem",
            borderRadius: "var(--radius)",
            boxShadow: "var(--card-shadow)",
            border: "1px solid var(--border-color)",
            minWidth: 0, // Critical for grid overflow protection
          }}
        >
          <h2 style={{ marginBottom: "1.5rem" }}>Order History</h2>
          {loading ? (
            <p>Loading orders...</p>
          ) : orders.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "2rem",
                color: "var(--text-secondary)",
              }}
            >
              <p>No orders found.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse", // Align with generic table styles
                }}
              >
                <thead>
                  <tr style={{ background: "#f8f9fa", textAlign: "left" }}>
                    <th
                      style={{
                        padding: "1rem",
                        borderBottom: "2px solid var(--border-color)",
                        fontWeight: "600",
                      }}
                    >
                      ID
                    </th>
                    <th
                      style={{
                        padding: "1rem",
                        borderBottom: "2px solid var(--border-color)",
                        fontWeight: "600",
                      }}
                    >
                      Date
                    </th>
                    <th
                      style={{
                        padding: "1rem",
                        borderBottom: "2px solid var(--border-color)",
                        fontWeight: "600",
                      }}
                    >
                      Status
                    </th>
                    <th
                      style={{
                        padding: "1rem",
                        borderBottom: "2px solid var(--border-color)",
                        fontWeight: "600",
                      }}
                    >
                      Total
                    </th>
                    <th
                      style={{
                        padding: "1rem",
                        borderBottom: "2px solid var(--border-color)",
                        fontWeight: "600",
                      }}
                    >
                      Paid
                    </th>
                    <th
                      style={{
                        padding: "1rem",
                        borderBottom: "2px solid var(--border-color)",
                        fontWeight: "600",
                      }}
                    >
                      Delivered
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr
                      key={order._id}
                      style={{ transition: "background 0.2s" }}
                      className="hover:bg-gray-50"
                    >
                      <td
                        style={{
                          padding: "1rem",
                          borderBottom: "1px solid var(--border-color)",
                          fontSize: "0.9rem",
                          fontFamily: "monospace",
                        }}
                      >
                        #
                        {order._id
                          .substring(order._id.length - 6)
                          .toUpperCase()}
                      </td>
                      <td
                        style={{
                          padding: "1rem",
                          borderBottom: "1px solid var(--border-color)",
                        }}
                      >
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td
                        style={{
                          padding: "1rem",
                          borderBottom: "1px solid var(--border-color)",
                        }}
                      >
                        <span
                          className={`badge ${
                            order.status === "Cancelled"
                              ? "badge-danger"
                              : order.status === "Completed"
                              ? "badge-success"
                              : "badge-warning"
                          }`}
                        >
                          {order.status || "Pending"}
                        </span>
                      </td>
                      <td
                        style={{
                          padding: "1rem",
                          borderBottom: "1px solid var(--border-color)",
                          fontWeight: "600",
                        }}
                      >
                        ${order.totalAmount?.toFixed(2)}
                      </td>
                      <td
                        style={{
                          padding: "1rem",
                          borderBottom: "1px solid var(--border-color)",
                        }}
                      >
                        {order.isPaid ? (
                          <span style={{ color: "green" }}>✓ Paid</span>
                        ) : (
                          <span style={{ color: "orange" }}>Pending</span>
                        )}
                      </td>
                      <td
                        style={{
                          padding: "1rem",
                          borderBottom: "1px solid var(--border-color)",
                        }}
                      >
                        {order.isDelivered ? (
                          <span style={{ color: "green" }}>✓ Delivered</span>
                        ) : (
                          <span style={{ color: "var(--text-secondary)" }}>
                            Processing
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
