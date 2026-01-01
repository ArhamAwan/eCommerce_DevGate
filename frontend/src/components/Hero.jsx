import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Hero = () => {
  const { user } = useAuth();
  return (
    <div
      style={{
        position: "relative",
        background:
          "linear-gradient(135deg, var(--primary-color) 0%, rgb(49, 46, 129) 100%)", // indigo-600 to indigo-900
        color: "white",
        padding: "5rem 0",
        marginBottom: "3rem",
        borderRadius: "0 0 2rem 2rem",
        overflow: "hidden",
      }}
    >
      {/* Background Decorative Circles */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          right: "-5%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.05)",
          zIndex: 0,
        }}
      ></div>
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          left: "-5%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.05)",
          zIndex: 0,
        }}
      ></div>

      <div
        className="container"
        style={{ position: "relative", zIndex: 1, textAlign: "center" }}
      >
        <h1
          style={{
            fontSize: "3.5rem",
            fontWeight: "800",
            marginBottom: "1.5rem",
            letterSpacing: "-0.02em",
            marginTop: "2rem",
          }}
        >
          Welcome to <span style={{ color: "#fb7185" }}>TechStore</span> Shop
        </h1>
        <p
          style={{
            fontSize: "1.25rem",
            maxWidth: "600px",
            margin: "0 auto 2.5rem",
            opacity: 0.9,
            lineHeight: "1.6",
          }}
        >
          Discover premium products curated just for you. Quality, style, and
          innovation in every item.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <a
            href="#products"
            className="btn"
            style={{
              background: "white",
              color: "var(--primary-color)",
              padding: "1rem 2rem",
              fontWeight: "700",
              fontSize: "1.1rem",
              border: "none",
              borderRadius: "50px", // Pill shape
              boxShadow:
                "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
              transition: "transform 0.2s",
            }}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            Shop Now
          </a>
          {!user && (
            <Link
              to="/login"
              className="btn"
              style={{
                background: "rgba(255,255,255,0.1)",
                color: "white",
                padding: "1rem 2rem",
                fontWeight: "600",
                fontSize: "1.1rem",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "50px",
                backdropFilter: "blur(10px)",
              }}
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Hero;
