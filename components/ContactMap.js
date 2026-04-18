"use client";
import { siteInfo } from "@/data/siteData";

export default function ContactMap() {
  return (
    <section className="contact-map-section" id="contact-map">
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
          alignItems: "start",
        }}>
          {/* Contact Info */}
          <div style={{ padding: "30px", background: "var(--white)", borderRadius: "var(--radius-md)", boxShadow: "var(--shadow-md)" }}>
            <div style={{
              background: "var(--primary)",
              color: "var(--white)",
              padding: "14px",
              textAlign: "center",
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              fontSize: "1.1rem",
              borderRadius: "var(--radius-sm)",
              marginBottom: "20px",
              letterSpacing: "1px",
            }}>
              CONTACT US
            </div>
            <h3 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "var(--primary)",
              marginBottom: "16px",
            }}>
              {siteInfo.fullName}
            </h3>
            <p style={{ color: "var(--text-muted)", marginBottom: "12px", lineHeight: 1.7 }}>
              {siteInfo.address}
            </p>
            <p style={{ color: "var(--text-muted)", marginBottom: "12px" }}>
              <strong>Working hours:</strong> {siteInfo.workingHours}
            </p>
            <p style={{ color: "var(--text-muted)", marginBottom: "12px" }}>
              <strong>Telephone:</strong> {siteInfo.phone}
            </p>
            <p style={{ color: "var(--text-muted)", marginBottom: "16px" }}>
              <strong>Fax:</strong> {siteInfo.fax}
            </p>
            <a
              href="https://maps.google.com/?q=Consulate+General+of+India+Jaffna"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Open in Maps ↗
            </a>
          </div>

          {/* Google Map Embed */}
          <div style={{
            borderRadius: "var(--radius-md)",
            overflow: "hidden",
            boxShadow: "var(--shadow-md)",
            height: "100%",
            minHeight: "400px",
          }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.9!2d80.0095!3d9.6738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afe53fd6e1b5f03%3A0x7a6f8ae1f7e3c8c6!2sConsulate%20General%20of%20India!5e0!3m2!1sen!2slk!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Consulate General of India, Jaffna Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
