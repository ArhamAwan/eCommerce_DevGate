import { Link, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId");
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Only try to fetch order details if user is logged in
    // Guest orders might not be accessible via API, which is fine
    if (orderId && user) {
      setLoading(true);
      api
        .get(`/orders/${orderId}`)
        .then(({ data }) => {
          setOrder(data);
        })
        .catch(() => {
          // Silently fail - order details are optional for display
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [orderId, user]);

  return (
    <div
      className="container"
      style={{ marginTop: "4rem", textAlign: "center", maxWidth: "700px" }}
    >
      <div
        style={{
          background: "#f0fdf4",
          padding: "3rem",
          borderRadius: "1rem",
          border: "1px solid #dcfce7",
          marginBottom: "2rem",
        }}
      >
        <div
          style={{
            fontSize: "4rem",
            marginBottom: "1rem",
          }}
        >
          ✅
        </div>
        <h1 style={{ color: "#166534", marginBottom: "1rem" }}>
          Order Placed Successfully! 🎉
        </h1>
        <p
          style={{ fontSize: "1.1rem", marginBottom: "2rem", color: "#15803d" }}
        >
          Thank you for your purchase. Your order has been confirmed and will be
          processed shortly.
        </p>
        {orderId && (
          <div
            style={{
              background: "white",
              padding: "1.5rem",
              borderRadius: "var(--radius)",
              marginBottom: "2rem",
              border: "1px solid #dcfce7",
            }}
          >
            <p style={{ marginBottom: "0.5rem", color: "#64748b", fontSize: "0.9rem" }}>
              Order ID
            </p>
            <p
              style={{
                fontWeight: "bold",
                fontFamily: "monospace",
                fontSize: "1.1rem",
                color: "#166534",
              }}
            >
              {orderId}
            </p>
          </div>
        )}

        {order && (
          <div
            style={{
              background: "white",
              padding: "1.5rem",
              borderRadius: "var(--radius)",
              marginBottom: "2rem",
              border: "1px solid #dcfce7",
              textAlign: "left",
            }}
          >
            <h3 style={{ marginBottom: "1rem", color: "#166534" }}>Order Summary</h3>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "0.5rem",
              }}
            >
              <span style={{ color: "#64748b" }}>Total Amount:</span>
              <span style={{ fontWeight: "bold", color: "#166534" }}>
                ${order.totalAmount?.toFixed(2) || "0.00"}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "0.5rem",
              }}
            >
              <span style={{ color: "#64748b" }}>Status:</span>
              <span
                style={{
                  fontWeight: "600",
                  color: order.status === "pending" ? "#f59e0b" : "#166534",
                }}
              >
                {order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
              </span>
            </div>
            {order.items && (
              <div style={{ marginTop: "1rem" }}>
                <p style={{ color: "#64748b", fontSize: "0.9rem", marginBottom: "0.5rem" }}>
                  Items: {order.items.length} product(s)
                </p>
              </div>
            )}
          </div>
        )}

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/" className="btn btn-primary" style={{ minWidth: "150px" }}>
            Continue Shopping
          </Link>
          {user && (
            <Link
              to="/profile"
              className="btn"
              style={{
                border: "1px solid var(--border-color)",
                minWidth: "150px",
              }}
            >
              View My Orders
            </Link>
          )}
        </div>
      </div>

      <div
        style={{
          background: "#fef3c7",
          padding: "1.5rem",
          borderRadius: "var(--radius)",
          border: "1px solid #fde68a",
          marginTop: "2rem",
        }}
      >
        <p style={{ color: "#92400e", marginBottom: "0.5rem", fontWeight: "600" }}>
          📧 What's Next?
        </p>
        <p style={{ color: "#78350f", fontSize: "0.9rem" }}>
          {user
            ? "You'll receive an email confirmation shortly. You can track your order in your profile."
            : "A confirmation email has been sent to your email address. Check your inbox for order details."}
        </p>
      </div>
    </div>
  );
};

export default OrderSuccess;
