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
            <div className="header-social">
              <a href={siteInfo.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{ color: "rgba(255,255,255,0.8)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href={siteInfo.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter/X" style={{ color: "rgba(255,255,255,0.8)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>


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
