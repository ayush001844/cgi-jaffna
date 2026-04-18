"use client";
import { useState, useEffect } from "react";
import { popupAnnouncement } from "@/data/siteData";

export default function NewsPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show popup after 3 seconds
    const timer = setTimeout(() => {
      const dismissed = sessionStorage.getItem("popup_dismissed");
      if (!dismissed) {
        setVisible(true);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setVisible(false);
    sessionStorage.setItem("popup_dismissed", "true");
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  return (
    <div
      className={`popup-overlay ${visible ? "visible" : ""}`}
      onClick={handleOverlayClick}
    >
      <div className="popup-modal">
        <div className="popup-header">
          <h3>📢 {popupAnnouncement.title}</h3>
          <p>Consulate General of India, Jaffna</p>
          <button className="popup-close" onClick={handleClose} aria-label="Close popup">
            ✕
          </button>
        </div>
        <div className="popup-body">
          <div className="popup-item">
            <h4>🎓 Scholarship Opportunity</h4>
            <p>{popupAnnouncement.content}</p>
            <a
              href={popupAnnouncement.link}
              className="popup-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {popupAnnouncement.linkText}
            </a>
          </div>
          <div className="popup-item">
            <h4>📋 {popupAnnouncement.secondaryTitle}</h4>
            <p>{popupAnnouncement.secondaryContent}</p>
            <a href={popupAnnouncement.secondaryLink} className="popup-link">
              Learn More →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
