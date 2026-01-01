import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo">
          TechStore
        </Link>
        <nav>
          <ul className="nav-list">
            <li>
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            <li>
              <Link to="/cart" className="nav-link">
                Cart
              </Link>
            </li>
            {user ? (
              <>
                <li>
                  <Link to="/profile" className="nav-link">
                    Profile
                  </Link>
                </li>
                <li>
                  <Link
                    to="/wishlist"
                    className="nav-link"
                    style={{ color: "#e11d48" }}
                  >
                    Wishlist ❤️
                  </Link>
                </li>
                {user.role === "admin" && (
                  <li>
                    <Link
                      to="/admin/dashboard"
                      className="nav-link"
                      style={{ color: "var(--danger-color)" }}
                    >
                      Admin
                    </Link>
                  </li>
                )}
                <li>
                  <button
                    onClick={logout}
                    className="btn btn-primary"
                    style={{ padding: "0.5rem 1rem" }}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" className="nav-link">
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="btn btn-primary"
                    style={{ padding: "0.5rem 1rem" }}
                  >
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
