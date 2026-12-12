import { useEffect, useState } from "react";
import { useEnquiry } from "../context/EnquiryContext.jsx";
import { HERO_IMAGES } from "../data/content.js";

export default function Hero() {
  const { openEnquiry } = useEnquiry();
  const [index, setIndex] = useState(0);

  // Move to the next photo every 4 seconds.
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % HERO_IMAGES.length);
    }, 4000);

    // Stop the timer when the page is closed or changed.
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      style={{
        background: "linear-gradient(to right, #FDF6F5 0%, #F9D0D4 100%)",
      }}
    >
      <div
        className="wrap hero-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 56,
          alignItems: "center",
          paddingTop: 72,
          paddingBottom: 84,
        }}
      >
        <div>
          <div className="eyebrow">Balloon · Floral · Celebration Décor</div>
          <h1 style={{ fontSize: 60, marginTop: 18 }}>
            Making Every Celebration Beautiful and Unforgettable
          </h1>
          <p style={{ fontSize: 17, maxWidth: 480, marginTop: 22 }}>
            Welcome to Aarthi's Fantasy Decor. Balloons, florals and thoughtful
            details, designed for birthdays, baby showers, anniversaries,
            festivals and every moment worth remembering.
          </p>
          <div
            style={{
              display: "flex",
              gap: 16,
              marginTop: 34,
              flexWrap: "wrap",
            }}
          >
            <button className="btn" type="button" onClick={() => openEnquiry()}>
              Book Your Event
            </button>
            <a className="btn btn-ghost" href="#our-work">
              Explore Our Work
            </a>
          </div>
        </div>

        <div>
          <img
            className="hero-img"
            src={HERO_IMAGES[index]}
            alt="Balloon and floral décor by Aarthi's Fantasy Decor"
            style={{
              width: "100%",
              height: 520,
              objectFit: "cover",
              borderRadius: "200px 200px 16px 16px",
              boxShadow: "0 10px 30px rgba(61,42,48,.12)",
            }}
          />

          {/* Small dots under the photo. Click one to jump to that photo. */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 8,
              marginTop: 16,
            }}
          >
            {HERO_IMAGES.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Show photo ${i + 1}`}
                onClick={() => setIndex(i)}
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  background: i === index ? "#A8456A" : "#F4B6BD",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
