import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";

const CategoryEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEdit) {
      // Since we don't have a single category fetch endpoint publicly exposed sometimes,
      // we might need to fetch all and find, OR rely on backend implementing getById.
      // Based on controller analysis, we only saw list, create, update, delete.
      // Let's assume list and filter for now OR try a get.
      // Actually standard REST usually has get By Id. Let's try fetching all and finding for safety
      // if specific endpoint fails, or just assume the list cache.
      // Let's rely on standard backend practices: GET /categories often lists all.
      // Let's try GET /categories first and filter on client to be safe if GET /categories/:id isn't guaranteed.
      // Wait, categoryController had updateCategory at /:id. So DELETE works at /:id.
      // Likely GET /categories/:id might not be implemented in controller?
      // Step 161 showed list, create, update, delete. NO getById.
      // So we must fetch all and find.

      const fetchCategory = async () => {
        try {
          const { data } = await api.get("/categories");
          const cat = data.find((c) => c._id === id);
          if (cat) {
            setName(cat.name);
          } else {
            setError("Category not found");
          }
        } catch (err) {
          setError("Failed to load category");
        }
      };
      fetchCategory();
    }
  }, [id, isEdit]);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEdit) {
        await api.put(`/categories/${id}`, { name });
      } else {
        await api.post("/categories", { name });
      }
      navigate("/admin/categories");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ marginTop: "3rem", maxWidth: "600px" }}>
      <Link
        to="/admin/categories"
        className="btn"
        style={{ paddingLeft: 0, marginBottom: "1rem" }}
      >
        &larr; Back to Categories
      </Link>
      <h1>{isEdit ? "Edit Category" : "Create Category"}</h1>
      {error && (
        <div style={{ color: "red", marginBottom: "1rem" }}>{error}</div>
      )}

      <form onSubmit={submitHandler}>
        <div className="form-group">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
          style={{ marginTop: "1rem" }}
        >
          {loading ? "Saving..." : isEdit ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
};

export default CategoryEdit;
