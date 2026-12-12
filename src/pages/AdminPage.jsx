import { Fragment, useEffect, useState } from "react";
import "../admin.css";
import {
  login,
  logout as serverLogout,
  listEnquiries,
  updateEnquiry,
  deleteEnquiry,
  deleteEnquiries,
  saveOrder,
  uploadFile,
  getFile,
  deleteFile,
} from "../lib/api.js";

const SESSION_KEY = "aarthi-admin-session";
const CATEGORIES = [
  "Birthday",
  "Baby Shower",
  "Anniversary",
  "Festival",
  "Corporate Event",
  "Community Event",
  "Shop Opening",
  "Other",
];
const STATUSES = ["Yet to talk", "Talked", "Confirmed", "Need follow-up"];
const ORDER_STATUSES = ["Confirmed", "Completed"];
const PAYMENT_STATUSES = ["Unpaid", "Partly paid", "Paid"];
const MAX_UPLOAD = 5 * 1024 * 1024; // 5 MB, the same limit as the server

/* ---------- Session ---------- */

// The login lasts 5.5 hours, a little less than the server's 6 hours.
function getSavedToken() {
  try {
    const s = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
    if (s && s.token && s.expires > Date.now()) return s.token;
  } catch {
    // ignore a damaged value
  }
  sessionStorage.removeItem(SESSION_KEY);
  return "";
}

function saveSession(token) {
  sessionStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ token, expires: Date.now() + 5.5 * 3600 * 1000 }),
  );
}

function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
}

function isLoginError(msg) {
  return /log in/i.test(msg || "");
}

/* ---------- Formatting and helpers ---------- */

function statusClass(s) {
  if (s === "Talked") return "s-talked";
  if (s === "Confirmed") return "s-confirmed";
  if (s === "Need follow-up") return "s-follow";
  return "s-yet";
}

function orderClass(s) {
  return s === "Completed" ? "s-completed" : "s-confirmed";
}

function payClass(p) {
  if (p === "Paid") return "s-confirmed";
  if (p === "Partly paid") return "s-follow";
  return "s-yet";
}

// "2026-12-25" becomes a local date, so it doesn't shift to the day before in the US.
function dayOf(v) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v || "");
  return m
    ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getTime()
    : 0;
}

function fmtEventDate(v) {
  if (!v) return "—";
  const d = /^\d{4}-\d{2}-\d{2}/.test(v) ? new Date(dayOf(v)) : new Date(v);
  if (isNaN(d)) return v;
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function fmtDateTime(v) {
  const d = new Date(v);
  if (!v || isNaN(d)) return "—";
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function timeOf(item) {
  return new Date(item.timestamp).getTime() || 0;
}

function inCategory(item, cat) {
  return cat === "Other"
    ? !CATEGORIES.includes(item.eventType) || item.eventType === "Other"
    : item.eventType === cat;
}

// Shows the event place: indoor/outdoor, address and ZIP. Older enquiries show their old location text.
function eventPlaceFor(item) {
  const parts = [
    item.eventSetting,
    item.eventAddress,
    item.eventZip ? "ZIP " + item.eventZip : "",
  ].filter(Boolean);
  return parts.length ? parts.join(" · ") : item.location || "—";
}

function readAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.readAsDataURL(file);
  });
}

// Resizes a photo to at most 1600 px and returns it as a JPEG data URL.
function shrinkImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(
        new Error(
          `Could not read ${file.name}. Try saving it as a JPG or PNG.`,
        ),
      );
    };
    img.src = url;
  });
}

// Returns the file type, name and base64 data, ready to send to the server.
async function prepareFile(file) {
  if (file.type === "application/pdf") {
    if (file.size > MAX_UPLOAD)
      throw new Error(`${file.name} is larger than 5 MB.`);
    const u = await readAsDataUrl(file);
    return { mime: "application/pdf", name: file.name, data: u.split(",")[1] };
  }
  if (/^image\//.test(file.type)) {
    const u = await shrinkImage(file);
    return {
      mime: "image/jpeg",
      name: file.name.replace(/\.[^.]+$/, "") + ".jpg",
      data: u.split(",")[1],
    };
  }
  throw new Error(
    `${file.name}: only photos (JPG, PNG) or PDF files can be added.`,
  );
}

function dataUrlToBlob(dataUrl) {
  const [head, body] = dataUrl.split(",");
  const mime = /^data:([^;]+)/.exec(head)[1];
  const bin = atob(body);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

/* ---------- Page shell ---------- */

export default function AdminPage() {
  const [token, setToken] = useState(getSavedToken);

  function logout() {
    if (token) serverLogout(token);
    clearSession();
    setToken("");
  }

  return (
    <>
      <header className="top">
        <div>
          <div className="sub">Admin</div>
          <h1>Enquiries &amp; orders</h1>
        </div>
        <div>
          <a href="/">View website</a>
          {token && (
            <button
              className="btn ghost small"
              type="button"
              style={{ marginLeft: 14 }}
              onClick={logout}
            >
              Log out
            </button>
          )}
        </div>
      </header>

      <main className="wrap">
        {token ? (
          <Dashboard token={token} onLogout={logout} />
        ) : (
          <LoginView onLogin={setToken} />
        )}
      </main>
    </>
  );
}

/* ---------- Login ---------- */

function LoginView({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await login(username.trim(), password);
    setBusy(false);
    setPassword("");

    if (!res.ok) {
      setError(res.error || "Log in failed.");
      return;
    }
    saveSession(res.token);
    onLogin(res.token);
  }

  return (
    <section className="panel">
      <h2 style={{ fontSize: 30 }}>Admin log in</h2>
      <p style={{ fontSize: 14, margin: "8px 0 22px" }}>
        Only the business owner can view enquiries and orders.
      </p>
      <form onSubmit={handleSubmit} autoComplete="on">
        <Field label="Username">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
          />
        </Field>
        <Field label="Password">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </Field>
        {error && <div className="notice">{error}</div>}
        <button className="btn" type="submit" disabled={busy}>
          {busy ? "Checking…" : "Log in"}
        </button>
      </form>
    </section>
  );
}

/* ---------- Dashboard ---------- */

function Dashboard({ token, onLogout }) {
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("enq"); // "enq" or "ord"
  const [tab, setTab] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sort, setSort] = useState("asc");
  const [orderFilter, setOrderFilter] = useState("All");
  const [orderSort, setOrderSort] = useState("asc");
  const [selected, setSelected] = useState({}); // enquiry id -> true, for bulk delete
  const [notice, setNotice] = useState("");
  const [detail, setDetail] = useState(null); // { kind: "enq" | "ord", id } or null
  const [modalNote, setModalNote] = useState("");

  // Shows a message inside the open pop-up, or at the top of the page.
  function report(msg) {
    if (detail) setModalNote(msg);
    else setNotice(msg);
  }

  // Fetches the data. It doesn't change "loading" itself, so the effect can call it safely.
  function load() {
    listEnquiries(token).then((res) => {
      setLoading(false);
      if (!res.ok) {
        if (isLoginError(res.error)) return onLogout();
        setNotice(res.error || "Could not load enquiries.");
        return;
      }
      const list = res.enquiries || [];
      const ids = new Set(list.map((i) => String(i.id)));
      setItems(list);
      setOrders(res.orders || []);
      // Forget selections for enquiries that no longer exist.
      setSelected((prev) =>
        Object.fromEntries(Object.entries(prev).filter(([id]) => ids.has(id))),
      );
    });
  }

  // Used by the Refresh button: shows "Loading…" first, then fetches.
  function reload() {
    setLoading(true);
    load();
  }

  // Load once when the dashboard opens. "loading" already starts as true.
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function openDetail(d) {
    setModalNote("");
    setDetail(d);
  }

  function closeDetail() {
    setDetail(null);
    setModalNote("");
  }

  /* Enquiry actions */

  function changeStatus(item, status) {
    updateEnquiry(token, item.id, { status }).then((res) => {
      if (!res.ok) {
        if (isLoginError(res.error)) return onLogout();
        report(res.error || "Could not update the status.");
        return;
      }
      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, status } : i)),
      );
      // A confirmed enquiry gets its own order, so reload to pick it up.
      if (status === "Confirmed") reload();
    });
  }

  function saveNotes(item, adminNotes) {
    return updateEnquiry(token, item.id, { adminNotes }).then((res) => {
      if (!res.ok) {
        if (isLoginError(res.error)) return onLogout();
        setNotice(res.error || "Could not save the notes.");
        return;
      }
      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, adminNotes } : i)),
      );
      setNotice(`Saved notes for ${item.name || "this enquiry"}.`);
    });
  }

  function removeEnquiry(item) {
    const name = item.name || "this enquiry";
    if (!window.confirm(`Delete enquiry from ${name}?`)) return;
    deleteEnquiry(token, item.id).then((res) => {
      if (!res.ok) {
        if (isLoginError(res.error)) return onLogout();
        report(res.error || "Could not delete the enquiry.");
        return;
      }
      setItems((prev) => prev.filter((i) => i.id !== item.id));
      setSelected((prev) => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
      if (detail && detail.id === item.id) closeDetail();
      setNotice(`Deleted the enquiry from ${name}.`);
    });
  }

  function removeSelected() {
    const ids = Object.keys(selected);
    if (!ids.length) return;
    const word = ids.length === 1 ? "enquiry" : "enquiries";
    if (
      !window.confirm(
        `Delete ${ids.length} selected ${word}? This cannot be undone.`,
      )
    )
      return;
    deleteEnquiries(token, ids).then((res) => {
      if (!res.ok) {
        if (isLoginError(res.error)) return onLogout();
        setNotice(res.error || "Could not delete the selected enquiries.");
        return;
      }
      setItems((prev) => prev.filter((i) => !ids.includes(String(i.id))));
      setSelected({});
      setNotice(`Deleted ${ids.length} ${word}.`);
    });
  }

  function toggleSelect(id, checked) {
    setSelected((prev) => {
      const next = { ...prev };
      if (checked) next[id] = true;
      else delete next[id];
      return next;
    });
  }

  /* Order actions */

  function saveOrderDetails(order, fields) {
    return saveOrder(token, order.id, fields).then((res) => {
      if (!res.ok) {
        if (isLoginError(res.error)) return onLogout();
        setModalNote(res.error || "Could not save the order.");
        return;
      }
      setOrders((prev) =>
        prev.map((o) => (o.id === order.id ? { ...o, ...fields } : o)),
      );
      setModalNote("Order details saved.");
    });
  }

  async function uploadOrderFiles(order, kind, fileList) {
    const files = Array.from(fileList);
    let done = 0;
    setModalNote(`Uploading ${files.length} file(s)…`);
    try {
      for (const file of files) {
        const p = await prepareFile(file);
        const res = await uploadFile(
          token,
          order.id,
          kind,
          p.name,
          p.mime,
          p.data,
        );
        if (!res.ok) throw new Error(res.error || "Upload failed.");
        done++;
        setOrders((prev) =>
          prev.map((o) =>
            o.id === order.id
              ? { ...o, files: [...(o.files || []), res.file] }
              : o,
          ),
        );
      }
      setModalNote(done === 1 ? "File added." : `${done} files added.`);
    } catch (err) {
      if (isLoginError(err.message)) return onLogout();
      setModalNote(
        err.message + (done ? ` (${done} added before the error.)` : ""),
      );
    }
  }

  function removeOrderFile(order, f) {
    if (
      !window.confirm(
        "Remove this file from the order? It will go to the Google Drive trash.",
      )
    )
      return;
    deleteFile(token, order.id, f.id).then((res) => {
      if (!res.ok) {
        if (isLoginError(res.error)) return onLogout();
        setModalNote(res.error || "Could not remove the file.");
        return;
      }
      setOrders((prev) =>
        prev.map((o) =>
          o.id === order.id
            ? { ...o, files: (o.files || []).filter((x) => x.id !== f.id) }
            : o,
        ),
      );
      setModalNote("File removed.");
    });
  }

  function openOrderFile(f) {
    getFile(token, f.id).then((res) => {
      if (!res.ok) {
        if (isLoginError(res.error)) return onLogout();
        setModalNote(res.error || "Could not open that file.");
        return;
      }
      const url = URL.createObjectURL(dataUrlToBlob(res.dataUrl));
      const win = window.open(url, "_blank");
      if (!win) {
        // Pop-ups are blocked, so download the file instead.
        const a = document.createElement("a");
        a.href = url;
        a.download = res.name || "file";
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    });
  }

  /* Lists */

  const visible = items
    .filter((i) => tab === "All" || inCategory(i, tab))
    .filter((i) => statusFilter === "All" || i.status === statusFilter)
    .sort((a, b) =>
      sort === "asc" ? timeOf(a) - timeOf(b) : timeOf(b) - timeOf(a),
    );

  // One group per event type, in the same order as the category list.
  const groups = CATEGORIES.map((cat) => ({
    cat,
    list: visible.filter((i) => inCategory(i, cat)),
  })).filter((g) => g.list.length);

  const visibleOrders = orders
    .filter((o) => orderFilter === "All" || o.orderStatus === orderFilter)
    .sort((a, b) =>
      orderSort === "asc"
        ? dayOf(a.eventDate) - dayOf(b.eventDate)
        : dayOf(b.eventDate) - dayOf(a.eventDate),
    );

  const orderGroups =
    orderFilter === "All"
      ? [
          [
            "Confirmed (not completed yet)",
            visibleOrders.filter((o) => o.orderStatus === "Confirmed"),
          ],
          [
            "Completed",
            visibleOrders.filter((o) => o.orderStatus === "Completed"),
          ],
        ]
      : [[orderFilter, visibleOrders]];

  const selectedCount = Object.keys(selected).length;
  const detailItem =
    detail && detail.kind === "enq"
      ? items.find((i) => i.id === detail.id)
      : null;
  const detailOrder =
    detail && detail.kind === "ord"
      ? orders.find((o) => o.id === detail.id)
      : null;
  const linkedOrder = detailItem
    ? orders.find((o) => o.enquiryId === detailItem.id)
    : null;

  return (
    <>
      <div className="toolbar">
        <div className="tabs">
          <button
            type="button"
            className={"tab" + (view === "enq" ? " on" : "")}
            onClick={() => setView("enq")}
          >
            Enquiries
          </button>
          <button
            type="button"
            className={"tab" + (view === "ord" ? " on" : "")}
            onClick={() => setView("ord")}
          >
            Confirmed orders ({orders.length})
          </button>
        </div>
        <button className="btn ghost small" type="button" onClick={reload}>
          Refresh
        </button>
      </div>

      {notice && <div className="notice">{notice}</div>}

      {view === "enq" ? (
        <>
          <div className="toolbar">
            <div className="tabs">
              {["All", ...CATEGORIES].map((cat) => {
                const count =
                  cat === "All"
                    ? items.length
                    : items.filter((i) => inCategory(i, cat)).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={"tab" + (tab === cat ? " on" : "")}
                    onClick={() => setTab(cat)}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
            <div className="filters">
              <label>
                Status{" "}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All</option>
                  {STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                Sort{" "}
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="asc">Earliest first</option>
                  <option value="desc">Latest first</option>
                </select>
              </label>
              {selectedCount > 0 && (
                <button
                  className="btn danger small"
                  type="button"
                  onClick={removeSelected}
                >
                  Delete selected ({selectedCount})
                </button>
              )}
            </div>
          </div>

          <div className="stats">
            {STATUSES.map((s) => (
              <div key={s} className={`stat ${statusClass(s)}`}>
                {s}: {items.filter((i) => i.status === s).length}
              </div>
            ))}
          </div>

          {loading ? (
            <div className="empty">Loading…</div>
          ) : items.length === 0 ? (
            <div className="empty">No enquiries yet.</div>
          ) : groups.length === 0 ? (
            <div className="empty">No enquiries match these filters.</div>
          ) : (
            groups.map((g) => (
              <section className="group" key={g.cat}>
                <h2>
                  {g.cat}
                  <span>
                    {g.list.length}{" "}
                    {g.list.length === 1 ? "enquiry" : "enquiries"}
                  </span>
                </h2>
                <div className="cards">
                  {g.list.map((item) => (
                    <EnquiryCard
                      key={item.id}
                      item={item}
                      checked={!!selected[item.id]}
                      onToggle={toggleSelect}
                      onStatus={changeStatus}
                      onNotes={saveNotes}
                      onView={(i) => openDetail({ kind: "enq", id: i.id })}
                      onDelete={removeEnquiry}
                    />
                  ))}
                </div>
              </section>
            ))
          )}
        </>
      ) : (
        <>
          <div className="toolbar">
            <div className="filters">
              <label>
                Show{" "}
                <select
                  value={orderFilter}
                  onChange={(e) => setOrderFilter(e.target.value)}
                >
                  <option value="All">All orders</option>
                  <option>Confirmed</option>
                  <option>Completed</option>
                </select>
              </label>
              <label>
                Event date{" "}
                <select
                  value={orderSort}
                  onChange={(e) => setOrderSort(e.target.value)}
                >
                  <option value="asc">Earliest first</option>
                  <option value="desc">Latest first</option>
                </select>
              </label>
            </div>
          </div>

          <div className="stats">
            <div className="stat s-confirmed">
              Confirmed:{" "}
              {orders.filter((o) => o.orderStatus === "Confirmed").length}
            </div>
            <div className="stat s-completed">
              Completed:{" "}
              {orders.filter((o) => o.orderStatus === "Completed").length}
            </div>
            <div className="stat s-talked">
              Invoice sent: {orders.filter((o) => !!o.invoiceSentOn).length}
            </div>
            <div className="stat s-confirmed">
              Paid: {orders.filter((o) => o.paymentStatus === "Paid").length}
            </div>
          </div>

          {orders.length === 0 ? (
            <div className="empty">
              No confirmed orders yet. When you set an enquiry to Confirmed, it
              appears here.
            </div>
          ) : visibleOrders.length === 0 ? (
            <div className="empty">No orders match this filter.</div>
          ) : (
            orderGroups
              .filter(([, list]) => list.length)
              .map(([title, list]) => (
                <section className="group" key={title}>
                  <h2>
                    {title}
                    <span>
                      {list.length} {list.length === 1 ? "order" : "orders"}
                    </span>
                  </h2>
                  <div className="cards">
                    {list.map((o) => (
                      <OrderCard
                        key={o.id}
                        order={o}
                        onOpen={(ord) =>
                          openDetail({ kind: "ord", id: ord.id })
                        }
                      />
                    ))}
                  </div>
                </section>
              ))
          )}
        </>
      )}

      {detailItem && (
        <EnquiryDetail
          item={detailItem}
          note={modalNote}
          linkedOrder={linkedOrder}
          onClose={closeDetail}
          onStatus={changeStatus}
          onDelete={removeEnquiry}
          onOpenOrder={(o) => {
            setView("ord");
            openDetail({ kind: "ord", id: o.id });
          }}
        />
      )}

      {detailOrder && (
        <OrderDetail
          key={detailOrder.id}
          token={token}
          order={detailOrder}
          note={modalNote}
          onClose={closeDetail}
          onSave={saveOrderDetails}
          onUpload={uploadOrderFiles}
          onRemoveFile={removeOrderFile}
          onOpenFile={openOrderFile}
        />
      )}
    </>
  );
}

/* ---------- Enquiry cards and pop-up ---------- */

function EnquiryCard({
  item,
  checked,
  onToggle,
  onStatus,
  onNotes,
  onView,
  onDelete,
}) {
  const [notes, setNotes] = useState(item.adminNotes || "");
  const [saving, setSaving] = useState(false);

  function handleSaveNotes() {
    setSaving(true);
    onNotes(item, notes).finally(() => setSaving(false));
  }

  return (
    <article className="card">
      <div className="card-head">
        <h3>{item.name || "No name"}</h3>
        <span className={`badge ${statusClass(item.status)}`}>
          {item.status}
        </span>
      </div>

      <MetaLine label="Event date" value={fmtEventDate(item.date)} />
      <MetaLine label="Submitted" value={fmtDateTime(item.timestamp)} />
      <MetaLine label="Phone" value={item.phone} />
      <MetaLine label="Budget" value={item.budget} />
      <MetaLine label="Event place" value={eventPlaceFor(item)} />

      <div className="card-actions">
        <label className="pick">
          <input
            type="checkbox"
            checked={checked}
            aria-label="Select this enquiry"
            onChange={(e) => onToggle(item.id, e.target.checked)}
          />
          <span>Select</span>
        </label>
        <select
          aria-label="Change status"
          value={item.status}
          onChange={(e) => onStatus(item, e.target.value)}
        >
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button
          className="btn small"
          type="button"
          onClick={() => onView(item)}
        >
          View details
        </button>
        <button
          className="btn small danger"
          type="button"
          onClick={() => onDelete(item)}
        >
          Delete
        </button>
      </div>

      {/* Admin notes are saved to the same row in the Sheet. */}
      <div className="notes-row">
        <b>Admin notes</b>
        <textarea
          rows={3}
          value={notes}
          aria-label="Admin notes"
          onChange={(e) => setNotes(e.target.value)}
        />
        <button
          className="btn small ghost"
          type="button"
          disabled={saving}
          onClick={handleSaveNotes}
        >
          {saving ? "Saving…" : "Save notes"}
        </button>
      </div>
    </article>
  );
}

function EnquiryDetail({
  item,
  note,
  linkedOrder,
  onClose,
  onStatus,
  onDelete,
  onOpenOrder,
}) {
  const rows = [
    ["Submitted", fmtDateTime(item.timestamp)],
    ["Phone", item.phone],
    ["Email", item.email],
    ["Preferred contact", item.contact],
    ["Event type", item.eventType],
    ["Event date", fmtEventDate(item.date)],
    ["Indoor or outdoor", item.eventSetting],
    ["Event address", item.eventAddress],
    ["ZIP code", item.eventZip],
    ["Location / ZIP (older enquiry)", item.location],
    ["Theme", item.theme],
    ["Preferred colours", item.colours],
    ["Budget", item.budget],
    ["Services", item.services],
    ["Notes", item.notes],
    ["Admin notes", item.adminNotes],
    ["Consent given", item.consent],
    ["Enquiry ID", item.id],
  ];

  return (
    <Modal onClose={onClose} note={note}>
      <div className="eyebrow">{item.eventType || "Enquiry"}</div>
      <h2 style={{ fontSize: 34 }}>{item.name || "No name"}</h2>

      <dl>
        {rows.map(([label, value]) => (
          <Fragment key={label}>
            <dt>{label}</dt>
            <dd>{value || "—"}</dd>
          </Fragment>
        ))}
      </dl>

      <h3>Status</h3>
      <div className="status-row">
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            className={"btn small" + (s === item.status ? " on" : " ghost")}
            onClick={() => onStatus(item, s)}
          >
            {s}
          </button>
        ))}
      </div>

      {item.status === "Confirmed" && linkedOrder && (
        <button
          type="button"
          className="btn small ghost"
          style={{ marginTop: 14 }}
          onClick={() => onOpenOrder(linkedOrder)}
        >
          Open this confirmed order
        </button>
      )}

      <button
        type="button"
        className="btn small danger"
        style={{ marginTop: 14 }}
        onClick={() => onDelete(item)}
      >
        Delete this enquiry
      </button>

      <div className="hint" style={{ marginTop: 14 }}>
        Photos from the customer are not saved by the enquiry form yet. Once an
        enquiry is Confirmed, you can add your own photos and invoices in
        Confirmed orders.
      </div>
    </Modal>
  );
}

/* ---------- Order cards and pop-up ---------- */

function OrderCard({ order, onOpen }) {
  const files = order.files || [];
  const count = (kind) => files.filter((f) => f.kind === kind).length;
  const invoice =
    (order.invoiceNumber || "No invoice number") +
    (order.invoiceSentOn
      ? " · sent " + fmtEventDate(order.invoiceSentOn)
      : " · not sent yet");

  return (
    <article className="card">
      <div className="card-head">
        <h3>{order.name || "No name"}</h3>
        <span className={`badge ${orderClass(order.orderStatus)}`}>
          {order.orderStatus || "—"}
        </span>
      </div>

      <MetaLine
        label="Event"
        value={`${order.eventType || "—"} · ${fmtEventDate(order.eventDate)}`}
      />
      <MetaLine
        label="Completed"
        value={order.completedOn ? fmtEventDate(order.completedOn) : "Not yet"}
      />
      <MetaLine label="Invoice" value={invoice} />
      <MetaLine label="Amount" value={order.invoiceAmount} />
      <div className="meta">
        <b>Payment: </b>
        <span className={`badge ${payClass(order.paymentStatus)}`}>
          {order.paymentStatus || "Unpaid"}
        </span>
      </div>
      <MetaLine
        label="Files"
        value={`${count("image")} photo(s), ${count("invoice")} invoice file(s)`}
      />

      <div className="card-actions">
        <button
          className="btn small"
          type="button"
          onClick={() => onOpen(order)}
        >
          Open order
        </button>
      </div>
    </article>
  );
}

function OrderDetail({
  token,
  order,
  note,
  onClose,
  onSave,
  onUpload,
  onRemoveFile,
  onOpenFile,
}) {
  const [form, setForm] = useState({
    orderStatus: order.orderStatus || "Confirmed",
    completedOn: order.completedOn || "",
    invoiceNumber: order.invoiceNumber || "",
    invoiceSentOn: order.invoiceSentOn || "",
    invoiceAmount: order.invoiceAmount || "",
    paymentStatus: order.paymentStatus || "Unpaid",
    orderNotes: order.orderNotes || "",
  });
  const [saving, setSaving] = useState(false);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    onSave(order, {
      ...form,
      invoiceNumber: form.invoiceNumber.trim(),
      invoiceAmount: form.invoiceAmount.trim(),
      orderNotes: form.orderNotes.trim(),
    }).finally(() => setSaving(false));
  }

  const files = order.files || [];
  const photos = files.filter((f) => f.kind === "image");
  const invoices = files.filter((f) => f.kind === "invoice");

  const rows = [
    ["Order status", order.orderStatus],
    ["Event type", order.eventType],
    ["Event date", fmtEventDate(order.eventDate)],
    ["Phone", order.phone],
    ["Email", order.email],
    ["Preferred contact", order.contact],
    ["Location / ZIP", order.location],
    ["Theme", order.theme],
    ["Preferred colours", order.colours],
    ["Budget", order.budget],
    ["Services", order.services],
    ["Enquiry notes", order.enquiryNotes],
    ["Enquiry ID", order.enquiryId],
  ];

  return (
    <Modal onClose={onClose} note={note}>
      <div className="eyebrow">Order {order.id || ""}</div>
      <h2 style={{ fontSize: 34 }}>{order.name || "No name"}</h2>

      <dl>
        {rows.map(([label, value]) => (
          <Fragment key={label}>
            <dt>{label}</dt>
            <dd>{value || "—"}</dd>
          </Fragment>
        ))}
      </dl>

      <h3 className="section-title">Completion and invoice</h3>
      <form className="order-form" onSubmit={handleSubmit}>
        <Field label="Order status">
          <select
            value={form.orderStatus}
            onChange={(e) => update("orderStatus", e.target.value)}
          >
            {ORDER_STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Completed on">
          <input
            type="date"
            value={form.completedOn}
            onChange={(e) => update("completedOn", e.target.value)}
          />
        </Field>
        <Field label="Invoice number">
          <input
            value={form.invoiceNumber}
            onChange={(e) => update("invoiceNumber", e.target.value)}
          />
        </Field>
        <Field label="Invoice sent on">
          <input
            type="date"
            value={form.invoiceSentOn}
            onChange={(e) => update("invoiceSentOn", e.target.value)}
          />
        </Field>
        <Field label="Invoice amount">
          <input
            value={form.invoiceAmount}
            placeholder="e.g. $850"
            onChange={(e) => update("invoiceAmount", e.target.value)}
          />
        </Field>
        <Field label="Payment status">
          <select
            value={form.paymentStatus}
            onChange={(e) => update("paymentStatus", e.target.value)}
          >
            {PAYMENT_STATUSES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </Field>
        <Field label="Order notes" wide>
          <textarea
            rows={3}
            value={form.orderNotes}
            onChange={(e) => update("orderNotes", e.target.value)}
          />
        </Field>
        <button className="btn" type="submit" disabled={saving}>
          {saving ? "Saving…" : "Save order details"}
        </button>
      </form>

      <h3 className="section-title">Photos</h3>
      <p className="hint">
        Venue, set-up and finished decor photos. Photos are resized
        automatically.
      </p>
      <FileBox
        token={token}
        files={photos}
        onOpen={onOpenFile}
        onRemove={(f) => onRemoveFile(order, f)}
      />
      <UploadButton
        label="Add photos"
        accept="image/*"
        onFiles={(list) => onUpload(order, "image", list)}
      />

      <h3 className="section-title">Invoices sent</h3>
      <p className="hint">
        A copy of each invoice you sent: a PDF, or a photo of the paper. Up to 5
        MB per file.
      </p>
      <FileBox
        token={token}
        files={invoices}
        onOpen={onOpenFile}
        onRemove={(f) => onRemoveFile(order, f)}
      />
      <UploadButton
        label="Add invoice"
        accept="application/pdf,image/*"
        onFiles={(list) => onUpload(order, "invoice", list)}
      />
    </Modal>
  );
}

function FileBox({ token, files, onOpen, onRemove }) {
  if (!files.length) return <div className="hint">Nothing added yet.</div>;
  return (
    <div className="files">
      {files.map((f) => (
        <FileTile
          key={f.id}
          token={token}
          file={f}
          onOpen={onOpen}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}

// One saved photo or PDF, with Open and Remove buttons.
function FileTile({ token, file, onOpen, onRemove }) {
  const [src, setSrc] = useState("");
  const isImage = /^image\//.test(file.mime || "");

  useEffect(() => {
    if (!isImage) return;
    let alive = true;
    getFile(token, file.id).then((res) => {
      if (
        alive &&
        res.ok &&
        /^data:image\/(jpeg|png|webp);base64,/.test(res.dataUrl || "")
      ) {
        setSrc(res.dataUrl);
      }
    });
    return () => {
      alive = false;
    };
  }, [token, file.id, isImage]);

  return (
    <div className="thumb">
      {isImage ? (
        <img src={src} alt={file.name || "Photo"} />
      ) : (
        <div className="pdf-tile">PDF</div>
      )}
      <div>{file.name || "File"}</div>
      <div className="thumb-actions">
        <button
          className="btn small"
          type="button"
          onClick={() => onOpen(file)}
        >
          Open
        </button>
        <button
          className="btn small ghost"
          type="button"
          onClick={() => onRemove(file)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

// A button that opens the file picker. Choosing files passes them to onFiles.
function UploadButton({ label, accept, onFiles }) {
  return (
    <label
      className="btn ghost small file-btn"
      style={{ display: "inline-block" }}
    >
      {label}
      <input
        type="file"
        accept={accept}
        multiple
        style={{ display: "none" }}
        onChange={(e) => {
          if (e.target.files && e.target.files.length) onFiles(e.target.files);
          e.target.value = "";
        }}
      />
    </label>
  );
}

/* ---------- Small shared pieces ---------- */

function MetaLine({ label, value }) {
  return (
    <div className="meta">
      <b>{label}: </b>
      {value || "—"}
    </div>
  );
}

function Field({ label, wide, children }) {
  return (
    <label className={"field" + (wide ? " wide" : "")}>
      <span>{label}</span>
      {children}
    </label>
  );
}

// The pop-up window. Closes on the × button, a click outside it, or the Escape key.
function Modal({ onClose, note, children }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet">
        <button
          className="x"
          type="button"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>
        {note && <div className="notice modal-note">{note}</div>}
        {children}
      </div>
    </div>
  );
}
