"use client";
import { consulGeneral, announcements } from "@/data/siteData";

export default function ConsulMessage() {
  return (
    <section className="consul-section" id="consul-message">
      <div className="container">
        <div className="consul-grid">
          {/* LEFT: Press Releases area (handled by PressReleases) */}
          <div className="consul-content">
            <div className="about-label">💬 Message</div>
            <h2>From the Consul General</h2>
            <p className="consul-subtitle">{consulGeneral.name} — {consulGeneral.title}</p>
            <p className="consul-message">{consulGeneral.message}</p>
            <div className="consul-links">
              <a href="https://www.cgijaffna.gov.in/page/display/20" className="btn-primary" target="_blank" rel="noopener noreferrer">
                View Profile
              </a>
              <a href="https://www.cgijaffna.gov.in/page/display/145" className="btn-outline" target="_blank" rel="noopener noreferrer">
                Speeches &amp; Statements
              </a>
            </div>
          </div>

          {/* RIGHT: Sidebar — Consul General card (exact match to reference) */}
          <div className="consul-sidebar">
            {/* Photo */}
            <div className="consul-sidebar-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/consul-general.png"
                alt={`${consulGeneral.name} - ${consulGeneral.title}`}
              />
            </div>
            {/* Name centered below photo */}
            <h4 className="consul-sidebar-name">{consulGeneral.name}</h4>
            {/* Profile & Speeches links */}
            <div className="consul-sidebar-links">
              <a href="https://www.cgijaffna.gov.in/page/display/20" target="_blank" rel="noopener noreferrer">Profile</a>
              <a href="https://www.cgijaffna.gov.in/page/display/145" target="_blank" rel="noopener noreferrer">Speeches</a>
            </div>
            {/* Phone number */}
            <div className="consul-sidebar-phone">
              <a href="tel:0094773238986">{consulGeneral.phone}</a>
            </div>
            {/* Emergency consular services */}
            <div className="consul-sidebar-emergency">
              <h4>EMERGENCY CONSULAR SERVICES NUMBER</h4>
              <p>{consulGeneral.phone}</p>
            </div>
            {/* Important Announcements */}
            <div className="consul-sidebar-announcements">
              <h4>IMPORTANT ANNOUNCEMENTS</h4>
              <ul>
                {announcements.slice(0, 5).map((item, idx) => (
                  <li key={idx}>
                    <a href={item.link || "#"}>{item.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
