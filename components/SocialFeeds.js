"use client";
import { useState } from "react";

const facebookFeeds = [
  {
    pageName: "India in Sri Lanka, Consulat…",
    pageIcon: "/images/india-flag.gif",
    followers: "8.5K followers",
    verified: true,
    posts: [
      {
        text: "Consulate General of India, Jaffna Wishes A Happy and Prosperous Tamil & Sinhala New Year!",
        date: "April 14, 2026",
        link: "https://www.facebook.com/cgijaffna",
      },
      {
        text: "Celebration of International Women's Day 2026 at JTCC",
        date: "March 8, 2026",
        link: "https://www.facebook.com/cgijaffna",
      },
    ],
  },
  {
    pageName: "ICCR in Sri Lanka",
    pageIcon: "/images/india-flag.gif",
    followers: "17K followers",
    verified: false,
    posts: [
      {
        text: "SAMYOGA - 20 Years of Harmony in Dance at SVCC Auditorium",
        date: "April 20, 2026",
        link: "https://www.facebook.com/ICCRSriLanka",
      },
      {
        text: "Cultural exchange programme celebrating Indian performing arts",
        date: "April 15, 2026",
        link: "https://www.facebook.com/ICCRSriLanka",
      },
    ],
  },
];

const twitterHandle = "CGJaffna";

export default function SocialFeeds() {
  const [activeTab, setActiveTab] = useState("facebook");

  return (
    <section className="social-feeds-section" id="social-feeds">
      <div className="container">
        {/* Tabs */}
        <div className="social-tabs">
          <button
            className={`social-tab ${activeTab === "facebook" ? "active" : ""}`}
            onClick={() => setActiveTab("facebook")}
          >
            Facebook Updates
          </button>
          <button
            className={`social-tab ${activeTab === "twitter" ? "active" : ""}`}
            onClick={() => setActiveTab("twitter")}
          >
            Twitter Updates
          </button>
        </div>

        {/* Facebook Tab */}
        {activeTab === "facebook" && (
          <div className="social-feed-grid">
            {facebookFeeds.map((feed, idx) => (
              <div key={idx} className="social-card">
                <div className="social-card-header">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={feed.pageIcon}
                    alt={feed.pageName}
                    className="social-page-icon"
                  />
                  <div className="social-page-info">
                    <span className="social-page-name">
                      {feed.pageName}
                      {feed.verified && <span className="social-verified">✔</span>}
                    </span>
                    <div className="social-page-meta">
                      <a
                        href={`https://www.facebook.com/${idx === 0 ? "cgijaffna" : "ICCRSriLanka"}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-follow-btn"
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                        Follow Page
                      </a>
                      <span className="social-followers">{feed.followers}</span>
                    </div>
                  </div>
                </div>
                <div className="social-card-body">
                  {feed.posts.map((post, pIdx) => (
                    <a
                      key={pIdx}
                      href={post.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-post"
                    >
                      <p>{post.text}</p>
                      <span className="social-post-date">{post.date}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Twitter Tab */}
        {activeTab === "twitter" && (
          <div className="social-twitter-embed">
            <div className="twitter-feed-card">
              <div className="twitter-header">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#1DA1F2"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                <a
                  href={`https://twitter.com/${twitterHandle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="twitter-handle"
                >
                  @{twitterHandle}
                </a>
              </div>
              <div className="twitter-timeline">
                <a
                  className="twitter-timeline-link"
                  href={`https://twitter.com/${twitterHandle}?ref_src=twsrc%5Etfw`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Tweets by @{twitterHandle}
                </a>
                <p className="twitter-note">Follow us on X (Twitter) for the latest updates from the Consulate General of India, Jaffna.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
