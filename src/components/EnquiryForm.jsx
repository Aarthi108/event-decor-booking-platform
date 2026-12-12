import { useEffect, useState } from "react";
import { useEnquiry } from "../context/EnquiryContext.jsx";
import { sendEnquiry, sendEnquiryPhoto } from "../lib/api.js";
import { prepareImage } from "../lib/images.js";
import { EVENT_TYPES, BUDGETS, SERVICE_CHOICES } from "../data/content.js";

// The enquiry pop-up. It stays hidden until a button calls openEnquiry().
export default function EnquiryForm() {
  const { isOpen, prefill, closeEnquiry } = useEnquiry();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [previews, setPreviews] = useState([]);

  function close() {
    setDone(false);
    setError("");
    setPreviews([]);
    closeEnquiry();
  }

  // Close with the Escape key while the form is open.
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e) {
      if (e.key === "Escape") {
        setDone(false);
        setError("");
        setPreviews([]);
        closeEnquiry();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, closeEnquiry]);

  if (!isOpen) return null;

  function showPreviews(e) {
    const files = Array.from(e.target.files || []).slice(0, 8);
    setPreviews(files.map((f) => URL.createObjectURL(f)));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const fd = new FormData(form);
    const get = (key) => fd.get(key) || "";

    // The chosen reference photos. They are sent after the enquiry itself is saved.
    const photos = fd.getAll("refs").filter((f) => f && f.size > 0).slice(0, 8);
    const tooBig = photos.find((f) => f.size > 5 * 1024 * 1024);
    if (tooBig) {
      setError(`${tooBig.name} is larger than 5 MB. Please choose a smaller photo.`);
      return;
    }

    let saved = false; // true once the enquiry row exists, even if a photo fails later

    setBusy(true);
    sendEnquiry({
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      contact: get("contact"),
      eventType: get("eventType"),
      date: get("date"),
      eventSetting: get("setting"),
      eventAddress: get("address"),
      eventZip: get("zip"),
      theme: get("theme"),
      colours: get("colours"),
      budget: get("budget"),
      services: fd.getAll("svc").join(", "),
      notes: get("notes"),
      consent: fd.get("consent") ? "Yes" : "No",
      website: get("website"), // spam trap: must stay empty
    })
      .then(async (res) => {
        if (!res.success) throw new Error(res.error || "Enquiry not saved.");
        saved = true;

        // The honeypot (spam trap) gets no ID back, so no photos are sent for it.
        if (res.id) {
          for (const photo of photos) {
            const p = await prepareImage(photo);
            const r = await sendEnquiryPhoto(res.id, p.name, "image/jpeg", p.data);
            if (!r.ok) throw new Error(r.error || "The photo could not be saved.");
          }
        }

        setBusy(false);
        setDone(true);
      })
      .catch((err) => {
        setBusy(false);
        setError(
          saved
            ? `Your enquiry was received, but a photo could not be sent (${err.message}). Please send it to us on WhatsApp.`
            : "Sorry, your enquiry could not be sent. Please check your connection and try again, or message us on WhatsApp."
        );
      });
  }

  return (
    <div
      className="overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="sheet">
        <button type="button" className="x" aria-label="Close form" onClick={close}>
          ×
        </button>

        {done ? (
          <div style={{ textAlign: "center", padding: "40px 10px" }}>
            <div className="eyebrow">Enquiry Received</div>
            <h2 style={{ fontSize: 40, marginTop: 12 }}>Thank you for choosing Aarthi's Fantasy Decor!</h2>
            <p style={{ marginTop: 14 }}>Your enquiry has been received. We will contact you soon.</p>
            <button className="btn" type="button" style={{ marginTop: 26 }} onClick={close}>
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="eyebrow">Event Enquiry</div>
            <h2 style={{ fontSize: 40, marginTop: 10 }}>Tell me about your celebration</h2>
            <p style={{ fontSize: 14, marginTop: 8, marginBottom: 26 }}>
              Fields marked <span className="req">*</span> are required.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              {/* Hidden spam trap. People never see it, so only bots fill it in. */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: "absolute", left: -9999 }}
              />

              <h3 style={{ fontSize: 22, marginBottom: 12 }}>About you</h3>
              <div className="grid2">
                <label className="field">
                  <span className="lbl">Full name <span className="req">*</span></span>
                  <input name="name" required placeholder="Your full name" />
                </label>
                <label className="field">
                  <span className="lbl">Phone number <span className="req">*</span></span>
                  <input name="phone" type="tel" required placeholder="(555) 123-4567" pattern="[0-9 ()+\-]{7,}" />
                </label>
                <label className="field">
                  <span className="lbl">Email address</span>
                  <input name="email" type="email" placeholder="you@example.com" />
                </label>
                <fieldset className="field">
                  <span className="lbl">Preferred contact method <span className="req">*</span></span>
                  <div>
                    <label className="opt"><input type="radio" name="contact" value="WhatsApp" required /> WhatsApp</label>
                    <label className="opt"><input type="radio" name="contact" value="Instagram" /> Instagram</label>
                    <label className="opt"><input type="radio" name="contact" value="Phone" /> Phone</label>
                  </div>
                </fieldset>
              </div>

              <h3 style={{ fontSize: 22, margin: "18px 0 12px" }}>Your event</h3>
              <div className="grid2">
                <label className="field">
                  <span className="lbl">Event type <span className="req">*</span></span>
                  <select name="eventType" required defaultValue={prefill.eventType || ""}>
                    <option value="">Select an event type</option>
                    {EVENT_TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>

                <label className="field">
                  <span className="lbl">Event date <span className="req">*</span></span>
                  <input name="date" type="date" required />
                </label>

                <fieldset
                  className="field"
                  style={{ gridColumn: "1 / -1", border: "1px solid #F4B6BD", borderRadius: 14, padding: "16px 18px", margin: "6px 0" }}
                >
                  <span className="lbl">Event place <span className="req">*</span></span>
                  <div style={{ margin: "8px 0 16px" }}>
                    <label className="opt"><input type="radio" name="setting" value="Indoor" required /> Indoor</label>
                    <label className="opt"><input type="radio" name="setting" value="Outdoor" /> Outdoor</label>
                  </div>
                  <label className="field" style={{ marginBottom: 14 }}>
                    <span className="lbl">Venue name and address <span className="req">*</span></span>
                    <input name="address" required placeholder="e.g. 12 Main Street, or Sunrise Restaurant, 45 Oak Avenue" />
                  </label>
                  <label className="field" style={{ marginBottom: 0 }}>
                    <span className="lbl">ZIP code of the venue <span className="req">*</span></span>
                    <input name="zip" required inputMode="numeric" pattern="[0-9]{5}" maxLength={5} placeholder="5-digit ZIP, e.g. 19335" />
                  </label>
                </fieldset>

                <label className="field">
                  <span className="lbl">Event theme</span>
                  <input name="theme" placeholder="e.g. Garden party, Bollywood night" />
                </label>
                <label className="field">
                  <span className="lbl">Preferred colours</span>
                  <input name="colours" placeholder="e.g. blush, gold and ivory" />
                </label>
                <label className="field">
                  <span className="lbl">Estimated budget <span className="req">*</span></span>
                  <select name="budget" required defaultValue={prefill.budget || ""}>
                    <option value="">Select a range</option>
                    {BUDGETS.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </label>
              </div>

              <fieldset className="field" style={{ marginTop: 4 }}>
                <span className="lbl">Services interested in</span>
                <div>
                  {SERVICE_CHOICES.map((s) => (
                    <label key={s} className="opt">
                      <input type="checkbox" name="svc" value={s} /> {s}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="field">
                <span className="lbl">Reference images (optional)</span>
                <input name="refs" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={showPreviews} />
                <span style={{ fontSize: 12, color: "#8A7568" }}>
                  JPG, PNG or WebP, up to 5 MB each. Images are kept private and only used to answer your enquiry.
                </span>
              </label>
              <div className="previews">
                {previews.map((src) => (
                  <img key={src} src={src} alt="Reference image preview" />
                ))}
              </div>

              <label className="field">
                <span className="lbl">Additional notes</span>
                <textarea
                  name="notes"
                  placeholder="Describe your vision, the venue, the number of guests, or anything else you would like me to know."
                />
              </label>

              <label className="opt" style={{ alignItems: "flex-start", fontSize: 13, marginTop: 6 }}>
                <input type="checkbox" name="consent" required style={{ marginTop: 4 }} />
                <span>
                  I agree that the information and reference images I submit can be used to respond to my enquiry.{" "}
                  <span className="req">*</span>
                </span>
              </label>

              {error && <div className="err show" role="alert">{error}</div>}

              <div style={{ marginTop: 24, display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
                <button className="btn" type="submit" disabled={busy}>
                  {busy ? "Sending…" : "Send My Enquiry"}
                </button>
                <button className="btn btn-ghost" type="button" onClick={close}>
                  Cancel
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
