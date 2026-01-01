import { useEffect, useState } from "react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";

import Hero from "../components/Hero";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  // Filter States
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("");
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Debounce search
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);

  // Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get("/categories");
        setCategories(data);
      } catch (err) {
        // Categories fetch failed - continue without filters
      }
    };
    fetchCategories();
  }, []);

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {
          search: debouncedSearch,
          category,
          sort,
          minPrice,
          maxPrice,
          minRating,
          inStock: inStock ? "true" : undefined,
          page,
        };

        // Filter out empty params
        if (!params.search) delete params.search;
        if (!params.category) delete params.category;
        if (!params.minPrice) delete params.minPrice;
        if (!params.maxPrice) delete params.maxPrice;
        if (!params.minRating) delete params.minRating;

        const { data } = await api.get("/products", { params });

        // Handle paginated response
        if (data.products) {
          setProducts(data.products);
          setPages(data.pages);
          setPage(data.page);
        } else {
          // Fallback if backend returns just array (shouldn't happen with new backend)
          setProducts(data);
        }

        setError(null);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [
    debouncedSearch,
    category,
    sort,
    minPrice,
    maxPrice,
    minRating,
    inStock,
    page,
  ]);

  return (
    <>
      <Hero />
      <div
        className="container"
        id="products"
        style={{ marginTop: "2rem", marginBottom: "4rem" }}
      >
        <h1 style={{ marginBottom: "2rem" }}>Latest Products</h1>

        <div className="home-grid">
          {/* Sidebar */}
          <aside
            style={{
              background: "white",
              padding: "1.5rem",
              borderRadius: "var(--radius)",
              border: "1px solid var(--border-color)",
            }}
          >
            <h3 style={{ marginBottom: "1rem" }}>Filters</h3>

            {/* Category */}
            <div style={{ marginBottom: "1.5rem" }}>
              <label className="form-label">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="form-input"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div style={{ marginBottom: "1.5rem" }}>
              <label className="form-label">Price Range</label>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="form-input"
                  style={{ width: "100%" }}
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="form-input"
                  style={{ width: "100%" }}
                />
              </div>
            </div>

            {/* Rating */}
            <div style={{ marginBottom: "1.5rem" }}>
              <label className="form-label">Min Rating</label>
              <select
                value={minRating}
                onChange={(e) => setMinRating(e.target.value)}
                className="form-input"
              >
                <option value="">Any Rating</option>
                <option value="4">4 Stars & Up</option>
                <option value="3">3 Stars & Up</option>
                <option value="2">2 Stars & Up</option>
              </select>
            </div>

            {/* Availability */}
            <div style={{ marginBottom: "1.5rem" }}>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={inStock}
                  onChange={(e) => setInStock(e.target.checked)}
                />
                In Stock Only
              </label>
            </div>

            <button
              onClick={() => {
                setSearch("");
                setCategory("");
                setMinPrice("");
                setMaxPrice("");
                setMinRating("");
                setInStock(false);
                setSort("newest");
                setPage(1);
              }}
              className="btn"
              style={{ width: "100%", border: "1px solid var(--border-color)" }}
            >
              Reset Filters
            </button>
          </aside>

          {/* Main Content */}
          <div>
            {/* Top Bar */}
            <div className="home-top-bar">
              <div style={{ flex: 1, minWidth: "200px" }}>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="form-input"
                  style={{ width: "100%" }}
                />
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="form-input"
                style={{ width: "200px" }} // Keep fixed on desktop, CSS overrides on mobile
              >
                <option value="newest">Newest</option>
                <option value="popularity">Most Popular</option>
                <option value="priceAsc">Price: Low to High</option>
                <option value="priceDesc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            {loading ? (
              <div style={{ textAlign: "center", padding: "2rem" }}>
                Loading products...
              </div>
            ) : error ? (
              <div style={{ color: "red", textAlign: "center" }}>{error}</div>
            ) : products.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "4rem",
                  color: "var(--text-secondary)",
                }}
              >
                <h2>No products found</h2>
                <p>Try adjusting your search or filters.</p>
              </div>
            ) : (
              <>
                <div className="grid-2">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {pages > 1 && (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: "1rem",
                      marginTop: "3rem",
                    }}
                  >
                    <button
                      disabled={page === 1}
                      onClick={() => setPage((p) => p - 1)}
                      className="btn"
                      style={{ border: "1px solid var(--border-color)" }}
                    >
                      Previous
                    </button>
                    <span style={{ alignSelf: "center", fontWeight: "600" }}>
                      Page {page} of {pages}
                    </span>
                    <button
                      disabled={page === pages}
                      onClick={() => setPage((p) => p + 1)}
                      className="btn"
                      style={{ border: "1px solid var(--border-color)" }}
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
