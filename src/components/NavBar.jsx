import { Link } from "react-router";
import { useEnquiry } from "../context/EnquiryContext.jsx";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Our Services" },
  { href: "#our-work", label: "Our Work" },
  { href: "#packages", label: "Packages" },
  { href: "#grab-go", label: "Grab & Go" },
  { href: "#contact", label: "Contact Us" },
];

export default function Navbar() {
  const { openEnquiry } = useEnquiry();

  return (
    <nav
      style={{
        background: "#FBF8F3",
        borderBottom: "1px solid #F8E4E4",
        position: "sticky",
        top: 0,
        zIndex: 40,
      }}
    >
      <div
        className="wrap nav-inner"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 84,
        }}
      >
        <a
          href="#home"
          style={{ display: "flex", alignItems: "center", gap: 14 }}
        >
          <img
            src="/images/logo.jpg"
            alt="Aarthi's Fantasy Decor logo"
            style={{ width: 64, height: 64, objectFit: "contain" }}
          />
          <span>
            <span
              style={{
                display: "block",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1,
              }}
            >
              Aarthi's
            </span>
            <span
              style={{
                display: "block",
                fontSize: 11,
                letterSpacing: ".3em",
                textTransform: "uppercase",
                color: "#A8456A",
              }}
            >
              Fantasy Decor
            </span>
          </span>
        </a>

        <div
          className="navlinks"
          style={{
            display: "flex",
            gap: 24,
            fontSize: 14,
            letterSpacing: ".04em",
          }}
        >
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Link
            to="/admin"
            style={{ fontSize: 12, color: "#8A7568", letterSpacing: ".08em" }}
          >
            Admin
          </Link>
          <button className="btn" type="button" onClick={() => openEnquiry()}>
            Book Your Event
          </button>
        </div>
      </div>
    </nav>
  );
}
