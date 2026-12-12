import { INSTAGRAM_URL, WHATSAPP_URL } from "../config.js";
import { useEnquiry } from "../context/EnquiryContext.jsx";

export default function Contact() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="contact" style={{ background: "#F9D0D4", padding: "90px 0" }}>
      <div className="wrap two-col" style={{ alignItems: "start" }}>
        <div>
          <div className="eyebrow" style={{ color: "#3D2A30" }}>Contact Us</div>
          <h2 style={{ fontSize: 46, marginTop: 10 }}>Let's plan your celebration</h2>
          <p style={{ marginTop: 16 }}>
            Tell me about your event and I will get back to you with ideas, a mock-up and a quote.
          </p>

          <div style={{ marginTop: 26, fontSize: 15, lineHeight: 2 }}>
            <div><strong style={{ fontWeight: 500 }}>Business:</strong> Aarthi's Fantasy Decor</div>
            <div>
              <strong style={{ fontWeight: 500 }}>Email:</strong>{" "}
              <a href="mailto:aarthisfantasydecor@gmail.com" style={{ textDecoration: "underline" }}>
                aarthisfantasydecor@gmail.com
              </a>
            </div>
            <div>
              <strong style={{ fontWeight: 500 }}>Phone:</strong>{" "}
              <a href="tel:+12172500515" style={{ textDecoration: "underline" }}>+1 (217) 250-0515</a>
            </div>
            <div>
              <strong style={{ fontWeight: 500 }}>WhatsApp:</strong>{" "}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>
                Message me on WhatsApp
              </a>
            </div>
            <div>
              <strong style={{ fontWeight: 500 }}>Instagram:</strong>{" "}
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>
                @aarthisfantasydecor
              </a>
            </div>
            <div><strong style={{ fontWeight: 500 }}>Service area:</strong> Downingtown, PA and within a 40-mile radius</div>
          </div>
        </div>

        <div className="card" style={{ padding: 36, textAlign: "center" }}>
          <h3 style={{ fontSize: 30 }}>Ready to start?</h3>
          <p style={{ marginTop: 12, fontSize: 15 }}>
            Share your date, your location, your budget and your ideas in a quick enquiry form.
          </p>
          <button className="btn" type="button" style={{ marginTop: 22 }} onClick={() => openEnquiry()}>
            Open Enquiry Form
          </button>
        </div>
      </div>
    </section>
  );
}
