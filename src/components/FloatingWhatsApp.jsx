import { WHATSAPP_URL } from "../config.js";

// The round WhatsApp button that stays in the bottom-right corner.
export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
      style={{
        position: "fixed",
        right: 24,
        bottom: 24,
        width: 60,
        height: 60,
        borderRadius: "50%",
        background: "#A8456A",
        color: "#FBF8F3",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 12,
        boxShadow: "0 6px 18px rgba(61,42,48,.25)",
        zIndex: 30,
      }}
    >
      WhatsApp
    </a>
  );
}
