import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

const Checkout = () => {
  const { cartItems, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("paypal");

  // Guest
  const [guestEmail, setGuestEmail] = useState("");

  // Coupon State
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [isCouponApplied, setIsCouponApplied] = useState(false);

  useEffect(() => {
    if (cartItems.length === 0) {
      navigate("/cart");
    }
  }, [cartItems, navigate]);

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      const price = item.variant ? item.variant.price : item.product.price;
      return acc + price * item.qty;
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const shippingThreshold = 100;
  const shippingPrice = subtotal > shippingThreshold ? 0 : 15;
  const taxable = Math.max(0, subtotal - discount);
  const taxPrice = Number((0.1 * taxable).toFixed(2));
  const totalPrice = taxable + shippingPrice + taxPrice;

  const applyCouponHandler = async () => {
    if (!couponCode) return;
    try {
      const { data } = await api.post("/orders/validate-coupon", {
        couponCode,
        subtotal,
      });
      setDiscount(data.discountAmount);
      setIsCouponApplied(true);
      setCouponMessage(
        `Coupon Applied! Saved $${data.discountAmount.toFixed(2)}`
      );
    } catch (err) {
      setDiscount(0);
      setIsCouponApplied(false);
      setCouponMessage(err.response?.data?.message || "Invalid Coupon");
    }
  };

  const [loading, setLoading] = useState(false);

  const placeOrder = async (e) => {
    e.preventDefault();

    // Validation
    if (!user && !guestEmail) {
      alert("Please provide an email address");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty");
      return;
    }

    setLoading(true);

    try {
      const orderData = {
        guestEmail: user ? null : guestEmail,
        items: cartItems.map((x) => ({
          product: x.product._id,
          quantity: x.qty, // Backend expects 'quantity', not 'qty'
          name: x.product.name,
          image:
            x.product.image || (x.product.images && x.product.images[0]) || "",
          price: x.variant ? x.variant.price : x.product.price,
        })),
        shippingAddress: {
          fullName,
          address,
          city,
          postalCode,
          country,
          phone,
        },
        paymentMethod,
        couponCode: isCouponApplied ? couponCode : null,
      };

      const response = await api.post("/orders", orderData);
      const data = response.data;

      const orderId = data?._id || data?.id || "unknown";

      clearCart();
      navigate(`/order-success?orderId=${orderId}`, { replace: true });
    } catch (err) {
      const msg =
        err.response?.data?.message || err.message || "Failed to place order";
      alert("Order failed: " + msg);
      setLoading(false);
    }
  };

  if (cartItems.length === 0) return null;

  return (
    <div
      className="container"
      style={{ marginTop: "3rem", marginBottom: "4rem" }}
    >
      <div className="checkout-grid">
        {/* Left Column: Forms */}
        <div
          style={{
            background: "white",
            padding: "2rem",
            borderRadius: "var(--radius)",
            boxShadow: "var(--card-shadow)",
            border: "1px solid var(--border-color)",
          }}
        >
          <h1 style={{ marginBottom: "2rem" }}>Checkout</h1>

          {!user && (
            <div
              style={{
                marginBottom: "2rem",
                padding: "1.5rem",
                background: "#f0fdf4",
                borderRadius: "var(--radius)",
                border: "1px solid #bbf7d0",
              }}
            >
              <h3
                style={{
                  fontSize: "1.1rem",
                  marginBottom: "0.5rem",
                  color: "#166534",
                }}
              >
                Fast Checkout
              </h3>
              <p
                style={{
                  marginBottom: "1rem",
                  fontSize: "0.95rem",
                  color: "#15803d",
                }}
              >
                No account required to place an order.
              </p>
              <div style={{ marginBottom: "0.5rem" }}>
                <label className="form-label">
                  Email for Order Confirmation
                </label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="form-input"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  required={!user}
                />
              </div>
              <p
                style={{
                  marginTop: "1rem",
                  fontSize: "0.9rem",
                  color: "#15803d",
                }}
              >
                Already have an account?{" "}
                <span
                  onClick={() => navigate("/login?redirect=checkout")}
                  style={{
                    color: "var(--primary-color)",
                    cursor: "pointer",
                    textDecoration: "underline",
                    fontWeight: "600",
                  }}
                >
                  Login here
                </span>
              </p>
            </div>
          )}

          <form
            id="checkout-form"
            onSubmit={placeOrder}
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            <div>
              <h2
                style={{
                  marginBottom: "1rem",
                  fontSize: "1.25rem",
                  borderBottom: "1px solid var(--border-color)",
                  paddingBottom: "0.5rem",
                }}
              >
                Shipping Address
              </h2>
              <div style={{ display: "grid", gap: "1rem" }}>
                <div>
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="form-label">Address</label>
                  <input
                    type="text"
                    placeholder="123 Main St"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                    className="form-input"
                  />
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1rem",
                  }}
                >
                  <div>
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      placeholder="New York"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Postal Code</label>
                    <input
                      type="text"
                      placeholder="10001"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      required
                      className="form-input"
                    />
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1rem",
                  }}
                >
                  <div>
                    <label className="form-label">Country</label>
                    <input
                      type="text"
                      placeholder="United States"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      required
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="form-input"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2
                style={{
                  marginBottom: "1rem",
                  marginTop: "1rem",
                  fontSize: "1.25rem",
                  borderBottom: "1px solid var(--border-color)",
                  paddingBottom: "0.5rem",
                }}
              >
                Payment Method
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}
              >
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "1rem",
                    border:
                      paymentMethod === "paypal"
                        ? "2px solid var(--primary-color)"
                        : "1px solid var(--border-color)",
                    borderRadius: "var(--radius)",
                    cursor: "pointer",
                    background:
                      paymentMethod === "paypal" ? "#f0f9ff" : "white",
                    transition: "all 0.2s",
                  }}
                >
                  <input
                    type="radio"
                    value="paypal"
                    checked={paymentMethod === "paypal"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ accentColor: "var(--primary-color)" }}
                  />
                  <span style={{ fontWeight: "600" }}>
                    PayPal or Credit Card
                  </span>
                </label>

                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "1rem",
                    border:
                      paymentMethod === "card"
                        ? "2px solid var(--primary-color)"
                        : "1px solid var(--border-color)",
                    borderRadius: "var(--radius)",
                    cursor: "pointer",
                    background: paymentMethod === "card" ? "#f0f9ff" : "white",
                    transition: "all 0.2s",
                  }}
                >
                  <input
                    type="radio"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ accentColor: "var(--primary-color)" }}
                  />
                  <span style={{ fontWeight: "600" }}>
                    Credit Card (Stripe Wrapper)
                  </span>
                </label>

                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "1rem",
                    border:
                      paymentMethod === "cash"
                        ? "2px solid var(--primary-color)"
                        : "1px solid var(--border-color)",
                    borderRadius: "var(--radius)",
                    cursor: "pointer",
                    background: paymentMethod === "cash" ? "#f0f9ff" : "white",
                    transition: "all 0.2s",
                  }}
                >
                  <input
                    type="radio"
                    value="cash"
                    checked={paymentMethod === "cash"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ accentColor: "var(--primary-color)" }}
                  />
                  <span style={{ fontWeight: "600" }}>Cash on Delivery</span>
                </label>
              </div>
            </div>
          </form>
        </div>

        {/* Right Column: Order Summary */}
        <div
          style={{
            background: "white",
            padding: "2rem",
            borderRadius: "var(--radius)",
            boxShadow: "var(--card-shadow)",
            border: "1px solid var(--border-color)",
            height: "fit-content",
            position: "sticky",
            top: "100px",
            marginTop: "10px",
          }}
        >
          <h2 style={{ marginBottom: "1.5rem" }}>Order Summary</h2>

          <div
            style={{
              marginBottom: "1.5rem",
              maxHeight: "300px",
              overflowY: "auto",
              paddingRight: "0.5rem",
            }}
          >
            {cartItems.map((item) => (
              <div
                key={item.product._id + (item.variant?._id || "")}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.95rem",
                  marginBottom: "0.75rem",
                  borderBottom: "1px dashed var(--border-color)",
                  paddingBottom: "0.75rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <div style={{ position: "relative" }}>
                    <img
                      src={item.product.image}
                      alt=""
                      style={{
                        width: "40px",
                        height: "40px",
                        objectFit: "contain",
                        background: "#f8f9fa",
                        borderRadius: "4px",
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: "-5px",
                        right: "-5px",
                        background: "var(--text-secondary)",
                        color: "white",
                        borderRadius: "50%",
                        width: "18px",
                        height: "18px",
                        fontSize: "0.75rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {item.qty}
                    </span>
                  </div>
                  <div>
                    <div
                      style={{ fontWeight: "500", color: "var(--text-color)" }}
                    >
                      {item.product.name}
                    </div>
                    {item.variant && (
                      <div
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {item.variant.name}
                      </div>
                    )}
                  </div>
                </div>
                <span style={{ fontWeight: "600" }}>
                  $
                  {(
                    (item.variant ? item.variant.price : item.product.price) *
                    item.qty
                  ).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              borderTop: "2px solid var(--border-color)",
              paddingTop: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "var(--text-secondary)",
              }}
            >
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            {/* Coupon Input */}
            <div style={{ display: "flex", gap: "0.5rem", margin: "0.5rem 0" }}>
              <input
                type="text"
                placeholder="Coupon Code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                className="form-input"
                disabled={isCouponApplied}
                style={{ fontSize: "0.9rem", padding: "0.6rem" }}
              />
              <button
                type="button"
                onClick={applyCouponHandler}
                className="btn"
                style={{
                  background: "var(--text-color)",
                  color: "white",
                  padding: "0.6rem 1rem",
                  fontSize: "0.9rem",
                }}
                disabled={isCouponApplied}
              >
                Apply
              </button>
            </div>
            {couponMessage && (
              <div
                style={{
                  background: isCouponApplied ? "#dcfce7" : "#fee2e2",
                  color: isCouponApplied ? "#166534" : "#991b1b",
                  fontSize: "0.85rem",
                  padding: "0.5rem",
                  borderRadius: "var(--radius)",
                  textAlign: "center",
                }}
              >
                {couponMessage}
              </div>
            )}

            {discount > 0 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  color: "#166534",
                  fontWeight: "600",
                }}
              >
                <span>Discount</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "var(--text-secondary)",
              }}
            >
              <span>Shipping</span>
              <span>
                {shippingPrice === 0 ? "Free" : `$${shippingPrice.toFixed(2)}`}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "var(--text-secondary)",
              }}
            >
              <span>Tax (10%)</span>
              <span>${taxPrice.toFixed(2)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: "800",
                fontSize: "1.5rem",
                marginTop: "1rem",
                borderTop: "2px solid var(--border-color)",
                paddingTop: "1rem",
                color: "var(--primary-color)",
              }}
            >
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            form="checkout-form"
            className="btn btn-primary"
            style={{
              marginTop: "2rem",
              width: "100%",
              padding: "1rem",
              fontSize: "1.1rem",
              opacity: loading ? 0.7 : 1,
              boxShadow: "0 4px 6px -1px rgba(79, 70, 229, 0.4)",
            }}
            disabled={loading}
          >
            {loading ? "Placing Order..." : `Pay $${totalPrice.toFixed(2)}`}
          </button>

          <p
            style={{
              textAlign: "center",
              marginTop: "1rem",
              fontSize: "0.85rem",
              color: "var(--text-secondary)",
            }}
          >
            Secure Checkout powered by TechStore
          </p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
