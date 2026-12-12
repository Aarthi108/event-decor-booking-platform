import { useState } from "react";
import { PROJECTS, PROJECT_CATEGORIES } from "../data/content.js";
import { useEnquiry } from "../context/EnquiryContext.jsx";

// Show filter buttons only for categories that have at least one project.
const CATEGORIES = [
  "All",
  ...PROJECT_CATEGORIES.slice(1).filter((c) => PROJECTS.some((p) => p.cat === c)),
];

export default function OurWork() {
  const { openEnquiry } = useEnquiry();
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null); // the project being viewed
  const [enlarged, setEnlarged] = useState(null); // the photo in the lightbox

  const shown = PROJECTS.filter((p) => category === "All" || p.cat === category);

  return (
    <section id="our-work" style={{ padding: "96px 0 80px" }}>
      <div className="wrap">
        {!selected ? (
          <>
            <div style={{ textAlign: "center" }}>
              <div className="eyebrow">Our Work</div>
              <h2 style={{ fontSize: 46, marginTop: 10 }}>Recent Celebrations</h2>
              <p style={{ maxWidth: 600, margin: "16px auto 0" }}>
                Every project starts with a conversation about what the celebration
                should feel like. Browse by occasion, then open a project to see the
                full set of photographs.
              </p>
            </div>

            <div style={{ textAlign: "center", marginTop: 34 }}>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="chip"
                  style={{ background: c === category ? "#F9D0D4" : "#FFFFFF", color: "#3D2A30" }}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="grid3" style={{ marginTop: 44 }}>
              {shown.map((p) => (
                <button
                  key={p.title}
                  type="button"
                  className="card"
                  style={{ padding: 0, border: "none", textAlign: "left", font: "inherit" }}
                  onClick={() => setSelected(p)}
                >
                  <div style={{ height: 280 }}>
                    <img className="pic" src={p.imgs[0]} alt={p.title} />
                  </div>
                  <div style={{ padding: "20px 22px" }}>
                    <div className="eyebrow" style={{ fontSize: 11 }}>{p.cat}</div>
                    <h3 style={{ fontSize: 24, marginTop: 6 }}>{p.title}</h3>
                    <p style={{ margin: "6px 0 0", fontSize: 14 }}>{p.short}</p>
                  </div>
                </button>
              ))}
            </div>

            {shown.length === 0 && (
              <p style={{ textAlign: "center", marginTop: 40 }}>No projects in this category yet.</p>
            )}
          </>
        ) : (
          <>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ marginTop: 34, padding: "10px 22px", fontSize: 13 }}
              onClick={() => setSelected(null)}
            >
              ← Back to all projects
            </button>

            <div style={{ marginTop: 28 }}>
              <div className="eyebrow">{selected.cat}</div>
              <h2 style={{ fontSize: 46, marginTop: 10 }}>{selected.title}</h2>
              <p style={{ maxWidth: 720, marginTop: 14 }}>{selected.desc}</p>
            </div>

            <div className="grid3" style={{ marginTop: 36, gap: 18 }}>
              {selected.imgs.map((src) => (
                <button key={src} type="button" className="tile" style={{ height: 320 }} onClick={() => setEnlarged(src)}>
                  <img src={src} alt={`${selected.title} photograph`} />
                </button>
              ))}
            </div>

            <p style={{ fontSize: 13, color: "#8A7568", marginTop: 14 }}>
              Click any photograph to enlarge it.
            </p>

            <div style={{ textAlign: "center", marginTop: 36 }}>
              <button className="btn" type="button" onClick={() => openEnquiry()}>
                Book a Similar Setup
              </button>
            </div>
          </>
        )}
      </div>

      {enlarged && (
        <div
          className="overlay"
          style={{ alignItems: "center", padding: 24 }}
          onClick={() => setEnlarged(null)}
        >
          <img
            src={enlarged}
            alt="Enlarged project photograph"
            style={{ maxWidth: "92vw", maxHeight: "88vh", borderRadius: 14 }}
          />
        </div>
      )}
    </section>
  );
}
