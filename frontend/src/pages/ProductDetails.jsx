import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth(); // Moved to top level
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [imageError, setImageError] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
        // Set active image - prefer image field, then first from images array
        const initialImage = data.image || (data.images && data.images.length > 0 ? data.images[0] : "");
        setActiveImage(initialImage);
        setImageError(false);
        // Default to first variant if exists
        if (data.variants && data.variants.length > 0) {
          setSelectedVariant(data.variants[0]);
        }
      } catch (err) {
        setError("Failed to load product details");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (user) {
      // Use variable 'user', do not call hook here
      api
        .get("/auth/wishlist")
        .then(({ data }) => {
          if (data.some((item) => item._id === id)) {
            setIsInWishlist(true);
          }
        })
        .catch(() => {});
    }
  }, [id, user]);

  const handleAddToCart = () => {
    // If variants exist but none selected (shouldn't happen with default), valid check
    if (product.variants?.length > 0 && !selectedVariant) {
      alert("Please select a variant");
      return;
    }

    addToCart(product, qty, selectedVariant);
    navigate("/cart");
  };

  const toggleWishlist = async () => {
    if (!user) {
      // Use variable 'user'
      alert("Please login to add to wishlist");
      return;
    }
    try {
      if (isInWishlist) {
        await api.delete(`/auth/wishlist/${id}`);
        setIsInWishlist(false);
        alert("Removed from Wishlist");
      } else {
        await api.post(`/auth/wishlist/${id}`);
        setIsInWishlist(true);
        alert("Added to Wishlist ❤️");
      }
    } catch (err) {
      alert("Failed to update wishlist");
    }
  };

  // Review State
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [loadingReview, setLoadingReview] = useState(false);

  const submitReviewHandler = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      setReviewError("Please select a rating");
      return;
    }
    setLoadingReview(true);
    setReviewError("");
    try {
      await api.post(`/products/${id}/reviews`, { rating, comment });
      setReviewSuccess(true);
      setComment("");
      setRating(0);
      // Refresh product to show new review
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch (err) {
      setReviewError(err.response?.data?.message || "Error submitting review");
    } finally {
      setLoadingReview(false);
    }
  };

  if (loading)
    return (
      <div className="container" style={{ marginTop: "2rem" }}>
        Loading...
      </div>
    );
  if (error)
    return (
      <div className="container" style={{ marginTop: "2rem", color: "red" }}>
        {error}
      </div>
    );
  if (!product)
    return (
      <div className="container" style={{ marginTop: "2rem" }}>
        Product not found
      </div>
    );

  // Determine current display values
  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const currentStock = selectedVariant ? selectedVariant.stock : product.stock;

  return (
    <div
      className="container"
      style={{ marginTop: "3rem", marginBottom: "4rem" }}
    >
      <button
        onClick={() => navigate(-1)}
        className="btn-back"
        style={{ marginBottom: "2rem" }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 12H5m7-7l-7 7 7 7" />
        </svg>
        Back
      </button>

      <div className="product-details-grid">
        {/* Image Section - Gallery */}
        <div style={{ minWidth: "0" }}>
          <div
            style={{
              background: "white",
              borderRadius: "var(--radius)",
              padding: "2rem",
              boxShadow: "var(--card-shadow)",
              border: "1px solid var(--border-color)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "400px",
              marginBottom: "1rem",
            }}
          >
            {activeImage && !imageError ? (
              <img
                src={activeImage}
                alt={product.name}
                style={{
                  maxWidth: "100%",
                  maxHeight: "500px",
                  objectFit: "contain",
                }}
                onError={() => setImageError(true)}
                loading="lazy"
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 100%)",
                  color: "var(--text-secondary)",
                  fontSize: "1.1rem",
                  fontWeight: "500",
                  padding: "2rem",
                }}
              >
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>💻</div>
                <div>{product.brand || "No Image Available"}</div>
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div
              style={{
                display: "flex",
                gap: "1rem",
                overflowX: "auto",
                paddingBottom: "0.5rem",
              }}
            >
              {[product.image, ...product.images]
                // Deduplicate images if product.image is also in product.images
                .filter(
                  (url, index, self) => url && self.indexOf(url) === index
                )
                .map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "var(--radius)",
                      border:
                        activeImage === img
                          ? "2px solid var(--primary-color)"
                          : "1px solid var(--border-color)",
                      padding: "0.5rem",
                      background: "white",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx}`}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                      loading="lazy"
                    />
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Info Section */}
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "0.5rem",
            }}
          >
            <p
              style={{
                fontSize: "1rem",
                color: "var(--text-secondary)",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "1px",
                margin: 0,
              }}
            >
              {product.brand}
            </p>
            {currentStock > 0 ? (
              <span className="badge badge-success">In Stock</span>
            ) : (
              <span className="badge badge-danger">Out of Stock</span>
            )}
          </div>

          <h1
            style={{
              fontSize: "2.5rem",
              marginBottom: "1rem",
              color: "var(--text-color)",
              lineHeight: "1.2",
            }}
          >
            {product.name}
          </h1>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              marginBottom: "1.5rem",
            }}
          >
            <div
              style={{
                fontSize: "2rem",
                fontWeight: "700",
                color: "var(--primary-color)",
              }}
            >
              ${currentPrice}
            </div>
            {/* Placeholder for Rating Stars if needed */}
            <div style={{ color: "gold", fontSize: "1.2rem" }}>
              {"★".repeat(Math.round(product.rating || 0))}
              {"☆".repeat(5 - Math.round(product.rating || 0))}
              <span
                style={{
                  fontSize: "0.9rem",
                  color: "var(--text-secondary)",
                  marginLeft: "0.5rem",
                }}
              >
                ({product.numReviews} reviews)
              </span>
            </div>
          </div>

          <p
            style={{
              lineHeight: "1.6",
              color: "var(--text-secondary)",
              marginBottom: "2rem",
              fontSize: "1rem",
            }}
          >
            {product.description}
          </p>

          <hr
            style={{
              border: "0",
              borderTop: "1px solid var(--border-color)",
              marginBottom: "2rem",
            }}
          />

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div style={{ marginBottom: "2rem" }}>
              <label
                className="form-label"
                style={{ marginBottom: "0.75rem", display: "block" }}
              >
                Configuration
              </label>
              <div
                style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
              >
                {product.variants.map((variant) => (
                  <button
                    key={variant._id}
                    onClick={() => setSelectedVariant(variant)}
                    style={{
                      padding: "0.75rem 1.25rem",
                      border:
                        selectedVariant?._id === variant._id
                          ? "2px solid var(--primary-color)"
                          : "1px solid var(--border-color)",
                      borderRadius: "var(--radius)",
                      background:
                        selectedVariant?._id === variant._id
                          ? "rgba(37, 99, 235, 0.05)"
                          : "white",
                      color:
                        selectedVariant?._id === variant._id
                          ? "var(--primary-color)"
                          : "var(--text-color)",
                      cursor: "pointer",
                      fontWeight: "600",
                      transition: "all 0.2s",
                      minWidth: "120px",
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: "0.9rem" }}>{variant.name}</div>
                    {variant.price !== product.price && (
                      <div style={{ fontSize: "0.8rem", opacity: 0.8 }}>
                        ${variant.price}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div style={{ display: "flex", gap: "1rem", alignItems: "stretch" }}>
            <div style={{ width: "100px" }}>
              {/* Custom Quantity Input Look */}
              <div style={{ position: "relative" }}>
                <select
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="form-input"
                  style={{
                    textAlign: "center",
                    height: "50px",
                    fontSize: "1.1rem",
                    fontWeight: "bold",
                    paddingLeft: "1rem",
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
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="btn btn-primary"
              style={{
                flex: "1",
                height: "50px",
                fontSize: "1.1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
              }}
              disabled={currentStock === 0}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {currentStock > 0 ? "Add to Cart" : "Out of Stock"}
            </button>

            <button
              onClick={toggleWishlist}
              className="btn"
              style={{
                border: "1px solid var(--border-color)",
                background: "white",
                height: "50px",
                width: "50px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: isInWishlist
                  ? "var(--danger-color)"
                  : "var(--text-secondary)",
                fontSize: "1.5rem",
              }}
              title="Add to Wishlist"
            >
              {isInWishlist ? "♥" : "♡"}
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div style={{ marginTop: "4rem" }}>
        <h2>Reviews</h2>
        {product.reviews.length === 0 && <p>No reviews yet.</p>}

        <div style={{ marginTop: "1rem", marginBottom: "2rem" }}>
          {product.reviews.map((review) => (
            <div
              key={review._id}
              style={{
                borderBottom: "1px solid var(--border-color)",
                padding: "1rem 0",
              }}
            >
              <strong>{review.name}</strong>
              <div style={{ color: "gold", margin: "0.25rem 0" }}>
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </div>
              <p>{review.createdAt.substring(0, 10)}</p>
              <p style={{ marginTop: "0.5rem" }}>{review.comment}</p>
            </div>
          ))}
        </div>

        <h3>Write a Customer Review</h3>
        {user ? (
          <form
            onSubmit={submitReviewHandler}
            style={{
              maxWidth: "500px",
              marginTop: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {reviewError && <div style={{ color: "red" }}>{reviewError}</div>}
            {reviewSuccess && (
              <div style={{ color: "green" }}>
                Review submitted successfully!
              </div>
            )}

            <div>
              <label style={{ display: "block", marginBottom: "0.5rem" }}>
                Rating
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                style={{
                  padding: "0.5rem",
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--border-color)",
                  width: "100%",
                }}
              >
                <option value="">Select...</option>
                <option value="1">1 - Poor</option>
                <option value="2">2 - Fair</option>
                <option value="3">3 - Good</option>
                <option value="4">4 - Very Good</option>
                <option value="5">5 - Excellent</option>
              </select>
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "0.5rem" }}>
                Comment
              </label>
              <textarea
                rows="3"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                style={{
                  padding: "0.5rem",
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--border-color)",
                  width: "100%",
                }}
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loadingReview}
            >
              {loadingReview ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        ) : (
          <p>
            Please{" "}
            <span
              onClick={() => navigate("/login")}
              style={{
                color: "var(--primary-color)",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              sign in
            </span>{" "}
            to write a review.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
