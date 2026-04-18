"use client";
import { siteInfo } from "@/data/siteData";

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text">
            <div className="about-label">🇮🇳 About Us</div>
            <h2>Consulate General of India, Jaffna</h2>
            <p>
              The Consulate General of India in Jaffna, established in 1972, serves the Northern Province
              of Sri Lanka encompassing the districts of Jaffna, Killinochchi, Mullaitivu, Mannar, and
              Vavuniya. It provides a wide range of consular services including visa, passport, OCI card,
              and attestation services.
            </p>
            <p>
              The Consulate General plays a vital role in fostering bilateral relations between India and
              Sri Lanka, promoting cultural exchanges, educational opportunities, and trade cooperation.
              It also administers India&#39;s development assistance programs in the Northern Province.
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">5</div>
                <div className="stat-label">Districts Covered</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">60+</div>
                <div className="stat-label">Years of ITEC</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100+</div>
                <div className="stat-label">Events Annually</div>
              </div>
            </div>
            <a href="/page/jurisdiction" className="btn-primary" style={{ marginTop: 24 }}>
              Explore Our Jurisdiction
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          <div className="about-visual">
            <div className="about-card">
              {/* Real CGI Jaffna building/event image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/banner4.jpeg"
                alt="Consulate General of India, Jaffna"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "var(--radius-lg)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
