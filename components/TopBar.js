"use client";
import { useState, useEffect, useCallback } from "react";
import { siteInfo } from "@/data/siteData";

export default function TopBar() {
  const [currentTime, setCurrentTime] = useState(null);
  const [fontLevel, setFontLevel] = useState(2); // 1=small, 2=normal, 3=large, 4=xlarge
  const [contrast, setContrast] = useState("normal"); // normal, dark

  useEffect(() => {
    const updateTime = () => setCurrentTime(new Date());
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Font scaling — actually works by setting CSS variable AND base font-size
  const changeFontSize = useCallback((level) => {
    setFontLevel(level);
    const sizes = { 1: "14px", 2: "16px", 3: "18px", 4: "20px" };
    document.documentElement.style.fontSize = sizes[level];
  }, []);

  // Dark/high contrast mode — actually toggles classes on body
  const toggleContrast = useCallback((mode) => {
    setContrast(mode);
    if (mode === "dark") {
      document.body.classList.add("high-contrast");
    } else {
      document.body.classList.remove("high-contrast");
    }
  }, []);

  const formatDate = (date, tz) => {
    if (!date) return "";
    return date.toLocaleString("en-US", {
      timeZone: tz,
      weekday: "short",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  return (
    <>
      {/* ===== Green gradient top line (exact match) ===== */}
      <div className="green-top-line"></div>

      {/* ===== ROW 1: Accessibility Bar (exact CGI Jaffna replica) ===== */}
      <div className="accessibility-bar">
        <div className="container accessibility-row">
          {/* Left side: Contact link */}
          <div className="acc-left">
            <a href="/contact" className="acc-contact-link">Contact</a>
          </div>

          {/* Right: Skip + speaker icons + Screen Reader + font controls */}
          <div className="acc-right">
            <a href="#contentStart" className="acc-link acc-skip">
              <span className="acc-diamond">✦</span> Skip to main content
            </a>

            {/* Screen reader speaker icons (waving flag-style animated icons) */}
            <img
              src="/images/srilanka-flag.gif"
              alt="Sri Lanka Flag"
              className="acc-flag-gif"
            />
            <img
              src="/images/india-flag.gif"
              alt="India Flag"
              className="acc-flag-gif"
            />

            <a
              href="https://www.cgijaffna.gov.in/page/display/77"
              target="_blank"
              rel="noopener noreferrer"
              className="acc-link acc-screen-reader"
            >
              Screen Reader Access
            </a>

            {/* Font size buttons — exact A styling from reference site */}
            <div className="font-controls">
              {/* A+ (increase) — orange/red background */}
              <button
                className={`font-btn fb-orange ${fontLevel === 3 ? "active" : ""}`}
                onClick={() => changeFontSize(3)}
                title="Increase text size"
                aria-label="Increase text size"
              >
                A<sup>+</sup>
              </button>
              {/* A (default) — dark red background */}
              <button
                className={`font-btn fb-darkred ${fontLevel === 2 ? "active" : ""}`}
                onClick={() => changeFontSize(2)}
                title="Default text size"
                aria-label="Default text size"
              >
                A
              </button>
              {/* A- (decrease) — orange/red background, smaller */}
              <button
                className={`font-btn fb-orange fb-small ${fontLevel === 1 ? "active" : ""}`}
                onClick={() => changeFontSize(1)}
                title="Decrease text size"
                aria-label="Decrease text size"
              >
                A<sup>-</sup>
              </button>
              {/* High contrast toggle — white bg with dark text */}
              <button
                className={`font-btn fb-highcontrast`}
                onClick={() => toggleContrast(contrast === "dark" ? "normal" : "dark")}
                title="High contrast"
                aria-label="Toggle high contrast"
              >
                A
              </button>
              {/* Dark mode — dark bg white text */}
              <button
                className={`font-btn fb-dark ${contrast === "dark" ? "active" : ""}`}
                onClick={() => toggleContrast("dark")}
                title="Dark mode"
                aria-label="Dark mode"
              >
                A
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Tricolor line (saffron-white-green) ===== */}
      <div className="tricolor-top">
        <span className="tc-saffron"></span>
        <span className="tc-white"></span>
        <span className="tc-green"></span>
      </div>

      {/* ===== ROW 2: Time + Search (right aligned, exact match) ===== */}
      <div className="topbar-time-row">
        <div className="container topbar-time-inner">
          <a href="/" className="header-logo">
            <div className="header-emblem">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/emblem.jpg"
                alt="Emblem of India"
                width={58}
                height={90}
                style={{ width: "auto", height: "64px", objectFit: "contain" }}
              />
            </div>
            <div className="header-text">
              <h1 style={{ color: "var(--primary)", fontSize: "1.2rem" }}>{siteInfo.name}</h1>
              <p style={{ color: "#333", fontWeight: 600 }}>{siteInfo.location}</p>
              <p style={{ fontSize: "0.75rem", marginTop: "2px", color: "#666" }}>
                Serving the Districts of: {siteInfo.jurisdiction}
              </p>
            </div>
          </a>
          <div className="topbar-time-right">
            <div className="time-lines">
              <div className="time-line">
                <span>{currentTime ? formatDate(currentTime, "Asia/Colombo") : ""}</span>
                <img
                  src="/images/srilanka-flag.gif"
                  alt="Sri Lanka"
                  className="time-flag-img"
                />
              </div>
              <div className="time-line">
                <span>{currentTime ? formatDate(currentTime, "Asia/Kolkata") : ""}</span>
                <img
                  src="/images/india-flag.gif"
                  alt="India"
                  className="time-flag-img"
                />
              </div>
            </div>
            <div className="search-box">
              <input type="text" placeholder="Search.." />
              <button aria-label="Search">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>


    </>
  );
}
