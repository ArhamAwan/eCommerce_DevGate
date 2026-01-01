import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../../api/axios";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProductsSold: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get("/orders/analytics");
        setStats(data);
      } catch (err) {
        // Analytics fetch failed
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="container" style={{ marginTop: "3rem" }}>
      <h1 style={{ marginBottom: "2rem" }}>Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="admin-grid">
        <div
          className="card"
          style={{
            padding: "1.5rem",
            borderLeft: "4px solid var(--primary-color)",
          }}
        >
          <h3 style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
            Total Revenue
          </h3>
          <p
            style={{
              fontSize: "2rem",
              fontWeight: "700",
              color: "var(--text-color)",
            }}
          >
            ${stats.totalRevenue.toLocaleString()}
          </p>
        </div>
        <div
          className="card"
          style={{
            padding: "1.5rem",
            borderLeft: "4px solid var(--success-color)",
          }}
        >
          <h3 style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
            Total Orders
          </h3>
          <p
            style={{
              fontSize: "2rem",
              fontWeight: "700",
              color: "var(--text-color)",
            }}
          >
            {stats.totalOrders}
          </p>
        </div>
        <div
          className="card"
          style={{
            padding: "1.5rem",
            borderLeft: "4px solid var(--warning-color)",
          }}
        >
          <h3 style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
            Products Sold
          </h3>
          <p
            style={{
              fontSize: "2rem",
              fontWeight: "700",
              color: "var(--text-color)",
            }}
          >
            {stats.totalProductsSold}
          </p>
        </div>
      </div>

      <div className="admin-grid">
        <div
          style={{
            padding: "2rem",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius)",
            background: "white",
          }}
        >
          <h2 style={{ marginBottom: "1rem" }}>Products</h2>
          <p style={{ marginBottom: "1rem", color: "var(--text-secondary)" }}>
            Manage your product catalog.
          </p>
          <Link to="/admin/products" className="btn btn-primary">
            Manage Products
          </Link>
        </div>
        <div
          style={{
            padding: "2rem",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius)",
            background: "white",
          }}
        >
          <h2 style={{ marginBottom: "1rem" }}>Orders</h2>
          <p style={{ marginBottom: "1rem", color: "var(--text-secondary)" }}>
            View and process customer orders.
          </p>
          <Link to="/admin/orders" className="btn btn-primary">
            Manage Orders
          </Link>
        </div>
        <div
          style={{
            padding: "2rem",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius)",
            background: "white",
          }}
        >
          <h2 style={{ marginBottom: "1rem" }}>Coupons</h2>
          <p style={{ marginBottom: "1rem", color: "var(--text-secondary)" }}>
            Create and manage discount codes.
          </p>
          <Link to="/admin/coupons" className="btn btn-primary">
            Manage Coupons
          </Link>
        </div>
        <div
          style={{
            padding: "2rem",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius)",
            background: "white",
          }}
        >
          <h2 style={{ marginBottom: "1rem" }}>Categories</h2>
          <p style={{ marginBottom: "1rem", color: "var(--text-secondary)" }}>
            Organize product categories.
          </p>
          <Link to="/admin/categories" className="btn btn-primary">
            Manage Categories
          </Link>
        </div>
        <div
          style={{
            padding: "2rem",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius)",
            background: "white",
          }}
        >
          <h2 style={{ marginBottom: "1rem" }}>Users</h2>
          <p style={{ marginBottom: "1rem", color: "var(--text-secondary)" }}>
            Manage registered users.
          </p>
          <Link to="/admin/users" className="btn btn-primary">
            Manage Users
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
