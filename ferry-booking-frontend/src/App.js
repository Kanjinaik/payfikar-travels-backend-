import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import "./styles/payfikar-site.css";
import { brand } from "./content/payfikarContent";
import About from "./pages/about";
import Book from "./pages/ModernBooking";
import Explore from "./pages/explore";
import FAQ from "./pages/faq";
import Fleet from "./pages/fleet";
import Home from "./pages/InteractiveHome";
import Login from "./pages/login";
import MyBookings from "./pages/MyBookings";
import AdminDashboard from "./pages/ModernAdminDashboard";
import Register from "./pages/register";

const primaryNavLinks = [
  { to: "/book", label: "Book Now", homeHighlight: true },
  { to: "/book", label: "Schedule" },
  { to: "/about", label: "About Us" },
  { to: "/fleet", label: "Our Fleet" },
  { to: "/explore", label: "Explore" },
  { to: "/faq", label: "FAQ" },
  { to: "/faq", label: "Contact Us" },
];

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(localStorage.getItem("token")));
  const [userRole, setUserRole] = useState(localStorage.getItem("userRole") || "");

  useEffect(() => {
    const syncAuth = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("token")));
      setUserRole(localStorage.getItem("userRole") || "");
    };

    syncAuth();
    window.addEventListener("storage", syncAuth);
    return () => window.removeEventListener("storage", syncAuth);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setIsLoggedIn(Boolean(localStorage.getItem("token")));
    setUserRole(localStorage.getItem("userRole") || "");
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    setIsLoggedIn(false);
    setUserRole("");
    navigate("/");
  };

  return (
    <header className={`site-header ${isHomePage ? "site-header-home" : ""}`}>
      <div className="site-shell">
        <div className="site-nav-surface">
          <div className="site-nav">
            <Link to="/" className={`site-brand ${isHomePage ? "site-brand-home" : ""}`}>
              <span className="site-brand-mark">PT</span>
              <span>
                <strong>{brand.name}</strong>
                <small>{brand.tagline}</small>
              </span>
            </Link>

            <button
              type="button"
              className="site-menu-toggle"
              onClick={() => setMenuOpen((current) => !current)}
              aria-label="Toggle navigation"
            >
              Menu
            </button>

            <nav className={`site-links ${menuOpen ? "open" : ""}`}>
              {primaryNavLinks.map((item) => (
                <NavLink
                  key={`${item.label}-${item.to}`}
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      "site-nav-link",
                      item.homeHighlight ? "site-nav-link-accent" : "",
                      isActive ? "active" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              {isLoggedIn && <Link to="/my-bookings">My Bookings</Link>}
              {userRole === "admin" && <Link to="/admin">Admin</Link>}
            </nav>

            <div className="site-actions">
              {isLoggedIn ? (
                <button type="button" className="site-btn site-btn-login" onClick={handleLogout}>
                  Logout
                </button>
              ) : (
                <>
                  <Link to="/login" className="site-btn site-btn-login">
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-shell site-footer-grid">
        <div>
          <h3>{brand.name}</h3>
          <p>Premium coastal journeys, modern booking, and support-led ferry travel.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/fleet">Fleet</Link></li>
            <li><Link to="/explore">Explore</Link></li>
          </ul>
        </div>
        <div>
          <h4>Travel Help</h4>
          <ul>
            <li><Link to="/book">Book a route</Link></li>
            <li><Link to="/my-bookings">Manage bookings</Link></li>
            <li><Link to="/faq">Travel support</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>{brand.phone}</li>
            <li>{brand.email}</li>
            <li>{brand.address}</li>
          </ul>
        </div>
      </div>
      <div className="site-shell site-footer-bottom">
        <p>&copy; 2026 {brand.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}

function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const isAdminRoute = location.pathname.startsWith("/admin");

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const hostname = window.location.hostname.toLowerCase();

    if (hostname.startsWith("admin.") && location.pathname === "/") {
      navigate("/admin", { replace: true });
      return;
    }

    if (hostname.startsWith("travels.") && location.pathname === "/") {
      navigate("/book", { replace: true });
    }
  }, [location.pathname, navigate]);

  return (
    <>
      {!isAdminRoute && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/fleet" element={<Fleet />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/book" element={<Book />} />
        <Route path="/book/:id" element={<Book />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
      </Routes>
      {!isAdminRoute && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
