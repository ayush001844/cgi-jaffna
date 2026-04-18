"use client";
import { photoGallery } from "@/data/siteData";

const galleryImages = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  "/images/gallery4.jpg",
  "/images/gallery5.jpg",
  "/images/banner1.jpeg",
  "/images/banner2.jpeg",
  "/images/banner3.jpeg",
];

export default function PhotoGallery() {
  return (
    <section className="gallery-section" id="photo-gallery">
      <div className="container">
        <h2 className="section-title">Photo Gallery</h2>
        <div className="gallery-scroll">
          {photoGallery.map((item, idx) => (
            <a key={idx} href={item.link} className="gallery-card">
              <div className="gallery-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={galleryImages[idx] || galleryImages[0]}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>
              <div className="gallery-info">
                <h4>{item.title}</h4>
                <span>{item.date}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
