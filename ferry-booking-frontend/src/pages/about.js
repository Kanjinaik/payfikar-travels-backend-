import React from "react";
import { brand, payfikarImages, servicePillars } from "../content/payfikarContent";

const About = () => {
  return (
    <main>
      <section className="page-hero">
        <div className="site-shell">
          <div
            className="page-hero-card"
            style={{ backgroundImage: `url(${payfikarImages[0]})` }}
          >
            <div className="page-hero-content">
              <span className="eyebrow eyebrow-light">About Payfikar</span>
              <h1 className="display-title">A coastal travel brand built around premium crossings</h1>
              <p className="lead-text">
                {brand.name} combines schedule clarity, polished onboard storytelling, and a stronger
                digital booking experience for passengers and vehicle travelers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-shell split-grid">
          <div>
            <div className="section-intro">
              <span className="eyebrow">Our story</span>
              <h2>Payfikar Travels is positioned as a premium route and booking service</h2>
              <p>
                The brand now carries one clear language across route discovery, support, fleet
                presentation, and booking handoff.
              </p>
            </div>

            <div className="stats-grid">
              <article className="content-card">
                <span className="card-kicker">Brand</span>
                <h3>Unified naming</h3>
                <p>Headers, page copy, booking content, and footer now all use the Payfikar label.</p>
              </article>
              <article className="content-card">
                <span className="card-kicker">Visuals</span>
                <h3>Signature imagery</h3>
                <p>Large-format visuals create a stronger first impression across the homepage and fleet pages.</p>
              </article>
              <article className="content-card">
                <span className="card-kicker">Goal</span>
                <h3>Premium structure</h3>
                <p>Large hero areas, route cards, booking prompts, and premium travel messaging.</p>
              </article>
            </div>
          </div>

          <div
            className="image-frame"
            style={{ backgroundImage: `url(${payfikarImages[3]})` }}
          />
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="site-shell">
          <div className="section-intro">
            <span className="eyebrow">What changed</span>
            <h2>A stronger public-facing experience for live deployment</h2>
          </div>

          <div className="three-grid">
            {servicePillars.map((pillar) => (
              <article key={pillar.title} className="showcase-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
