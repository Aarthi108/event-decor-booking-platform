import { INSTAGRAM_URL } from "../config.js";

export default function Footer() {
  return (
    <footer style={{ background: "#3D2A30", color: "#FBE3E1", padding: "64px 0 36px" }}>
      <div className="wrap footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 40 }}>
        <div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 600 }}>
            Aarthi's Fantasy Decor
          </div>
          <p style={{ fontSize: 14, color: "#F9E4E6", maxWidth: 340, marginTop: 6 }}>
            Balloon and floral décor for every celebration, made with care and detail.
          </p>
        </div>

        <div style={{ fontSize: 14 }}>
          <div className="eyebrow" style={{ color: "#F4B6BD" }}>Contact</div>
          <p style={{ margin: "12px 0 0" }}>
            <a href="mailto:aarthisfantasydecor@gmail.com" style={{ color: "#FBE3E1" }}>aarthisfantasydecor@gmail.com</a>
          </p>
          <p style={{ margin: "4px 0 0" }}>
            <a href="tel:+12172500515" style={{ color: "#FBE3E1" }}>+1 (217) 250-0515</a>
          </p>
          <p style={{ margin: "4px 0 0" }}>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener" style={{ color: "#FBE3E1" }}>@aarthisfantasydecor</a>
          </p>
        </div>

        <div style={{ fontSize: 14 }}>
          <div className="eyebrow" style={{ color: "#F4B6BD" }}>Explore</div>
          <p style={{ margin: "12px 0 0" }}><a href="#our-work" style={{ color: "#FBE3E1" }}>Our Work</a></p>
          <p style={{ margin: "4px 0 0" }}><a href="#packages" style={{ color: "#FBE3E1" }}>Packages</a></p>
          <p style={{ margin: "4px 0 0" }}><a href="#grab-go" style={{ color: "#FBE3E1" }}>Grab &amp; Go</a></p>
          <p style={{ margin: "4px 0 0" }}><a href="#contact" style={{ color: "#FBE3E1" }}>Contact Us</a></p>
        </div>
      </div>

      <div
        className="wrap"
        style={{ marginTop: 44, paddingTop: 20, borderTop: "1px solid #6E4F58", fontSize: 12, color: "#F4B6BD" }}
      >
        © Aarthi's Fantasy Decor · Serving Downingtown, PA and within a 40-mile radius
      </div>
    </footer>
  );
}
