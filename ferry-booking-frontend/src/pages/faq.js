import React, { useState } from "react";
import { brand, faqItems, payfikarImages } from "../content/payfikarContent";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <main>
      <section className="page-hero">
        <div className="site-shell">
          <div
            className="page-hero-card"
            style={{ backgroundImage: `url(${payfikarImages[2]})` }}
          >
            <div className="page-hero-content">
              <span className="eyebrow eyebrow-light">Support</span>
              <h1 className="display-title">Payfikar travel help and booking guidance</h1>
              <p className="lead-text">
                Route help, account guidance, and booking support collected in one clean support page.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="site-shell booking-layout">
          <div>
            <div className="section-intro">
              <span className="eyebrow">Frequently asked questions</span>
              <h2>Answers for booking, routes, and account access</h2>
            </div>

            <div className="dashboard-list">
              {faqItems.map((faq, index) => (
                <article key={faq.question} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  >
                    <span>{faq.question}</span>
                    <span>{openIndex === index ? "Close" : "Open"}</span>
                  </button>
                  {openIndex === index && <div className="faq-answer">{faq.answer}</div>}
                </article>
              ))}
            </div>
          </div>

          <aside className="summary-card">
            <span className="card-kicker">Contact</span>
            <h3>{brand.name}</h3>
            <p>If you need manual help with a route or booking issue, use the support details below.</p>
            <ul className="tag-list">
              <li>{brand.phone}</li>
              <li>{brand.email}</li>
              <li>Mumbai and Mandwa route desk</li>
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default FAQ;
