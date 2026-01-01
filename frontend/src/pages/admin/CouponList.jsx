import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const CouponList = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form State
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [expiry, setExpiry] = useState("");

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    try {
      const { data } = await api.get("/coupons");
      setCoupons(data);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch coupons");
      setLoading(false);
    }
  };

  const deleteHandler = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await api.delete(`/coupons/${id}`);
        setCoupons(coupons.filter((c) => c._id !== id));
      } catch (err) {
        alert("Failed to delete coupon");
      }
    }
  };

  const createHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/coupons", {
        code,
        discountPercentage: Number(discount),
        expiryDate: expiry,
      });
      setCoupons([data, ...coupons]);
      setCode("");
      setDiscount(0);
      setExpiry("");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create coupon");
    }
  };

  return (
    <div
      className="container"
      style={{ marginTop: "3rem", marginBottom: "4rem" }}
    >
      <Link
        to="/admin/dashboard"
        className="btn"
        style={{ paddingLeft: 0, marginBottom: "1rem" }}
      >
        &larr; Back to Dashboard
      </Link>
      <h1 style={{ marginBottom: "2rem" }}>Manage Coupons</h1>

      {/* Create Form */}
      <div
        style={{
          background: "#f8f9fa",
          padding: "1.5rem",
          borderRadius: "var(--radius)",
          marginBottom: "2rem",
        }}
      >
        <h3 style={{ marginBottom: "1rem" }}>Create New Coupon</h3>
        <form
          onSubmit={createHandler}
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            alignItems: "flex-end",
          }}
        >
          <div>
            <label className="form-label" style={{ fontSize: "0.9rem" }}>
              Code
            </label>
            <input
              type="text"
              className="form-input"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              required
              placeholder="SALE20"
            />
          </div>
          <div>
            <label className="form-label" style={{ fontSize: "0.9rem" }}>
              Discount (%)
            </label>
            <input
              type="number"
              className="form-input"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              required
              min="1"
              max="100"
            />
          </div>
          <div>
            <label className="form-label" style={{ fontSize: "0.9rem" }}>
              Expiry Date
            </label>
            <input
              type="date"
              className="form-input"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            style={{ height: "42px" }}
          >
            Create
          </button>
        </form>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <div className="table-responsive">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
                <th style={{ padding: "1rem" }}>Code</th>
                <th style={{ padding: "1rem" }}>Discount</th>
                <th style={{ padding: "1rem" }}>Expiry</th>
                <th style={{ padding: "1rem" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((coupon) => (
                <tr
                  key={coupon._id}
                  style={{ borderBottom: "1px solid var(--border-color)" }}
                >
                  <td style={{ padding: "1rem", fontWeight: "bold" }}>
                    {coupon.code}
                  </td>
                  <td style={{ padding: "1rem" }}>
                    {coupon.discountPercentage}%
                  </td>
                  <td style={{ padding: "1rem" }}>
                    {new Date(coupon.expiryDate).toLocaleDateString()}
                  </td>
                  <td style={{ padding: "1rem" }}>
                    <button
                      onClick={() => deleteHandler(coupon._id)}
                      className="btn"
                      style={{
                        color: "var(--danger-color)",
                        padding: "0.5rem",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CouponList;
