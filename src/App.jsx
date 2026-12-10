import Admin from "./Admin";

export default function App() {
  if (window.location.pathname === "/admin") {
    return <Admin />;
  }

  return (
    <div style={{ fontFamily: "sans-serif", background: "#eef0ea", minHeight: "100vh", padding: 20 }}>
      <div style={{ maxWidth: 900, margin: "0 auto", background: "white", borderRadius: 20, padding: 30 }}>
        <h1 style={{ color: "#0f2e2b", fontSize: 40, margin: 0 }}>GO <span style={{ color: "#e0ad59" }}>TRANSFER</span></h1>
        <p style={{ fontSize: 18 }}>Private Transfer in Agadir - Airport, Hotel, City</p>
        <p>Simple - Rapide - Securise</p>
        <a href="/admin" style={{ display: "inline-block", marginTop: 10, background: "#0f2e2b", color: "white", padding: "12px 20px", borderRadius: 12, textDecoration: "none", fontWeight: 800 }}>Go to Admin Dashboard</a>
        <div style={{ marginTop: 30, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          <div style={{ background: "#f5f5f5", padding: 16, borderRadius: 12 }}><b>Airport</b><p>Agadir Airport to Hotel</p></div>
          <div style={{ background: "#f5f5f5", padding: 16, borderRadius: 12 }}><b>City</b><p>Agadir - Taghazout</p></div>
          <div style={{ background: "#f5f5f5", padding: 16, borderRadius: 12 }}><b>VIP</b><p>Comfort & Premium</p></div>
        </div>
        <p style={{ marginTop: 30 }}>WhatsApp: +212 600 000 000</p>
      </div>
    </div>
  );
}