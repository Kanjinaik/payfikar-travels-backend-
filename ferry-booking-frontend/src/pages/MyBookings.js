import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { brand } from "../content/payfikarContent";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [reloadToken, setReloadToken] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const loadBookings = async () => {
      try {
        setLoading(true);
        const response = await api.get("bookings/my");
        let bookingData = response.data.data || [];

        if (filter !== "all") {
          bookingData = bookingData.filter((booking) => booking.status === filter);
        }

        setBookings(bookingData);
      } catch (error) {
        if (error.response?.status === 401) {
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, [filter, navigate, reloadToken]);

  const getStatusClass = (status) => {
    if (status === "confirmed") return "status-pill status-confirmed";
    if (status === "cancelled") return "status-pill status-cancelled";
    return "status-pill status-pending";
  };

  const formatDate = (dateValue) =>
    new Date(dateValue).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const formatTime = (dateValue) =>
    new Date(dateValue).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }

    try {
      await api.delete(`/bookings/${bookingId}`);
      alert("Booking cancelled successfully.");
      setReloadToken((value) => value + 1);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to cancel booking.");
    }
  };

  if (loading) {
    return (
      <main className="page-section">
        <div className="site-shell">
          <div className="summary-card">Loading your bookings...</div>
        </div>
      </main>
    );
  }

  return (
    <main className="page-section">
      <div className="site-shell">
        <section className="dashboard-card">
          <span className="eyebrow">My bookings</span>
          <h1 className="card-title">{brand.name} reservations</h1>
          <p>Track upcoming trips, check status, and manage your existing bookings.</p>

          <div className="form-actions" style={{ marginTop: "20px" }}>
            <button
              type="button"
              className={`site-btn ${filter === "all" ? "site-btn-primary" : "site-btn-secondary"}`}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              type="button"
              className={`site-btn ${filter === "confirmed" ? "site-btn-primary" : "site-btn-secondary"}`}
              onClick={() => setFilter("confirmed")}
            >
              Confirmed
            </button>
            <button
              type="button"
              className={`site-btn ${filter === "pending" ? "site-btn-primary" : "site-btn-secondary"}`}
              onClick={() => setFilter("pending")}
            >
              Pending
            </button>
            <button
              type="button"
              className={`site-btn ${filter === "cancelled" ? "site-btn-primary" : "site-btn-secondary"}`}
              onClick={() => setFilter("cancelled")}
            >
              Cancelled
            </button>
          </div>
        </section>

        {bookings.length === 0 ? (
          <div className="content-card empty-state" style={{ marginTop: "24px" }}>
            <h3>No bookings found</h3>
            <p>You do not have any matching bookings yet.</p>
            <button type="button" className="site-btn site-btn-primary" onClick={() => navigate("/book")}>
              Book a route
            </button>
          </div>
        ) : (
          <div className="dashboard-list" style={{ marginTop: "24px" }}>
            {bookings.map((booking) => (
              <article key={booking.id} className="dashboard-card">
                <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
                  <div>
                    <span className="card-kicker">Booking #{booking.id}</span>
                    <h3>{booking.ferry?.route || `${booking.from} -> ${booking.to}`}</h3>
                    <p>
                      {formatDate(booking.travel_date)} at{" "}
                      {booking.ferry?.departure_time ? formatTime(booking.ferry.departure_time) : "Scheduled"}
                    </p>
                  </div>
                  <span className={getStatusClass(booking.status)}>{booking.status}</span>
                </div>

                <div className="dashboard-meta">
                  <div>
                    <strong>Passengers</strong>
                    <p>{booking.passengers}</p>
                  </div>
                  <div>
                    <strong>Vehicle</strong>
                    <p>{booking.vehicle_type === "none" ? "None" : `${booking.vehicle_count} ${booking.vehicle_type}`}</p>
                  </div>
                  <div>
                    <strong>Total amount</strong>
                    <p>Rs {booking.total_amount}</p>
                  </div>
                </div>

                {booking.special_requests && (
                  <p style={{ marginTop: "16px" }}>
                    <strong>Special requests:</strong> {booking.special_requests}
                  </p>
                )}

                {booking.status === "confirmed" && (
                  <div className="form-actions">
                    <button
                      type="button"
                      className="site-btn site-btn-secondary"
                      onClick={() => handleCancelBooking(booking.id)}
                    >
                      Cancel booking
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default MyBookings;
