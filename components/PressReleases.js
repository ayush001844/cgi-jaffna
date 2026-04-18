"use client";
import { useState } from "react";
import { pressReleases } from "@/data/siteData";

function formatPressDate(dateStr) {
  const d = new Date(dateStr);
  return {
    day: d.getDate().toString().padStart(2, "0"),
    month: d.toLocaleDateString("en-IN", { month: "short" }),
    year: d.getFullYear(),
  };
}

export default function PressReleases() {
  const tabs = Object.keys(pressReleases);
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const items = pressReleases[activeTab] || [];

  return (
    <section className="press-section" id="press-releases">
      <div className="container">
        <h2 className="section-title">Latest Updates</h2>

        <div className="press-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`press-tab ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="press-list">
          {items.map((item, idx) => {
            const d = formatPressDate(item.date);
            return (
              <a key={idx} href={item.link} className="press-item">
                <div className="press-date">
                  <div className="press-date-day">{d.day}</div>
                  <div className="press-date-month">
                    {d.month} {d.year}
                  </div>
                </div>
                <div className="press-title">{item.title}</div>
              </a>
            );
          })}
        </div>

        <div className="press-viewall">
          <a href="/press-releases" className="btn-outline">
            View All Press Releases →
          </a>
        </div>
      </div>
    </section>
  );
}
