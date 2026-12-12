import { INSTAGRAM_URL, WHATSAPP_URL } from "../config.js";

export default function TopBar() {
  return (
    <div
      style={{
        background: "#FBE3E1",
        fontSize: 13,
        padding: "8px 0",
        letterSpacing: ".04em",
      }}
    >
      <div
        className="wrap"
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <span>Serving Downingtown, PA and within a 40-mile radius</span>
        <span>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
            Instagram
          </a>{" "}
          &nbsp;·&nbsp;
          <a href={WHATSAPP_URL} target="_blank" rel="noopener">
            WhatsApp
          </a>{" "}
          &nbsp;·&nbsp; +1 (217) 250-0515
        </span>
      </div>
    </div>
  );
}
