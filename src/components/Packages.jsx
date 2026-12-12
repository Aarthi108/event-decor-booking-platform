import { PACKAGES } from "../data/content.js";
import { useEnquiry } from "../context/EnquiryContext.jsx";

export default function Packages() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="packages" style={{ background: "#FDF3F3", padding: "96px 0" }}>
      <div className="wrap">
        <div style={{ textAlign: "center" }}>
          <div className="eyebrow">Packages</div>
          <h2 style={{ fontSize: 46, marginTop: 10 }}>Find a Package That Fits Your Budget</h2>
          <p style={{ fontSize: 14, marginTop: 12 }}>
            Final pricing depends on event requirements, location, design and customization.
            The inclusions below are sample details and will be confirmed with you.
          </p>
        </div>

        <div className="grid5" style={{ marginTop: 44 }}>
          {PACKAGES.map((pkg) => (
            <div key={pkg.label} className="card" style={{ padding: 0 }}>
              <img src={pkg.img} alt={pkg.alt} style={{ width: "100%", height: 150, objectFit: "cover" }} />
              <div style={{ padding: "22px 20px" }}>
                <div style={{ fontSize: 12, letterSpacing: ".14em", color: "#A8456A", textTransform: "uppercase" }}>
                  {pkg.label}
                </div>
                <h3 style={{ fontSize: 26, marginTop: 6 }}>{pkg.price}</h3>
                <p style={{ fontSize: 13, marginTop: 6, fontWeight: 400 }}>{pkg.name}</p>
                <ul style={{ fontSize: 13, paddingLeft: 18, margin: "10px 0 0" }}>
                  {pkg.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button
                  className="btn btn-ghost"
                  type="button"
                  style={{ marginTop: 16, padding: "10px 18px", fontSize: 12 }}
                  onClick={() => openEnquiry({ budget: pkg.price })}
                >
                  Enquire
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 36 }}>
          <button className="btn" type="button" onClick={() => openEnquiry()}>
            Request a Custom Quote
          </button>
        </div>
      </div>
    </section>
  );
}
