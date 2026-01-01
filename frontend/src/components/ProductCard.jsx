import { Link } from "react-router-dom";
import { useState } from "react";
import { fixImageUrl } from "../utils/imageUtils";

const ProductCard = ({ product }) => {
  // Handle both image formats: single image string or images array
  const rawImage = product.image || (product.images && product.images.length > 0 && product.images[0]) || null;
  const productImage = fixImageUrl(rawImage);
  const [imageError, setImageError] = useState(false);
  
  return (
    <div className="card">
      <div className="card-image-container">
        {productImage && !imageError ? (
          <img
            src={productImage}
            alt={product.name}
            className="card image"
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
            }}
            onError={(e) => {
              setImageError(true);
              e.target.style.display = 'none';
            }}
            loading="lazy"
          />
        ) : null}
        {(!productImage || imageError) && (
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
              fontSize: "0.9rem",
              fontWeight: "500",
              padding: "1rem",
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>💻</div>
            <div>{product.brand || "No Image"}</div>
          </div>
        )}
      </div>

      <div style={{ padding: "0 1.5rem 1.5rem" }}>
        <div style={{ marginBottom: "0.5rem" }}>
          <span
            style={{
              fontSize: "0.85rem",
              color: "var(--text-secondary)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              fontWeight: "600",
            }}
          >
            {product.brand}
          </span>
        </div>

        <Link
          to={`/product/${product._id}`}
          style={{
            fontWeight: "700",
            fontSize: "1.1rem",
            marginBottom: "0.5rem",
            display: "block",
            color: "var(--text-color)",
            lineHeight: "1.4",
          }}
        >
          {product.name}
        </Link>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "1rem",
          }}
        >
          <div
            style={{
              fontWeight: "800",
              fontSize: "1.25rem",
              color: "var(--primary-color)",
            }}
          >
            ${product.price}
          </div>

          <Link
            to={`/product/${product._id}`}
            className="btn btn-primary"
            style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
