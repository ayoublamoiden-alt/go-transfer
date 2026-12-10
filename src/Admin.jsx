import { useState, useEffect } from "react";
import { supabase } from "./supabase";

export default function Admin() {
  const [bookings, setBookings] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [tab, setTab] = useState("bookings");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const b = await supabase.from("customer_bookings").select("*").order("created_at", { ascending: false });
    const d = await supabase.from("transfer_requests").select("*").order("created_at", { ascending: false });
    setBookings(b.data || []);
    setDrivers(d.data || []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function updateStatus(id, status) {
    await supabase.from("customer_bookings").update({ status }).eq("id", id);
    load();
  }

  async function deleteBooking(id) {
    if (!window.confirm("Delete this booking?")) return;
    await supabase.from("customer_bookings").delete().eq("id", id);
    load();
  }

  const filtered = filter === "All" ? bookings : bookings.filter((x) => x.status === filter);
  const revenue = bookings.reduce((s, x) => s + (x.price || 0), 0);
  const pending = bookings.filter((x) => x.status === "Pending").length;

  const box = { background: "white", borderRadius: 16, padding: 18, flex: 1, minWidth: 140, boxShadow: "0 8px 20px rgba(0,0,0,0.06)" };
  const btn = { padding: "9px 14px", border: 0, borderRadius: 10, fontWeight: 800, cursor: "pointer", fontSize: 13 };

  return (
    <div style={{ fontFamily: "sans-serif", background: "#eef0ea", minHeight: "100vh", display: "flex" }}>
      <div style={{ width: 240, background: "#0f2e2b", color: "white", padding: 20 }}>
        <div style={{ fontSize: 24, fontWeight: 800 }}>GO <span style={{ color: "#e0ad59" }}>TRANSFER</span></div>
        <div style={{ fontSize: 11, color: "#9bb3af", letterSpacing: 2 }}>ADMIN - AGADIR</div>
        <button onClick={() => setTab("bookings")} style={{ width: "100%", marginTop: 30, padding: 12, borderRadius: 10, border: 0, background: tab === "bookings" ? "#e0ad59" : "transparent", color: tab === "bookings" ? "#0f2e2b" : "white", fontWeight: 800, textAlign: "left", cursor: "pointer" }}>Bookings - {bookings.length}</button>
        <button onClick={() => setTab("drivers")} style={{ width: "100%", marginTop: 8, padding: 12, borderRadius: 10, border: 0, background: tab === "drivers" ? "#e0ad59" : "transparent", color: tab === "drivers" ? "#0f2e2b" : "white", fontWeight: 800, textAlign: "left", cursor: "pointer" }}>Drivers - {drivers.length}</button>
        <a href="/" style={{ display: "block", marginTop: 20, color: "white" }}>View Website</a>
      </div>

      <div style={{ flex: 1, padding: 24 }}>
        <h1 style={{ margin: 0, color: "#0f2e2b" }}>{tab === "bookings" ? "Bookings Dashboard" : "Drivers Requests"}</h1>
        <button onClick={load} style={{ marginTop: 12, padding: "10px 18px", background: "#0f2e2b", color: "white", border: 0, borderRadius: 10, fontWeight: 800, cursor: "pointer" }}>Refresh</button>

        <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
          <div style={box}><small>Total Bookings</small><div style={{ fontSize: 28, fontWeight: 800 }}>{bookings.length}</div></div>
          <div style={box}><small>Pending</small><div style={{ fontSize: 28, fontWeight: 800 }}>{pending}</div></div>
          <div style={{ ...box, background: "#e0ad59" }}><small>Revenue</small><div style={{ fontSize: 28, fontWeight: 800 }}>{revenue} MAD</div></div>
          <div style={box}><small>Drivers</small><div style={{ fontSize: 28, fontWeight: 800 }}>{drivers.length}</div></div>
        </div>

        {tab === "bookings" && (
          <div>
            <div style={{ display: "flex", gap: 8, margin: "20px 0" }}>
              {["All", "Pending", "Confirmed", "Done"].map((f) => (
                <button key={f} onClick={() => setFilter(f)} style={{ padding: "8px 16px", borderRadius: 20, border: "2px solid #0f2e2b", background: filter === f ? "#0f2e2b" : "white", color: filter === f ? "white" : "black", fontWeight: 800, cursor: "pointer" }}>{f}</button>
              ))}
            </div>
            {loading && <p>Loading...</p>}
            {filtered.map((b) => (
              <div key={b.id} style={{ background: "white", borderRadius: 16, padding: 18, marginBottom: 12 }}>
                <b>{b.customer_name} - {b.pickup} to {b.destination}</b>
                <p>Phone: {b.phone} | Date: {b.travel_date} | Time: {b.pickup_time} | Status: {b.status}</p>
                <p>Passengers: {b.passengers} | Bags: {b.bags} | Price: {b.price} MAD | Payment: {b.payment_method}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button onClick={() => updateStatus(b.id, "Confirmed")} style={{ ...btn, background: "#0f2e2b", color: "white" }}>Confirm</button>
                  <button onClick={() => updateStatus(b.id, "Done")} style={{ ...btn, background: "#e0ad59" }}>Done</button>
                  <button onClick={() => deleteBooking(b.id)} style={{ ...btn, background: "#ffe2e2", color: "#b00" }}>Delete</button>
                </div>
              </div>
            ))}
            {filtered.length === 0 && !loading && <p>No bookings.</p>}
          </div>
        )}

        {tab === "drivers" && (
          <div style={{ marginTop: 20 }}>
            {drivers.map((d) => (
              <div key={d.id} style={{ background: "white", borderRadius: 16, padding: 18, marginBottom: 12 }}>
                <b>{d.full_name}</b> - {d.phone} - {d.email}
                <p>Vehicle: {d.details?.vehicle_model} | Plate: {d.details?.vehicle_plate}</p>
              </div>
            ))}
            {drivers.length === 0 && <p>No drivers yet.</p>}
          </div>
        )}
      </div>
    </div>
  );
}