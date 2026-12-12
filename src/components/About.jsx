import { useEnquiry } from "../context/EnquiryContext.jsx";

export default function About() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="about" style={{ background: "#FDF3F3", padding: "96px 0" }}>
      <div className="wrap two-col">
        <div>
          <img
            src="/images/profile.jpg"
            alt="Aarthi, founder of Aarthi's Fantasy Decor"
            style={{
              width: "100%",
              height: 560,
              objectFit: "cover",
              objectPosition: "center top",
              borderRadius: "220px 220px 18px 18px",
              boxShadow: "0 10px 30px rgba(61,42,48,.12)",
            }}
          />
        </div>

        <div>
          <div className="eyebrow">About Us</div>
          <h2 style={{ fontSize: 46, marginTop: 10 }}>Hi, I'm Aarthi. Decorating is my passion.</h2>
          <p style={{ marginTop: 18 }}>
            Creating beautiful things has been part of me since childhood. I have always loved
            turning simple materials into something magical, whether it is a bunch of balloons,
            a handful of flowers or a corner that needs a little more colour. That love is exactly
            what Aarthi's Fantasy Decor is built on.
          </p>
          <p style={{ marginTop: 14 }}>
            I have been bringing that passion to celebrations for nearly six years now. Every event
            teaches me something new, and seeing people smile when they walk into a space I have
            decorated is the reward I value most.
          </p>
          <p style={{ marginTop: 14 }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontStyle: "italic", color: "#A8456A" }}>
              My style:
            </span>{" "}
            detailed, colourful and personal. I am very keen on the small things, from how balloons
            are layered to how a floral piece is finished, because those details are what make a
            celebration feel special.
          </p>
          <p style={{ marginTop: 14 }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontStyle: "italic", color: "#A8456A" }}>
              What makes us different:
            </span>{" "}
            I work hard to understand exactly what each client is asking for. I show you a design
            mock-up and visualisation first, and I only move forward once you are happy with the
            plan. Your satisfaction matters more to me than anything else in this business.
          </p>

          <div style={{ display: "flex", gap: 16, marginTop: 30, flexWrap: "wrap" }}>
            <button className="btn" type="button" onClick={() => openEnquiry()}>
              Start Your Enquiry
            </button>
            <a className="btn btn-ghost" href="#our-work">
              See My Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
