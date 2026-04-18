"use client";
import { siteInfo } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: About */}
          <div className="footer-col footer-about">
            <h3>Consulate General of India</h3>
            <div style={{ marginTop: "16px" }}>
              <div className="footer-contact-item">
                <span className="icon">📍</span>
                <span>{siteInfo.address}</span>
              </div>
              <div className="footer-contact-item">
                <span className="icon">🕐</span>
                <span>{siteInfo.workingHours}</span>
              </div>
              <div className="footer-contact-item">
                <span className="icon">📞</span>
                <span>Tel: {siteInfo.phone}</span>
              </div>
              <div className="footer-contact-item">
                <span className="icon">📠</span>
                <span>Fax: {siteInfo.fax}</span>
              </div>
            </div>
            <div style={{ marginTop: "20px", display: "flex", gap: "12px" }}>
              <a
                href={siteInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  transition: "all 0.3s",
                }}
                aria-label="Facebook"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href={siteInfo.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  transition: "all 0.3s",
                }}
                aria-label="Twitter / X"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="/page/consul-general">Consul General</a></li>
              <li><a href="/page/former-consuls">Former Consuls General</a></li>
              <li><a href="/page/location">Location of Consulate</a></li>
              <li><a href="/page/jurisdiction">Jurisdiction</a></li>
              <li><a href="/page/library">Library</a></li>
              <li><a href="/gallery">Photo Gallery</a></li>
              <li><a href="/press-releases">Press Releases</a></li>
              <li><a href="/page/holiday-list">Holiday List</a></li>
            </ul>
          </div>

          {/* Column 3: India-Sri Lanka */}
          <div className="footer-col">
            <h3>India-Sri Lanka</h3>
            <ul className="footer-links">
              <li><a href="/page/bilateral">Bilateral Relations</a></li>
              <li><a href="/page/economic">Economic Relations</a></li>
              <li><a href="/page/cultural">Cultural Relations</a></li>
              <li><a href="/page/educational">Educational Relations</a></li>
              <li><a href="/page/documents">Bilateral Documents</a></li>
              <li><a href="/page/housing-project">Indian Housing Project</a></li>
              <li><a href="/page/projects">Projects</a></li>
            </ul>
          </div>

          {/* Column 4: Important Links */}
          <div className="footer-col">
            <h3>Important Links</h3>
            <ul className="footer-links">
              <li><a href="https://www.prabhass.gov.in/" target="_blank" rel="noopener noreferrer">PRABHASS Portal</a></li>
              <li><a href="https://portal1.madad.gov.in/AppConsular/welcomeLink" target="_blank" rel="noopener noreferrer">MADAD Portal</a></li>
              <li><a href="https://meadashboard.gov.in/" target="_blank" rel="noopener noreferrer">MEA Dashboard</a></li>
              <li><a href="https://pravasirishta.gov.in/home" target="_blank" rel="noopener noreferrer">Pravasi Rishta Portal</a></li>
              <li><a href="https://indbiz.gov.in/" target="_blank" rel="noopener noreferrer">India Business Portal</a></li>
              <li><a href="https://www.indiaperspectives.gov.in/en_US/" target="_blank" rel="noopener noreferrer">India Perspectives</a></li>
              <li><a href="https://www.ffo.gov.in/en" target="_blank" rel="noopener noreferrer">Film in India</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tricolor line */}
      <div className="tricolor-line" style={{ marginTop: "0" }}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>
            © {new Date().getFullYear()} Consulate General of India, Jaffna, Sri Lanka. All Rights Reserved.
            {" | "}
            <a href="/page/rti">Right To Information</a>
            {" | "}
            <a href="/contact">Contact Us</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
