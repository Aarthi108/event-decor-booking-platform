import { SERVICES } from "../data/content.js";
import { useEnquiry } from "../context/EnquiryContext.jsx";

export default function Services() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="services" style={{ padding: "96px 0" }}>
      <div className="wrap">
        <div style={{ textAlign: "center" }}>
          <div className="eyebrow">Our Services</div>
          <h2 style={{ fontSize: 46, marginTop: 10 }}>Decorations for Every Occasion</h2>
          <p style={{ maxWidth: 600, margin: "16px auto 0" }}>
            From intimate family gatherings to shop openings, each service is designed around
            the people and the moment it is for.
          </p>
        </div>

        <div className="grid3" style={{ marginTop: 48 }}>
          {SERVICES.map((s) => (
            <div key={s.title} className="card" style={{ paddingBottom: 24 }}>
              <img src={s.img} alt={s.alt} style={{ width: "100%", height: 220, objectFit: "cover" }} />
              <div style={{ padding: "0 24px" }}>
                <h3 style={{ fontSize: 24, marginTop: 20 }}>{s.title}</h3>
                <p style={{ fontSize: 14, marginTop: 8 }}>{s.text}</p>
                <div style={{ display: "flex", gap: 14, marginTop: 16, flexWrap: "wrap" }}>
                  <a href="#our-work" className="link-btn">Explore More</a>
                  <button type="button" className="link-btn accent" onClick={() => openEnquiry()}>
                    Book This Service
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
