import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const { data } = await api.get("/auth/wishlist");
        setWishlist(data);
      } catch (error) {
        // Wishlist fetch failed
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, []);

  const removeFromWishlist = async (productId) => {
    try {
      await api.delete(`/auth/wishlist/${productId}`);
      setWishlist(wishlist.filter((item) => item._id !== productId));
    } catch (error) {
      alert("Failed to remove item");
    }
  };

  if (loading)
    return (
      <div className="container" style={{ marginTop: "3rem" }}>
        Loading...
      </div>
    );

  return (
    <div className="container" style={{ marginTop: "3rem" }}>
      <h1>My Wishlist ❤️</h1>
      {wishlist.length === 0 ? (
        <p>
          Your wishlist is empty. <Link to="/">Go shopping</Link>
        </p>
      ) : (
        <div className="grid-2">
          {wishlist.map((product) => (
            <div
              key={product._id}
              className="card"
              style={{ display: "flex", flexDirection: "column" }}
            >
              <div className="card-image-container">
                <Link
                  to={`/products/${product._id}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="card image"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </Link>
              </div>

              <div
                style={{
                  padding: "1.5rem",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Link
                  to={`/products/${product._id}`}
                  style={{
                    fontWeight: "700",
                    fontSize: "1.1rem",
                    marginBottom: "0.5rem",
                    display: "block",
                    color: "var(--text-color)",
                  }}
                >
                  {product.name}
                </Link>
                <p
                  style={{
                    fontWeight: "800",
                    color: "var(--primary-color)",
                    fontSize: "1.25rem",
                    marginBottom: "1rem",
                  }}
                >
                  ${product.price}
                </p>

                <button
                  onClick={() => removeFromWishlist(product._id)}
                  className="btn"
                  style={{
                    marginTop: "auto",
                    width: "100%",
                    border: "1px solid var(--danger-color)",
                    color: "var(--danger-color)",
                    background: "white",
                    transition: "all 0.2s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = "var(--danger-color)";
                    e.currentTarget.style.color = "white";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = "white";
                    e.currentTarget.style.color = "var(--danger-color)";
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
