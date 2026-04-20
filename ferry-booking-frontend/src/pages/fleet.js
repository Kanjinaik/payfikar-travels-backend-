import React from "react";
import { fleetCards, payfikarImages } from "../content/payfikarContent";

const Fleet = () => {
  return (
    <main>
      <section className="page-hero">
        <div className="site-shell">
          <div
            className="page-hero-card"
            style={{ backgroundImage: `url(${payfikarImages[1]})` }}
          >
            <div className="page-hero-content">
              <span className="eyebrow eyebrow-light">Our Fleet</span>
              <h1 className="display-title">Payfikar vessels presented with a cleaner travel style</h1>
              <p className="lead-text">
                This fleet page mirrors a polished travel presentation while
                staying fully branded for Payfikar Travels.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-shell">
          <div className="section-intro">
            <span className="eyebrow">Vessels</span>
            <h2>Showcasing the Payfikar fleet in a cleaner card-based layout</h2>
          </div>

          <div className="three-grid">
            {fleetCards.map((vessel) => (
              <article key={vessel.id} className="showcase-card">
                <div
                  className="gallery-tile"
                  style={{ backgroundImage: `url(${vessel.image})`, minHeight: "260px", marginBottom: "18px" }}
                />
                <span className="card-kicker">{vessel.capacity}</span>
                <h3>{vessel.name}</h3>
                <p>{vessel.description}</p>
                <p>
                  <strong>{vessel.speed}</strong>
                </p>
                <ul className="tag-list">
                  {vessel.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Fleet;
