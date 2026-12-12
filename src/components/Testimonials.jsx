import { TESTIMONIALS } from "../data/content.js";

export default function Testimonials() {
  return (
    <section
      style={{ background: "#FDF3F3", padding: "90px 0", textAlign: "center" }}
    >
      <div className="wrap">
        <div className="eyebrow">Kind Words</div>
        <h2 style={{ fontSize: 42, marginTop: 10 }}>What Clients Say</h2>

        <div className="grid3" style={{ marginTop: 40, textAlign: "left" }}>
          {TESTIMONIALS.map((t) => (
            <div key={t.who} className="card" style={{ padding: 28 }}>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 21,
                  fontStyle: "italic",
                }}
              >
                "{t.quote}"
              </p>
              <p style={{ fontSize: 13, marginTop: 14 }}>– {t.who}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
