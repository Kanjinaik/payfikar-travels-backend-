import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { brand, payfikarImages } from "../content/payfikarContent";

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await api.post("/login", formData);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("userRole", response.data.user.role);

      if (response.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/my-bookings");
      }
    } catch (error) {
      setError(error.response?.data?.message || "Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-wrap">
      <div className="site-shell auth-layout">
        <section
          className="auth-visual"
          style={{ backgroundImage: `url(${payfikarImages[6]})` }}
        >
          <span className="eyebrow eyebrow-light">Welcome back</span>
          <h1 className="display-title">{brand.name}</h1>
          <p className="lead-text">
            Sign in to manage your bookings, confirm travel details, and continue the Payfikar
            experience across upcoming sailings.
          </p>
        </section>

        <section className="auth-card">
          <span className="eyebrow">Login</span>
          <h1>Access your account</h1>
          <p>Use your registered Payfikar Travels credentials to continue.</p>

          {error && <div className="error-text">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-field" style={{ marginTop: "24px" }}>
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field" style={{ marginTop: "16px" }}>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="site-btn site-btn-primary" disabled={loading}>
                {loading ? "Signing in..." : "Login"}
              </button>
              <span className="helper-text">
                New here? <Link to="/register">Create an account</Link>
              </span>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

export default Login;
