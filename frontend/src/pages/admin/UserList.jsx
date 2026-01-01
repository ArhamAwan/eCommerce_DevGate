import { useEffect, useState } from "react";
import api from "../../api/axios";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get("/users");
      setUsers(data);
    } catch (err) {
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteHandler = async (id) => {
    if (window.confirm("Are you sure? This action cannot be undone.")) {
      try {
        await api.delete(`/users/${id}`);
        fetchUsers();
      } catch (err) {
        alert("Failed to delete user");
      }
    }
  };

  return (
    <div className="container" style={{ marginTop: "3rem" }}>
      <h1 style={{ marginBottom: "2rem" }}>Users</h1>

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
                <th style={{ padding: "1rem" }}>Email</th>
                <th style={{ padding: "1rem" }}>Role</th>
                <th style={{ padding: "1rem" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr
                  key={user._id}
                  style={{ borderBottom: "1px solid var(--border-color)" }}
                >
                  <td style={{ padding: "1rem" }}>{user._id}</td>
                  <td style={{ padding: "1rem" }}>{user.name}</td>
                  <td style={{ padding: "1rem" }}>
                    <a href={`mailto:${user.email}`}>{user.email}</a>
                  </td>
                  <td style={{ padding: "1rem" }}>
                    {user.role === "admin" ? (
                      <span className="badge badge-success">Admin</span>
                    ) : (
                      "User"
                    )}
                  </td>
                  <td style={{ padding: "1rem" }}>
                    <button
                      onClick={() => deleteHandler(user._id)}
                      className="btn"
                      style={{
                        background: "var(--danger-color)",
                        color: "white",
                        padding: "0.5rem 1rem",
                      }}
                      disabled={user.role === "admin"} // Prevent deleting admins ideally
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

export default UserList;
