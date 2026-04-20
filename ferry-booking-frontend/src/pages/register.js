import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { brand, payfikarImages } from "../content/payfikarContent";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (formData.password !== formData.password_confirmation) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      setLoading(false);
      return;
    }

    try {
      await api.post("/register", formData);
      setSuccess("Account created successfully. Redirecting to login...");
      window.setTimeout(() => navigate("/login"), 1800);
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-wrap">
      <div className="site-shell auth-layout">
        <section
          className="auth-visual"
          style={{ backgroundImage: `url(${payfikarImages[1]})` }}
        >
          <span className="eyebrow eyebrow-light">Create account</span>
          <h1 className="display-title">{brand.shortName} onboard</h1>
          <p className="lead-text">
            Register once to manage trips, save your booking history, and continue through the
            Payfikar booking flow.
          </p>
        </section>

        <section className="auth-card">
          <span className="eyebrow">Register</span>
          <h1>Create your account</h1>
          <p>Join the Payfikar Travels booking system and start reserving routes online.</p>

          {error && <div className="error-text">{error}</div>}
          {success && <div className="helper-text" style={{ color: "#29773f", fontWeight: 700 }}>{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-field" style={{ marginTop: "24px" }}>
              <label htmlFor="name">Full name</label>
              <input id="name" name="name" value={formData.name} onChange={handleChange} required />
            </div>

            <div className="form-field" style={{ marginTop: "16px" }}>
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
                minLength="6"
              />
            </div>

            <div className="form-field" style={{ marginTop: "16px" }}>
              <label htmlFor="password_confirmation">Confirm password</label>
              <input
                id="password_confirmation"
                type="password"
                name="password_confirmation"
                value={formData.password_confirmation}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="site-btn site-btn-primary" disabled={loading}>
                {loading ? "Creating..." : "Create account"}
              </button>
              <span className="helper-text">
                Already registered? <Link to="/login">Login here</Link>
              </span>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

export default Register;
