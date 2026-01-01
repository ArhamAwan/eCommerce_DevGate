import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container" style={{ marginTop: "4rem", maxWidth: "450px" }}>
      <div
        style={{
          background: "white",
          padding: "2.5rem",
          borderRadius: "var(--radius)",
          boxShadow: "var(--card-shadow)",
          border: "1px solid var(--border-color)",
        }}
      >
        <h1 style={{ marginBottom: "2rem", textAlign: "center" }}>
          Welcome Back
        </h1>
        {error && (
          <div
            style={{
              background: "#fee2e2",
              color: "#991b1b",
              padding: "0.75rem",
              borderRadius: "var(--radius)",
              marginBottom: "1.5rem",
              fontSize: "0.9rem",
            }}
          >
            {error}
          </div>
        )}
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
        >
          <div>
            <label className="form-label">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="form-input"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="form-label">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="form-input"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            style={{ marginTop: "0.5rem", padding: "1rem" }}
          >
            Sign In
          </button>
        </form>
        <div
          style={{
            marginTop: "2rem",
            textAlign: "center",
            fontSize: "0.95rem",
            color: "var(--text-secondary)",
          }}
        >
          New Customer?{" "}
          <Link
            to="/register"
            style={{ color: "var(--primary-color)", fontWeight: "600" }}
          >
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
