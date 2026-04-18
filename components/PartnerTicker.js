"use client";
import { partnerLinks } from "@/data/siteData";

export default function PartnerTicker() {
  // Double the items for seamless loop
  const doubledLinks = [...partnerLinks, ...partnerLinks];

  return (
    <section className="ticker-section">
      <div className="container" style={{ marginBottom: "16px" }}>
        <h2 className="section-title center">Important Links</h2>
      </div>
      <div className="ticker-wrapper">
        {doubledLinks.map((link, idx) => (
          <a
            key={idx}
            href={link.href}
            className="ticker-item"
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {link.name}
          </a>
        ))}
      </div>
    </section>
  );
}
