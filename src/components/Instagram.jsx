import { INSTAGRAM_IMAGES } from "../data/content.js";
import { INSTAGRAM_URL } from "../config.js";

export default function Instagram() {
  return (
    <section style={{ padding: "90px 0 80px", textAlign: "center" }}>
      <div className="wrap">
        <div className="eyebrow">Follow Along</div>
        <h2 style={{ fontSize: 42, marginTop: 10 }}>On Instagram</h2>

        <div className="grid4" style={{ marginTop: 36 }}>
          {INSTAGRAM_IMAGES.map((src) => (
            <a key={src} href={INSTAGRAM_URL} target="_blank" rel="noopener">
              <img
                src={src}
                alt="Instagram post"
                style={{ width: "100%", height: 220, objectFit: "cover", borderRadius: 12 }}
              />
            </a>
          ))}
        </div>

        <a
          className="btn btn-ghost"
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener"
          style={{ marginTop: 32 }}
        >
          Follow Us on Instagram
        </a>
      </div>
    </section>
  );
}
