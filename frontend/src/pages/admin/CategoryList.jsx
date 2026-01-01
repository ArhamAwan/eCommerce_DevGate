import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCategories = async () => {
    try {
      const { data } = await api.get("/categories");
      setCategories(data);
    } catch (err) {
      setError("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const deleteHandler = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await api.delete(`/categories/${id}`);
        fetchCategories();
      } catch (err) {
        alert("Failed to delete category");
      }
    }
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
        <h1>Categories</h1>
        <Link to="/admin/category/create" className="btn btn-primary">
          + Create Category
        </Link>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <div className="table-responsive">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f8f9fa", textAlign: "left" }}>
                <th style={{ padding: "1rem" }}>ID</th>
                <th style={{ padding: "1rem" }}>Name</th>
                <th style={{ padding: "1rem" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr
                  key={category._id}
                  style={{ borderBottom: "1px solid var(--border-color)" }}
                >
                  <td style={{ padding: "1rem" }}>{category._id}</td>
                  <td style={{ padding: "1rem" }}>{category.name}</td>
                  <td style={{ padding: "1rem" }}>
                    <Link
                      to={`/admin/category/${category._id}/edit`}
                      className="btn"
                      style={{
                        marginRight: "0.5rem",
                        border: "1px solid var(--border-color)",
                        padding: "0.5rem 1rem",
                      }}
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteHandler(category._id)}
                      className="btn"
                      style={{
                        background: "var(--danger-color)",
                        color: "white",
                        padding: "0.5rem 1rem",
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

export default CategoryList;
