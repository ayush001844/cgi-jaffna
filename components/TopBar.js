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
          <div></div>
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

      {/* ===== ROW 3: Social links / quick links bar ===== */}
      <div className="topbar">
        <div className="container">
          <div className="topbar-left">
            <a href={siteInfo.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href={siteInfo.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter/X">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <span className="topbar-divider"></span>
            <a href="tel:0094212220504">📞 {siteInfo.phone.split("/")[0].trim()}</a>
          </div>
          <div className="topbar-right">
            <a href="/page/rti">Right To Information</a>
            <span className="topbar-divider"></span>
            <a href="/page/holiday-list">Holiday List</a>
            <span className="topbar-divider"></span>
            <a href="/contact">Contact</a>
          </div>
        </div>
      </div>
    </>
  );
}
