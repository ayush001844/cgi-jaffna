"use client";
import { announcements, pressReleases, events } from "@/data/siteData";

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function AnnouncementCards() {
  const pr = pressReleases["Press Release"] || [];
  const visaLinks = [
    { title: "Online Visa Application", link: "/page/visa-application" },
    { title: "Visa Categories & Requirements", link: "/page/visa-categories" },
    { title: "E-Visa Application Portal", link: "https://indianvisaonline.gov.in/evisa/tvoa.html" },
    { title: "Emergency Visa Services", link: "/page/emergency-visa" },
    { title: "Visa Fee Schedule (Updated April 2025)", link: "/page/visa-fees" },
    { title: "e-FRRO – Visa Help in India", link: "https://indianfrro.gov.in/eservices/home.jsp" },
  ];

  return (
    <section className="announcement-cards">
      <div className="container">
        <div className="cards-grid">
          {/* Announcements */}
          <div className="info-card card-navy">
            <div className="info-card-header">
              <span>Announcements</span>
            </div>
            <div className="info-card-body">
              {announcements.map((item, idx) => (
                <div key={idx} className="card-item">
                  <a href={item.link}>{item.title}</a>
                  <div className="card-date">{formatDate(item.date)}</div>
                </div>
              ))}
            </div>
            <div className="info-card-footer">
              <a href="/announcements">View All →</a>
            </div>
          </div>

          {/* Press Releases */}
          <div className="info-card card-saffron">
            <div className="info-card-header">
              <span>Press Releases</span>
            </div>
            <div className="info-card-body">
              {pr.slice(0, 5).map((item, idx) => (
                <div key={idx} className="card-item">
                  <a href={item.link}>{item.title}</a>
                  <div className="card-date">{formatDate(item.date)}</div>
                </div>
              ))}
            </div>
            <div className="info-card-footer">
              <a href="/press-releases">View All →</a>
            </div>
          </div>

          {/* Events */}
          <div className="info-card card-green">
            <div className="info-card-header">
              <span>Events</span>
            </div>
            <div className="info-card-body">
              {events.map((item, idx) => (
                <div key={idx} className="card-item">
                  <a href={item.link}>{item.title}</a>
                  <div className="card-date">{formatDate(item.date)}</div>
                </div>
              ))}
            </div>
            <div className="info-card-footer">
              <a href="/events">View All →</a>
            </div>
          </div>

          {/* Visa Services */}
          <div className="info-card card-teal">
            <div className="info-card-header">
              <span>Visa Services</span>
            </div>
            <div className="info-card-body">
              {visaLinks.map((item, idx) => (
                <div key={idx} className="card-item">
                  <a href={item.link}>{item.title}</a>
                </div>
              ))}
            </div>
            <div className="info-card-footer">
              <a href="/page/visa-application">Apply Now →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
