import { GRAB_AND_GO } from "../data/content.js";
import { useEnquiry } from "../context/EnquiryContext.jsx";

export default function GrabAndGo() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="grab-go" style={{ padding: "96px 0" }}>
      <div className="wrap">
        <div style={{ textAlign: "center" }}>
          <div className="eyebrow">Grab &amp; Go</div>
          <h2 style={{ fontSize: 46, marginTop: 10 }}>Balloon Décor, Ready When You Are</h2>
          <p style={{ maxWidth: 620, margin: "16px auto 0" }}>
            For customers who want a beautiful balloon piece without booking a full event setup.
            Choose a ready-made style, then customize colours and sizes to suit you.
          </p>
        </div>

        <div className="grid3" style={{ marginTop: 48 }}>
          {GRAB_AND_GO.map((item) => (
            <div key={item.title} className="card">
              <img src={item.img} alt={item.alt} style={{ width: "100%", height: 240, objectFit: "cover" }} />
              <div style={{ padding: "22px 24px" }}>
                <h3 style={{ fontSize: 24 }}>{item.title}</h3>
                <p style={{ fontSize: 14, marginTop: 6 }}>{item.text}</p>
                <button
                  className="btn btn-ghost"
                  type="button"
                  style={{ marginTop: 14, padding: "10px 20px", fontSize: 12 }}
                  onClick={() => openEnquiry()}
                >
                  Enquire
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
