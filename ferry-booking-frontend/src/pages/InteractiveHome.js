import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import {
  brand,
  defaultRoutes,
  formatRouteLabel,
  homeHighlights,
  payfikarImages,
  parseRoute,
  servicePillars,
} from "../content/payfikarContent";

const heroSlides = [
  {
    image: payfikarImages[0],
    eyebrow: "Premium Coastal Crossings",
    title: "Book sea journeys with the polish of a live ferry operator",
    subtitle:
      "Payfikar Travels combines route discovery, secure checkout, and premium presentation in one modern booking experience.",
  },
  {
    image: payfikarImages[1],
    eyebrow: "Passenger + Vehicle Ready",
    title: "Ro-Ro inspired booking for passengers, bikes, and cars",
    subtitle:
      "Choose your sailing, lock your travel date, and move into a cleaner booking flow built for real departures.",
  },
  {
    image: payfikarImages[2],
    eyebrow: "Slides + Schedule",
    title: "Hero slides, stronger route cards, and a clearer travel journey",
    subtitle:
      "The new homepage uses large visuals, direct calls to action, and a travel-first layout for Payfikar Travels.",
  },
];

const featureLinks = [
  {
    title: "Live Schedule",
    description: "Check upcoming route options and move straight into booking.",
    to: "/book",
  },
  {
    title: "Travel Guide",
    description: "Review route support, FAQs, and boarding guidance before departure.",
    to: "/faq",
  },
  {
    title: "Booking History",
    description: "Signed-in passengers can review active and past reservations instantly.",
    to: "/my-bookings",
  },
];

const operationCards = [
  {
    title: "Fast route search",
    description: "A stronger search module with departure, destination, passenger, date, and vehicle controls.",
  },
  {
    title: "Premium boarding feel",
    description: "Large-format visuals and cleaner information hierarchy create a calmer booking experience.",
  },
  {
    title: "Secure payment handoff",
    description: "Razorpay checkout is wired into the booking flow so payment and booking confirmation stay connected.",
  },
];

const InteractiveHome = () => {
  const navigate = useNavigate();
  const [tripType, setTripType] = useState("one-way");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [ferries, setFerries] = useState([]);
  const [searchError, setSearchError] = useState("");
  const [searchData, setSearchData] = useState({
    from: "Mumbai",
    to: "Mandwa",
    departureDate: "",
    returnDate: "",
    passengers: 1,
    vehicle: "none",
  });

  useEffect(() => {
    const slider = window.setInterval(() => {
      setCurrentSlide((value) => (value + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(slider);
  }, []);

  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    setSearchData((prev) => ({
      ...prev,
      departureDate: today.toISOString().split("T")[0],
      returnDate: tomorrow.toISOString().split("T")[0],
    }));

    const fetchFerries = async () => {
      try {
        const response = await api.get("/ferries");
        if (Array.isArray(response.data) && response.data.length > 0) {
          setFerries(response.data);
        }
      } catch (error) {
        console.error("Error fetching ferries:", error);
      }
    };

    fetchFerries();
  }, []);

  const routePairs = useMemo(() => {
    if (ferries.length > 0) {
      return ferries.map((ferry) => parseRoute(ferry.route));
    }

    return defaultRoutes.map((route) => ({ from: route.from, to: route.to }));
  }, [ferries]);

  const fromOptions = useMemo(
    () => [...new Set(routePairs.map((pair) => pair.from).filter(Boolean))],
    [routePairs]
  );

  const toOptions = useMemo(
    () => [
      ...new Set(
        routePairs
          .filter((pair) => pair.from === searchData.from)
          .map((pair) => pair.to)
          .filter(Boolean)
      ),
    ],
    [routePairs, searchData.from]
  );

  useEffect(() => {
    if (fromOptions.length > 0 && !fromOptions.includes(searchData.from)) {
      setSearchData((prev) => ({ ...prev, from: fromOptions[0] }));
      return;
    }

    if (toOptions.length > 0 && !toOptions.includes(searchData.to)) {
      setSearchData((prev) => ({ ...prev, to: toOptions[0] }));
    }
  }, [fromOptions, searchData.from, searchData.to, toOptions]);

  const handleSearch = (event) => {
    event.preventDefault();
    setSearchError("");

    const routeKey = `${searchData.from} -> ${searchData.to}`;
    const matchingFerry = ferries.find(
      (ferry) => formatRouteLabel(ferry.route) === formatRouteLabel(routeKey)
    );

    if (!matchingFerry) {
      setSearchError("Selected schedule is unavailable right now. Please choose another route or try again.");
      return;
    }

    navigate(`/book/${matchingFerry.id}`, {
      state: {
        ferry: matchingFerry,
        searchData,
      },
    });
  };

  const routeHighlights =
    ferries.length > 0
      ? ferries.slice(0, 3).map((ferry) => ({
          from: parseRoute(ferry.route).from,
          to: parseRoute(ferry.route).to,
          duration: ferry.departure_time || "Scheduled departure",
          startingFare: `From Rs ${Number(ferry.price || 0)}`,
          note: "Passenger and vehicle booking support",
        }))
      : defaultRoutes;

  return (
    <main className="page-section" style={{ paddingTop: 0 }}>
      <div className="site-shell">
        <section className="hero-slider-shell">
          <div className="hero-slider-stage">
            {heroSlides.map((slide, index) => (
              <article
                key={slide.title}
                className={`hero-slide ${index === currentSlide ? "active" : ""}`}
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="hero-slide-content">
                  <span className="eyebrow eyebrow-light">{slide.eyebrow}</span>
                  <h1 className="display-title">{index === 0 ? brand.heroTitle : slide.title}</h1>
                  <p className="lead-text">
                    {index === 0 ? brand.heroSubtitle : slide.subtitle}
                  </p>

                  <div className="hero-actions">
                    <Link to="/book" className="site-btn site-btn-primary">
                      {brand.ctaPrimary}
                    </Link>
                    <Link to="/fleet" className="site-btn site-btn-secondary">
                      {brand.ctaSecondary}
                    </Link>
                  </div>

                  <div className="hero-service-tags">
                    <span>Ro-Ro Inspired</span>
                    <span>Passenger + Vehicle</span>
                    <span>Secure Checkout</span>
                    <span>Modern Schedule Search</span>
                  </div>
                </div>
              </article>
            ))}

            <div className="hero-slide-controls">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  className={index === currentSlide ? "active" : ""}
                  aria-label={`Show slide ${index + 1}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>

          <div className="hero-metrics hero-metrics-floating">
            <div className="metric-card">
              <strong>Schedule</strong>
              <span>Route-first search designed for the Payfikar Travels booking flow.</span>
            </div>
            <div className="metric-card">
              <strong>Fleet</strong>
              <span>Large-format imagery and vessel storytelling across the public pages.</span>
            </div>
            <div className="metric-card">
              <strong>Checkout</strong>
              <span>Live booking flow with Razorpay handoff and confirmation support.</span>
            </div>
          </div>
        </section>

        <section className="feature-band">
          {featureLinks.map((item) => (
            <Link key={item.title} to={item.to} className="feature-card">
              <span className="card-kicker">{item.title}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Link>
          ))}
        </section>

        <section className="booking-card booking-card-home">
          <span className="eyebrow">Plan your journey</span>
          <h2 className="card-title">Search routes and continue to secure booking</h2>
          <p>Choose departure, destination, date, passengers, and vehicle type from one clean booking surface.</p>

          <div className="trip-toggle">
            <button
              type="button"
              className={tripType === "one-way" ? "active" : ""}
              onClick={() => setTripType("one-way")}
            >
              One Way
            </button>
            <button
              type="button"
              className={tripType === "round-trip" ? "active" : ""}
              onClick={() => setTripType("round-trip")}
            >
              Round Trip
            </button>
          </div>

          <form onSubmit={handleSearch}>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="from">Departure</label>
                <select
                  id="from"
                  value={searchData.from}
                  onChange={(event) =>
                    setSearchData((prev) => ({ ...prev, from: event.target.value }))
                  }
                >
                  {fromOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="to">Destination</label>
                <select
                  id="to"
                  value={searchData.to}
                  onChange={(event) =>
                    setSearchData((prev) => ({ ...prev, to: event.target.value }))
                  }
                >
                  {toOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="departureDate">Departure date</label>
                <input
                  id="departureDate"
                  type="date"
                  value={searchData.departureDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(event) =>
                    setSearchData((prev) => ({ ...prev, departureDate: event.target.value }))
                  }
                />
              </div>

              {tripType === "round-trip" && (
                <div className="form-field">
                  <label htmlFor="returnDate">Return date</label>
                  <input
                    id="returnDate"
                    type="date"
                    value={searchData.returnDate}
                    min={searchData.departureDate}
                    onChange={(event) =>
                      setSearchData((prev) => ({ ...prev, returnDate: event.target.value }))
                    }
                  />
                </div>
              )}

              <div className="form-field">
                <label htmlFor="passengers">Passengers</label>
                <select
                  id="passengers"
                  value={searchData.passengers}
                  onChange={(event) =>
                    setSearchData((prev) => ({
                      ...prev,
                      passengers: Number(event.target.value),
                    }))
                  }
                >
                  {[...Array(10)].map((_, index) => (
                    <option key={index + 1} value={index + 1}>
                      {index + 1} {index === 0 ? "Passenger" : "Passengers"}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="vehicle">Vehicle</label>
                <select
                  id="vehicle"
                  value={searchData.vehicle}
                  onChange={(event) =>
                    setSearchData((prev) => ({ ...prev, vehicle: event.target.value }))
                  }
                >
                  <option value="none">No vehicle</option>
                  <option value="bike">Bike</option>
                  <option value="car">Car</option>
                  <option value="truck">Small truck</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="site-btn site-btn-primary">
                Check availability
              </button>
              <span className="form-note">
                Select a live sailing and continue to the booking page for payment.
              </span>
            </div>

            {searchError && <div className="error-text">{searchError}</div>}
          </form>
        </section>
      </div>

      <section className="page-section" style={{ paddingTop: "36px" }}>
        <div className="site-shell">
          <div className="section-intro">
            <span className="eyebrow">Why Payfikar</span>
            <h2>Designed for a cleaner Payfikar Travels booking experience</h2>
            <p>
              Large hero slides, schedule-first discovery, and a cleaner booking handoff create a more
              credible live-ready experience for Payfikar Travels.
            </p>
          </div>

          <div className="soft-grid">
            {homeHighlights.map((item) => (
              <article key={item.title} className="content-card">
                <span className="card-kicker">Highlight</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="site-shell">
          <div className="section-intro">
            <span className="eyebrow">Popular routes</span>
            <h2>Live-inspired route cards with schedule context</h2>
          </div>

          <div className="route-grid">
            {routeHighlights.map((route) => (
              <article key={`${route.from}-${route.to}`} className="route-card">
                <span className="card-kicker">{route.duration}</span>
                <h3>
                  {route.from} to {route.to}
                </h3>
                <p>{route.note}</p>
                <div className="inline-list">
                  <span className="inline-badge">{route.startingFare}</span>
                  <span className="inline-badge">Vehicle ready</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-shell split-grid">
          <div>
            <div className="section-intro">
              <span className="eyebrow">Operations</span>
              <h2>Everything a live booking website needs in one cleaner front end</h2>
              <p>
                The new layout keeps focus on schedule search, fleet confidence, payment clarity, and
                post-booking support.
              </p>
            </div>

            <div className="ops-grid">
              {[...servicePillars, ...operationCards].map((pillar) => (
                <article key={pillar.title} className="ops-card">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="image-frame" style={{ backgroundImage: `url(${payfikarImages[3]})` }} />
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="site-shell">
          <div className="gallery-grid">
            <div
              className="gallery-tile gallery-tile-large"
              style={{ backgroundImage: `url(${payfikarImages[2]})` }}
            >
              <span>Payfikar homepage slides</span>
            </div>
            <div
              className="gallery-tile gallery-tile-medium"
              style={{ backgroundImage: `url(${payfikarImages[4]})` }}
            >
              <span>Schedule and travel support</span>
            </div>
            <div
              className="gallery-tile gallery-tile-small"
              style={{ backgroundImage: `url(${payfikarImages[5]})` }}
            >
              <span>Route-first discovery</span>
            </div>
            <div
              className="gallery-tile gallery-tile-small"
              style={{ backgroundImage: `url(${payfikarImages[6]})` }}
            >
              <span>Clean booking handoff</span>
            </div>
            <div
              className="gallery-tile gallery-tile-small"
              style={{ backgroundImage: `url(${payfikarImages[1]})` }}
            >
              <span>Stronger launch polish</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default InteractiveHome;
