import { useState, useEffect } from "react";
import { supabase } from "./supabase";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
* { box-sizing: border-box; }
body { margin: 0; font-family: 'Plus Jakarta Sans', sans-serif; background: #eef0ea; }
.admin-layout { display: flex; min-height: 100vh; }
.sidebar { width: 260px; background: #0f2e2b; color: white; padding: 28px 20px; position: fixed; top: 0; bottom: 0; left: 0; }
.sidebar .logo { font-size: 24px; font-weight: 800; }
.sidebar .logo span { color: #e0ad59; }
.sidebar small { color: #9bb3af; font-size: 11px; letter-spacing: 2px; font-weight: 700; }
.side-btn { width: 100%; text-align: left; background: transparent; color: #d0e0da; border: 0; padding: 13px 14px; border-radius: 12px; font-weight: 700; font-size: 14px; cursor: pointer; margin-top: 6px; }
.side-btn.active { background: #e0ad59; color: #0f2e2b; }
.side-btn:hover { background: rgba(255,255,255,0.1); }
.main { flex: 1; margin-left: 260px; padding: 28px; }
.topbar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
.topbar h1 { margin: 0; font-size: 28px; color: #0f2e2b; }
.topbar p { margin: 4px 0 0; color: #666; font-weight: 600; }
.refresh { background: #0f2e2b; color: white; border: 0; padding: 12px 20px; border-radius: 12px; font-weight: 800; cursor: pointer; }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin: 24px 0; }
.stat { background: white; border-radius: 20px; padding: 20px; box-shadow: 0 8px 25px rgba(0,0,0,0.06); border: 1px solid #e2e2da; }
.stat small { color: #777; font-weight: 700; font-size: 12px; letter-spacing: 1px; }
.stat b { display: block; font-size: 32px; margin-top: 8px; color: #0f2e2b; }
.stat span { font-size: 12px; color: #0a7a4a; font-weight: 800; }
.stat.gold { background: linear-gradient(135deg, #e0ad59, #d49b40); }
.stat.gold b, .stat.gold small, .stat.gold span { color: #1a2e2b; }
.filters { display: flex; gap: 8px; flex-wrap: wrap; margin: 20px 0; }
.chip { padding: 9px 18px; border-radius: 30px; border: 2px solid #0f2e2b; background: white; font-weight: 800; cursor: pointer; }
.chip.active { background: #0f2e2b; color: white; }
.card { background: white; border-radius: 20px; padding: 20px; margin-bottom: 14px; box-shadow: 0 8px 25px rgba(0,0,0,0.05); border: 1px solid #e2e2da; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.card h3 { margin: 0; font-size: 17px; color: #0f2e2b; }
.card p { margin: 6px 0; color: #555; font-size: 13.5px; font-weight: 600; }
.badge { padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 800; }
.badge.Pending { background: #fff4df; color: #7a4d00; }
.badge.Confirmed { background: #d9efec; color: #0f2e2b; }
.badge.Done { background: #d4edda; color: #14532d; }
.btn { padding: 9px 14px; border: 0; border-radius: 10px; font-weight: 800; cursor: pointer; font-size: 13px; }
.btn.confirm { background: #0f2e2b; color: white; }
.btn.done { background: #e0ad59; color: #1a2e2b; }
.btn.del { background: #ffe2e2; color: #b00; }
.btn.wa { background: #25D366; color: white; text-decoration: none; display: inline-block; }
@media (max-width: 800px) { .sidebar { display: none; } .main { margin-left: 0; } .stats { grid-template-columns: 1fr 1fr; } }
`;

export default function Admin() {
  const [bookings, setBookings] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [tab, setTab] = useState("bookings");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const { data: b } = await supabase.from("customer_bookings").select("*").order("created_at", { ascending: false });
    const { data: d } = await supabase.from("transfer_requests").select("*").order("created_at", { ascending: false });
    setBookings(b || []);
    setDrivers(d || []);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function updateStatus(id, status) {
    await supabase.from("customer_bookings").update({ status }).eq("id", id);
    load();
  }
  async function deleteBooking(id) {
    if (!confirm("Delete this booking?")) return;
    await supabase.from("customer_bookings").delete().eq("id", id);
    load();
  }

  const filtered = filter === "All" ? bookings : bookings.filter(x => x.status === filter);
  const revenue = bookings.reduce((s, x) => s + (x.price || 0), 0);
  const pending = bookings.filter(x => x.status === "Pending").length;

  return (
    <div><style>{css}</style>
      <div className="admin-layout">
        <aside className="sidebar">
          <div className="logo">GO <span>TRANSFER</span></div>
          <small>ADMIN • AGADIR</small>
          <div style={{ marginTop: 30 }}>
            <button className={`side-btn ${tab === "bookings" ? "active" : ""}`} onClick={() => setTab("bookings")}>📋 Bookings • {bookings.length}</button>
            <button className={`side-btn ${tab === "drivers" ? "active" : ""}`} onClick={() => setTab("drivers")}>🧑‍✈️ Drivers • {drivers.length}</button>
            <button className="side-btn" onClick={() => window.open("/", "_blank")}>🌍 View Website ↗</button>
            <button className="side-btn" onClick={() => window.open("https://wa.me/212695205007", "_blank")}>💬 WhatsApp</button>
          </div>
          <div style={{ position: "absolute", bottom: 20, left: 20, right: 20, background: "rgba(255,255,255,0.08)", padding: 14, borderRadius: 14 }}>
            <b style={{ fontSize: 13 }}>🔥 Today: {pending} Pending</b>
            <p style={{ fontSize: 12, color: "#c8d8d3", margin: "6px 0 0" }}>Reply fast on WhatsApp to confirm bookings.</p>
          </div>
        </aside>

        <main className="main">
          <div className="topbar">
            <div><h1>{tab === "bookings" ? "Bookings Dashboard" : "Drivers Requests"}</h1><p>{new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} • Agadir, Morocco</p></div>
            <button className="refresh" onClick={load}>🔄 Refresh</button>
          </div>

          <div className="stats">
            <div className="stat"><small>TOTAL BOOKINGS</small><b>{bookings.length}</b><span>↗ All time</span></div>
            <div className="stat"><small>PENDING</small><b>{pending}</b><span>Need action</span></div>
            <div className="stat gold"><small>TOTAL REVENUE</small><b>{revenue} MAD</b><span>💰 Go Transfer</span></div>
            <div className="stat"><small>DRIVERS</small><b>{drivers.length}</b><span>Join requests</span></div>
          </div>

          {tab === "bookings" && <>
            <div className="filters">{["All", "Pending", "Confirmed", "Done"].map(f => <button key={f} className={`chip ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>{f}</button>)}</div>
            {loading && <p>Loading...</p>}
            {filtered.map(b => (
              <div className="card" key={b.id}>
                <div style={{ flex: 1, minWidth: 260 }}>
                  <h3>{b.customer_name} • {b.pickup} → {b.destination}</h3>
                  <p>📞 {b.phone} • ✉️ {b.email || "-"} • 📅 {b.travel_date} • 🕐 {b.pickup_time}</p>
                  <p>👥 {b.passengers} passengers • 🧳 {b.bags} bags • ✈️ {b.flight_number || "-"}</p>
                  <p>💳 {b.payment_method} • <b style={{ color: "#8a5c00" }}>{b.price} MAD</b></p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span className={`badge ${b.status}`}>{b.status}</span>
                  <div style={{ display: "flex", gap: 6, marginTop: 12, flexWrap: "wrap", justifyContent: "flex-end" }}>
                    <button className="btn confirm" onClick={() => updateStatus(b.id, "Confirmed")}>Confirm</button>
                    <button className="btn done" onClick={() => updateStatus(b.id, "Done")}>Done ✓</button>
                    <a className="btn wa" href={`https://wa.me/${String(b.phone).replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer}>WhatsApp</a>
                    <button className="btn del" onClick={() => deleteBooking(b.id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
            {filtered.length === 0 && !loading && <p>No bookings in this filter.</p>}
          </>}

          {tab === "drivers" && <>
            {drivers.map(d => (
              <div className="card" key={d.id}>
                <div><h3>{d.full_name} • {d.phone}</h3><p>✉️ {d.email || "-"} • Status: {d.status}</p><p>🚐 {d.details?.vehicle_model} • 🔢 {d.details?.vehicle_plate} • 🪪 {d.details?.license_number}</p></div>
                <a className="btn wa" href={`https://wa.me/${String(d.phone).replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer}>WhatsApp Driver</a>
              </div>
            ))}
            {drivers.length === 0 && <p>No driver requests yet.</p>}
          </>}
        </main>
      </div>
    </div>
  );
}