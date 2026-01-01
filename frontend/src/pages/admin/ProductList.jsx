import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    const { data } = await api.get("/products");
    setProducts(Array.isArray(data) ? data : data.products || []);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteHandler = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await api.delete(`/products/${id}`);
        fetchProducts();
      } catch (err) {
        alert("Failed to delete product");
      }
    }
  };

  const createHandler = async () => {
    // Typically create a dummy product or navigate to create page
    // Let's navigate to create page
    navigate("/admin/product/create");
  };

  return (
    <div className="container" style={{ marginTop: "3rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "2rem",
        }}
      >
        <h1>Products</h1>
        <button onClick={createHandler} className="btn btn-primary">
          + Create Product
        </button>
      </div>

      <div className="table-responsive">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr
              style={{
                textAlign: "left",
                borderBottom: "1px solid var(--border-color)",
              }}
            >
              <th style={{ padding: "0.5rem" }}>ID</th>
              <th style={{ padding: "0.5rem" }}>NAME</th>
              <th style={{ padding: "0.5rem" }}>PRICE</th>
              <th style={{ padding: "0.5rem" }}>CATEGORY</th>
              <th style={{ padding: "0.5rem" }}>BRAND</th>
              <th style={{ padding: "0.5rem" }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product._id}
                style={{ borderBottom: "1px solid var(--border-color)" }}
              >
                <td style={{ padding: "0.5rem" }}>
                  {product._id.substring(0, 10)}...
                </td>
                <td style={{ padding: "0.5rem" }}>{product.name}</td>
                <td style={{ padding: "0.5rem" }}>${product.price}</td>
                <td style={{ padding: "0.5rem" }}>
                  {product.category?.name || product.category || "N/A"}
                </td>
                <td style={{ padding: "0.5rem" }}>{product.brand}</td>
                <td style={{ padding: "0.5rem" }}>
                  <Link
                    to={`/admin/product/${product._id}/edit`}
                    className="btn"
                    style={{
                      marginRight: "0.5rem",
                      padding: "0.25rem 0.5rem",
                      fontSize: "0.8rem",
                      border: "1px solid var(--border-color)",
                    }}
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => deleteHandler(product._id)}
                    className="btn"
                    style={{
                      background: "var(--danger-color)",
                      color: "white",
                      padding: "0.25rem 0.5rem",
                      fontSize: "0.8rem",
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
    </div>
  );
};

export default ProductList;
