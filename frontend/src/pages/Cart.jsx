import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cartItems, removeFromCart, updateQty } = useCart();
  const navigate = useNavigate();

  const total = cartItems.reduce((acc, item) => {
    const price = item.variant ? item.variant.price : item.product.price;
    return acc + item.qty * price;
  }, 0);

  if (cartItems.length === 0) {
    return (
      <div
        className="container"
        style={{ marginTop: "4rem", textAlign: "center" }}
      >
        <h1>Your Cart is Empty</h1>
        <Link to="/" className="btn btn-primary" style={{ marginTop: "1rem" }}>
          Go Shopping
        </Link>
      </div>
    );
  }

  return (
    <div
      className="container"
      style={{ marginTop: "3rem", marginBottom: "4rem" }}
    >
      <h1 style={{ marginBottom: "2rem" }}>Shopping Cart</h1>
      <div className="cart-grid">
        <div
          style={{
            background: "white",
            padding: "2rem",
            borderRadius: "var(--radius)",
            boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
          }}
        >
          {cartItems.map((item) => {
            const currentPrice = item.variant
              ? item.variant.price
              : item.product.price;
            const currentStock = item.variant
              ? item.variant.stock
              : item.product.stock;
            const variantId = item.variant ? item.variant._id : null;

            return (
              <div
                key={`${item.product._id}-${variantId}`}
                className="cart-item"
              >
                {/* Image */}
                <div className="cart-item-image">
                  {item.product.image ? (
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                      }}
                    />
                  ) : (
                    <span
                      style={{
                        fontSize: "0.8rem",
                        color: "var(--text-secondary)",
                      }}
                    >
                      No Img
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="cart-item-details">
                  <Link
                    to={`/product/${item.product._id}`}
                    style={{
                      fontWeight: "600",
                      fontSize: "1.1rem",
                      color: "var(--text-color)",
                      lineHeight: "1.3",
                    }}
                  >
                    {item.product.name}
                  </Link>
                  {item.variant && (
                    <div
                      className="badge badge-success"
                      style={{
                        alignSelf: "flex-start",
                        fontSize: "0.75rem",
                        padding: "0.15rem 0.5rem",
                      }}
                    >
                      {item.variant.name}
                    </div>
                  )}
                  <div
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "0.95rem",
                      fontWeight: "500",
                    }}
                  >
                    ${currentPrice}
                  </div>

                  {/* Mobile Actions (Visible <= 640px via CSS logic if needed, but we'll put actions in grid col 2 for mobile) */}
                  <div className="cart-item-actions">
                    <select
                      value={item.qty}
                      onChange={(e) =>
                        updateQty(
                          item.product._id,
                          Number(e.target.value),
                          variantId
                        )
                      }
                      className="form-input"
                      style={{
                        padding: "0.4rem",
                        width: "70px",
                        fontSize: "0.9rem",
                      }}
                    >
                      {[
                        ...Array(
                          currentStock > 0 ? Math.min(10, currentStock) : 0
                        ).keys(),
                      ].map((x) => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() =>
                        removeFromCart(item.product._id, variantId)
                      }
                      className="btn"
                      style={{
                        color: "var(--danger-color)",
                        padding: "0.4rem",
                        background: "rgba(239, 68, 68, 0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        minWidth: "36px",
                        height: "36px",
                      }}
                      aria-label="Remove item"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            background: "white",
            padding: "2rem",
            borderRadius: "var(--radius)",
            boxShadow: "var(--card-shadow)",
            position: "sticky",
            top: "100px",
          }}
        >
          <h2 style={{ marginBottom: "1.5rem" }}>Order Summary</h2>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "1.5rem",
              fontSize: "1.25rem",
              fontWeight: "bold",
              color: "var(--text-color)",
            }}
          >
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button
            onClick={() => navigate("/checkout")}
            className="btn btn-primary"
            style={{ width: "100%", padding: "1rem" }}
          >
            Proceed to Checkout
          </button>

          <Link
            to="/"
            style={{
              display: "block",
              textAlign: "center",
              marginTop: "1rem",
              color: "var(--text-secondary)",
              fontSize: "0.9rem",
            }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
