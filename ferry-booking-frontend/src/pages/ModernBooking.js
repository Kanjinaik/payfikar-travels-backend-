import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { brand, formatRouteLabel, payfikarImages, parseRoute } from "../content/payfikarContent";
import { createPaymentOrder, openRazorpay } from "../services/payment";

const trustPoints = [
  "Secure Razorpay checkout",
  "Passenger and vehicle support",
  "Instant booking confirmation after successful payment",
];

const ModernBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [ferry, setFerry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [bookingData, setBookingData] = useState({
    from: "Mumbai",
    to: "Mandwa",
    departureDate: "",
    passengers: 1,
    vehicle: "none",
    name: "",
    email: "",
    phone: "",
    specialRequests: "",
  });

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setBookingData((prev) => ({
      ...prev,
      departureDate: location?.state?.searchData?.departureDate || today,
      passengers: location?.state?.searchData?.passengers || prev.passengers,
      vehicle: location?.state?.searchData?.vehicle || prev.vehicle,
    }));

    const applyFerry = (selectedFerry) => {
      const route = parseRoute(selectedFerry.route);
      setFerry(selectedFerry);
      setBookingData((prev) => ({
        ...prev,
        from: route.from || prev.from,
        to: route.to || prev.to,
      }));
    };

    if (location?.state?.ferry) {
      applyFerry({
        vehiclePrice: 500,
        ...location.state.ferry,
        price: Number(location.state.ferry.price) || 390,
        route: formatRouteLabel(location.state.ferry.route),
      });
      setLoading(false);
      return;
    }

    const fetchFerry = async () => {
      try {
        if (id) {
          const response = await api.get(`/ferries/${id}`);
          applyFerry({
            ...response.data,
            price: Number(response.data.price) || 390,
            vehiclePrice: 500,
            route: formatRouteLabel(response.data.route),
          });
          return;
        }

        const response = await api.get("/ferries");
        if (Array.isArray(response.data) && response.data.length > 0) {
          const firstFerry = response.data[0];
          applyFerry({
            ...firstFerry,
            price: Number(firstFerry.price) || 390,
            vehiclePrice: 500,
            route: formatRouteLabel(firstFerry.route),
          });
          return;
        }

        setError("No live ferries are available right now.");
      } catch (fetchError) {
        console.error("Failed to fetch ferry:", fetchError);
        setError("Unable to load live route details right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchFerry();
  }, [id, location]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setBookingData((prev) => ({ ...prev, [name]: value }));
  };

  const calculateVehicleCharge = () => {
    if (!ferry || bookingData.vehicle === "none") {
      return 0;
    }

    return Number(ferry.vehiclePrice || 0);
  };

  const calculatePassengerCharge = () => {
    if (!ferry) {
      return 0;
    }

    return Number(ferry.price || 0) * Number(bookingData.passengers || 0);
  };

  const calculateTotal = () => calculatePassengerCharge() + calculateVehicleCharge();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setStatusMessage("");

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first to continue with payment.");
      navigate("/login");
      return;
    }

    if (!ferry?.id) {
      setError("A live ferry schedule is required before payment can start.");
      return;
    }

    setIsSubmitting(true);

    const passengers = Number(bookingData.passengers);
    const payload = {
      ferry_id: ferry.id,
      travel_date: bookingData.departureDate,
      passengers,
      adults: passengers,
      children: 0,
      vehicle_type: bookingData.vehicle,
      vehicle_count: bookingData.vehicle === "none" ? 0 : 1,
      special_requests: bookingData.specialRequests,
      amount: calculateTotal(),
      name: bookingData.name,
      email: bookingData.email,
      phone: bookingData.phone,
      from: bookingData.from,
      to: bookingData.to,
    };

    try {
      const paymentData = await createPaymentOrder(payload);
      setStatusMessage("Secure checkout is opening. Complete payment to confirm your booking.");
      await openRazorpay(paymentData, payload, navigate);
    } catch (submitError) {
      console.error("Payment initialization failed:", submitError);
      setError(
        submitError?.response?.data?.error ||
          submitError?.response?.data?.message ||
          submitError.message ||
          "Unable to start payment right now."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="page-section">
        <div className="site-shell">
          <div className="summary-card">Loading booking details...</div>
        </div>
      </main>
    );
  }

  return (
    <main className="page-section">
      <div className="site-shell booking-panel-grid">
        <section className="booking-form-shell">
          <div className="booking-banner" style={{ backgroundImage: `url(${payfikarImages[4]})` }}>
            <div className="booking-banner-content">
              <span className="eyebrow eyebrow-light">Secure Booking</span>
              <h1 className="display-title">Complete your Payfikar journey</h1>
              <p className="lead-text">
                Review the sailing, enter passenger details, and continue with Razorpay to confirm the trip.
              </p>
            </div>
          </div>

          <section className="content-card">
            <span className="eyebrow">Passenger details</span>
            <h2 className="card-title">Book and pay online</h2>
            <p>
              This booking screen now routes through secure Razorpay checkout before creating the confirmed booking.
            </p>

            {error && <div className="error-text">{error}</div>}
            {statusMessage && <div className="helper-text booking-status">{statusMessage}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-grid" style={{ marginTop: "24px" }}>
                <div className="form-field">
                  <label htmlFor="name">Full name</label>
                  <input id="name" name="name" value={bookingData.name} onChange={handleInputChange} required />
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={bookingData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    value={bookingData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="departureDate">Departure date</label>
                  <input
                    id="departureDate"
                    type="date"
                    name="departureDate"
                    min={new Date().toISOString().split("T")[0]}
                    value={bookingData.departureDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="passengers">Passengers</label>
                  <select
                    id="passengers"
                    name="passengers"
                    value={bookingData.passengers}
                    onChange={handleInputChange}
                  >
                    {[...Array(8)].map((_, index) => (
                      <option key={index + 1} value={index + 1}>
                        {index + 1}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="vehicle">Vehicle</label>
                  <select id="vehicle" name="vehicle" value={bookingData.vehicle} onChange={handleInputChange}>
                    <option value="none">No vehicle</option>
                    <option value="bike">Bike</option>
                    <option value="car">Car</option>
                    <option value="truck">Small truck</option>
                  </select>
                </div>
                <div className="form-field" style={{ gridColumn: "1 / -1" }}>
                  <label htmlFor="specialRequests">Special requests</label>
                  <textarea
                    id="specialRequests"
                    name="specialRequests"
                    value={bookingData.specialRequests}
                    onChange={handleInputChange}
                    placeholder="Share seating, assistance, or boarding notes"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="site-btn site-btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? "Opening payment..." : `Pay Rs ${calculateTotal()} now`}
                </button>
                <span className="form-note">
                  A confirmed booking is created only after successful Razorpay payment verification.
                </span>
              </div>
            </form>
          </section>
        </section>

        <aside className="booking-summary-stack">
          <section className="summary-card">
            <span className="card-kicker">{brand.name}</span>
            <h3>{ferry?.name || "Selected route"}</h3>
            <p>{formatRouteLabel(ferry?.route || `${bookingData.from} -> ${bookingData.to}`)}</p>
            <div className="route-hero-chip">
              <span>{bookingData.departureDate || "Select date"}</span>
              <span>{bookingData.passengers} Pax</span>
              <span>{bookingData.vehicle === "none" ? "Passenger only" : bookingData.vehicle}</span>
            </div>
            <div className="fare-breakdown">
              <div>
                <span>Passenger fare</span>
                <strong>Rs {calculatePassengerCharge()}</strong>
              </div>
              <div>
                <span>Vehicle add-on</span>
                <strong>Rs {calculateVehicleCharge()}</strong>
              </div>
              <div>
                <span>Total payable</span>
                <strong>Rs {calculateTotal()}</strong>
              </div>
            </div>
          </section>

          <section className="summary-card">
            <span className="card-kicker">Included</span>
            <h3>Booking confidence</h3>
            <ul className="summary-list">
              {trustPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>

          <section className="security-card" style={{ backgroundImage: `url(${payfikarImages[6]})` }}>
            <div className="security-card-content">
              <span className="eyebrow eyebrow-light">Ready for departure</span>
              <h3>Modern ferry UI with secure checkout</h3>
              <p>
                Schedule review, passenger details, and payment now follow a cleaner launch-ready flow.
              </p>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
};

export default ModernBooking;
