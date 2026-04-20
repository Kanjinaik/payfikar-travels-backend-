import React from "react";
import { defaultRoutes, exploreCards, payfikarImages } from "../content/payfikarContent";

const Explore = () => {
  return (
    <main>
      <section className="page-hero">
        <div className="site-shell">
          <div
            className="page-hero-card"
            style={{ backgroundImage: `url(${payfikarImages[5]})` }}
          >
            <div className="page-hero-content">
              <span className="eyebrow eyebrow-light">Explore</span>
              <h1 className="display-title">A travel discovery page built for the Payfikar brand</h1>
              <p className="lead-text">
                Destination storytelling, route messaging, and image presentation now feel closer to a
                cleaner Payfikar Travels homepage.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-shell">
          <div className="section-intro">
            <span className="eyebrow">Journey inspiration</span>
            <h2>Travel cards ready for Payfikar storytelling</h2>
          </div>

          <div className="three-grid">
            {exploreCards.map((card) => (
              <article key={card.name} className="showcase-card">
                <div
                  className="gallery-tile"
                  style={{ backgroundImage: `url(${card.image})`, minHeight: "260px", marginBottom: "18px" }}
                />
                <h3>{card.name}</h3>
                <p>{card.description}</p>
                <ul className="tag-list">
                  {card.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="site-shell">
          <div className="section-intro">
            <span className="eyebrow">Route ideas</span>
            <h2>Popular travel combinations</h2>
          </div>

          <div className="route-grid">
            {defaultRoutes.map((route) => (
              <article key={`${route.from}-${route.to}`} className="route-card">
                <span className="card-kicker">{route.startingFare}</span>
                <h3>
                  {route.from} to {route.to}
                </h3>
                <p>{route.note}</p>
                <div className="inline-list">
                  <span className="inline-badge">{route.duration}</span>
                  <span className="inline-badge">Payfikar booking style</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Explore;
