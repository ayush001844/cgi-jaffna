"use client";
import { useState, useEffect } from "react";
import { siteInfo, navigationMenu } from "@/data/siteData";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  const toggleSubmenu = (idx) => {
    setOpenSubmenu(openSubmenu === idx ? null : idx);
  };

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="container">
          <div className="header-inner">
            <a href="/" className="header-logo">
              {/* Real Emblem from CGI Jaffna */}
              <div className="header-emblem">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/emblem.jpg"
                  alt="Emblem of India"
                  width={58}
                  height={90}
                  style={{ width: "auto", height: "58px", objectFit: "contain" }}
                />
              </div>
              <div className="header-text">
                <h1>{siteInfo.name}</h1>
                <p>{siteInfo.location}</p>
              </div>
            </a>

            <nav className="main-nav">
              {navigationMenu.map((item, idx) => (
                <div key={idx} className="nav-item">
                  <a href={item.href} className="nav-link">
                    {item.label}
                    {item.children && <span className="nav-arrow">▼</span>}
                  </a>
                  {item.children && (
                    <div className="nav-dropdown">
                      {item.children.map((child, cIdx) => (
                        <a
                          key={cIdx}
                          href={child.href}
                          className={`dropdown-link ${child.external ? "dropdown-external" : ""}`}
                          target={child.external ? "_blank" : undefined}
                          rel={child.external ? "noopener noreferrer" : undefined}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <button
              className={`hamburger ${mobileOpen ? "open" : ""}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div
        className={`mobile-nav-overlay ${mobileOpen ? "open" : ""}`}
        onClick={() => setMobileOpen(false)}
      />
      <nav className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
        {navigationMenu.map((item, idx) => (
          <div key={idx} className="mobile-nav-item">
            {item.children ? (
              <>
                <button
                  className="mobile-nav-link"
                  onClick={() => toggleSubmenu(idx)}
                >
                  {item.label}
                  <span style={{
                    transform: openSubmenu === idx ? "rotate(180deg)" : "rotate(0)",
                    transition: "transform 0.3s",
                    fontSize: "0.7rem"
                  }}>
                    ▼
                  </span>
                </button>
                <div className={`mobile-subnav ${openSubmenu === idx ? "open" : ""}`}>
                  {item.children.map((child, cIdx) => (
                    <a
                      key={cIdx}
                      href={child.href}
                      target={child.external ? "_blank" : undefined}
                      rel={child.external ? "noopener noreferrer" : undefined}
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                      {child.external && " ↗"}
                    </a>
                  ))}
                </div>
              </>
            ) : (
              <a
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            )}
          </div>
        ))}
      </nav>

      {/* Tricolor line under header */}
      <div className="tricolor-line">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </>
  );
}
