"use client";
import { useState, useEffect, useCallback } from "react";
import { heroSlides } from "@/data/siteData";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="hero" id="hero-slider">
      {heroSlides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`hero-slide ${idx === current ? "active" : ""}`}
        >
          <div className="hero-bg">
            {/* Real event banner images from CGI Jaffna */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.image}
              alt={slide.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                position: "absolute",
                inset: 0,
              }}
            />
          </div>
          <div className="hero-pattern" />
          <div className="hero-content">
            <h2>{slide.title}</h2>
            <p>{slide.subtitle}</p>
            <a href={slide.link} className="btn-primary">
              Read More
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      ))}

      <button className="hero-arrow prev" onClick={prev} aria-label="Previous slide">
        ‹
      </button>
      <button className="hero-arrow next" onClick={next} aria-label="Next slide">
        ›
      </button>

      <div className="hero-controls">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            className={`hero-dot ${idx === current ? "active" : ""}`}
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
