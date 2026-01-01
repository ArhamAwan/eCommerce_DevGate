import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState("");
  const [images, setImages] = useState([]); // Array of strings
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [countInStock, setCountInStock] = useState(0);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Variants
  const [variants, setVariants] = useState([]);
  const [newVariant, setNewVariant] = useState({
    name: "",
    price: 0,
    stock: 0,
  });

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    // Fetch Categories
    const fetchCategories = async () => {
      try {
        const { data } = await api.get("/categories");
        setCategories(data);
      } catch (err) {
        // Categories fetch failed
      }
    };
    fetchCategories();

    if (isEdit) {
      const fetchProduct = async () => {
        setLoading(true);
        try {
          const { data } = await api.get(`/products/${id}`);
          setName(data.name);
          setPrice(data.price);
          setImage(data.image);
          setImages(data.images || []);
          setBrand(data.brand);
          setCategory(data.category?._id || data.category);
          setCountInStock(data.stock);
          setDescription(data.description);
          setVariants(data.variants || []);
        } catch (err) {
          setError("Product not found");
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, isEdit]);

  const addVariantHandler = () => {
    if (!newVariant.name || newVariant.price <= 0) {
      alert("Please enter valid variant name and price");
      return;
    }
    setVariants([...variants, { ...newVariant }]);
    setNewVariant({ name: "", price: 0, stock: 0 });
  };

  const removeVariantHandler = (index) => {
    const updated = [...variants];
    updated.splice(index, 1);
    setVariants(updated);
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const productData = {
        name,
        price,
        image,
        images,
        brand,
        category,
        description,
        stock: countInStock,
        variants,
      };

      if (isEdit) {
        await api.put(`/products/${id}`, productData);
      } else {
        await api.post("/products", productData);
      }
      navigate("/admin/products");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  };

  if (loading && isEdit && !name)
    return (
      <div className="container" style={{ marginTop: "3rem" }}>
        Loading...
      </div>
    );

  return (
    <div
      className="container"
      style={{ marginTop: "3rem", maxWidth: "800px", marginBottom: "4rem" }}
    >
      <Link
        to="/admin/products"
        className="btn"
        style={{ paddingLeft: 0, marginBottom: "1rem" }}
      >
        &larr; Back to Products
      </Link>
      <h1>{isEdit ? "Edit Product" : "Create Product"}</h1>
      {error && (
        <div style={{ color: "red", marginBottom: "1rem" }}>{error}</div>
      )}

      <form
        onSubmit={submitHandler}
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <div>
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="form-label">Price (Base)</label>
              <input
                type="number"
                className="form-input"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="form-label">Stock (Base)</label>
              <input
                type="number"
                className="form-input"
                value={countInStock}
                onChange={(e) => setCountInStock(e.target.value)}
                required
              />
            </div>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <div>
              <label className="form-label">Brand</label>
              <input
                type="text"
                className="form-input"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="form-label">Category</label>
              <select
                className="form-input"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Image URL (Main)</label>
              <input
                type="text"
                className="form-input"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>
            <div>
              <label className="form-label">
                Gallery Images (One URL per line)
              </label>
              <textarea
                className="form-input"
                rows="4"
                value={images.join("\n")}
                onChange={(e) => setImages(e.target.value.split("\n"))}
                placeholder="https://example.com/img1.jpg&#10;https://example.com/img2.jpg"
              ></textarea>
            </div>
          </div>
        </div>

        <div>
          <label className="form-label">Description</label>
          <textarea
            className="form-input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
            required
          ></textarea>
        </div>

        {/* Variants Section */}
        <div
          style={{
            border: "1px solid var(--border-color)",
            padding: "1rem",
            borderRadius: "var(--radius)",
          }}
        >
          <h3 style={{ marginBottom: "1rem" }}>Product Variants</h3>

          {/* List Variants */}
          {variants.length > 0 && (
            <table
              style={{
                width: "100%",
                marginBottom: "1rem",
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr style={{ background: "#f8f9fa", textAlign: "left" }}>
                  <th style={{ padding: "0.5rem" }}>Name</th>
                  <th style={{ padding: "0.5rem" }}>Price</th>
                  <th style={{ padding: "0.5rem" }}>Stock</th>
                  <th style={{ padding: "0.5rem" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {variants.map((v, idx) => (
                  <tr
                    key={idx}
                    style={{ borderBottom: "1px solid var(--border-color)" }}
                  >
                    <td style={{ padding: "0.5rem" }}>{v.name}</td>
                    <td style={{ padding: "0.5rem" }}>${v.price}</td>
                    <td style={{ padding: "0.5rem" }}>{v.stock}</td>
                    <td style={{ padding: "0.5rem" }}>
                      <button
                        type="button"
                        onClick={() => removeVariantHandler(idx)}
                        style={{
                          color: "red",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* Add Variant Form */}
          <div style={{ display: "flex", gap: "1rem", alignItems: "flex-end" }}>
            <div style={{ flex: 2 }}>
              <label style={{ fontSize: "0.9rem" }}>
                Variant Name (e.g. Red, XL)
              </label>
              <input
                type="text"
                className="form-input"
                value={newVariant.name}
                onChange={(e) =>
                  setNewVariant({ ...newVariant, name: e.target.value })
                }
                placeholder="Name"
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: "0.9rem" }}>Price</label>
              <input
                type="number"
                className="form-input"
                value={newVariant.price}
                onChange={(e) =>
                  setNewVariant({
                    ...newVariant,
                    price: Number(e.target.value),
                  })
                }
                placeholder="Price"
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: "0.9rem" }}>Stock</label>
              <input
                type="number"
                className="form-input"
                value={newVariant.stock}
                onChange={(e) =>
                  setNewVariant({
                    ...newVariant,
                    stock: Number(e.target.value),
                  })
                }
                placeholder="Stock"
              />
            </div>
            <button
              type="button"
              onClick={addVariantHandler}
              className="btn"
              style={{ background: "var(--text-color)", color: "white" }}
            >
              Add
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
          style={{ marginTop: "1rem" }}
        >
          {isEdit ? "Update Product" : "Create Product"}
        </button>
      </form>
    </div>
  );
};

export default ProductEdit;
