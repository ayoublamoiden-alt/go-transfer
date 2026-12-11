import { useState, useEffect, useRef } from "react";
import { supabase } from "./supabase";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const DARK = "#0A0F1E";
const GOLD = "#FF6B35";
const TEAL = "#00C2A8";
const BG = "#FFF8EC";
const CARD = "#FFFFFF";
const GRAD = "linear-gradient(90deg,#FF6B35,#FFB627,#FFD88A,#00C2A8,#0A0F1E)";

function MapView({ pickup, dropoff }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    if (mapRef.current && !mapInstance.current) {
      const map = L.map(mapRef.current).setView([30.4278, -9.5981], 9);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap",
      }).addTo(map);
      mapInstance.current = map;
      L.marker([30.4278, -9.5981]).addTo(map).bindPopup("Agadir");
      L.marker([31.6258, -8.0082]).addTo(map).bindPopup("Marrakech");
    }
  }, []);

  return (
    <div>
      <div ref={mapRef} style={{ height: "300px", width: "100%", borderRadius: "16px", border: "2px solid #F5E6D0" }} />
      <div style={{ display: "flex", gap: 8, marginTop: 10, fontSize: 12, color: "#666" }}>
        <span>📍 {pickup || "Agadir"}</span>
        <span>→</span>
        <span>📍 {dropoff || "Marrakech"}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("fr");
  const [pickup, setPickup] = useState("Agadir");
  const [dropoff, setDropoff] = useState("Marrakech");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelTime, setTravelTime] = useState("10:00");
  const [passengers, setPassengers] = useState(2);
  const [payment, setPayment] = useState("Cash");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const T = {
    fr: { title: "Go Transfer 🚕", subtitle: "Agadir • Marrakech • Aéroport • Excursions", from: "Départ", to: "Destination", name: "Nom complet", phone: "Téléphone / WhatsApp", date: "Date", time: "Heure", pass: "Passagers", pay: "Paiement", book: "Réserver Maintenant", price: "Prix estimé", success: "✅ Réservation envoyée ! On va vous contacter sur WhatsApp." },
    ar: { title: "Go Transfer 🚕", subtitle: "أكادير • مراكش • المطار • الرحلات", from: "منين", to: "فين", name: "السمية الكاملة", phone: "التيليفون / واتساب", date: "التاريخ", time: "الوقت", pass: "عدد الناس", pay: "الخلاص", book: "حجز دابا", price: "الثمن المتوقع", success: "✅ صيفطنا الحجز ! غادي نعيطو ليك في واتساب." },
    en: { title: "Go Transfer 🚕", subtitle: "Agadir • Marrakech • Airport • Tours", from: "Pickup", to: "Dropoff", name: "Full name", phone: "Phone / WhatsApp", date: "Date", time: "Time", pass: "Passengers", pay: "Payment", book: "Book Now", price: "Estimated Price", success: "✅ Booking sent ! We will contact you on WhatsApp." }
  }[lang];

  const PRICES = {
    "Agadir-Marrakech": 650,
    "Marrakech-Agadir": 650,
    "Agadir-Aéroport": 150,
    "Aéroport-Agadir": 150,
    "Agadir-Taghazout": 200,
    "Taghazout-Agadir": 200,
  };

  const price = PRICES[`${pickup}-${dropoff}`] || 400;

  async function handleBook(e) {
    e.preventDefault();
    if (!name || !phone || !travelDate) return alert("3amer ga3 les infos");
    setLoading(true);
    const { error } = await supabase.from("customer_bookings").insert([{
      pickup, dropoff, name, phone,
      travel_date: travelDate, travel_time: travelTime,
      passengers: Number(passengers), price, payment_method: payment, status: "Pending"
    }]);
    setLoading(false);
    if (error) alert("Error: " + error.message);
    else setSuccess(true);
  }

  const inputStyle = { width: "100%", padding: 13, borderRadius: 12, border: "1px solid #F5E6D0", fontSize: 15, boxSizing: "border-box", background: "white" };
  const labelStyle = { fontSize: 13, fontWeight: 800, marginBottom: 5, display: "block", color: DARK };

  return (
    <div style={{ fontFamily: "system-ui", background: BG, color: DARK, minHeight: "100vh", paddingBottom: 30 }}>
      <div style={{ background: GRAD, padding: "22px 18px 26px", borderRadius: "0 0 28px 28px", color: "white" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 900, margin: "0 auto" }}>
          <div>
            <div style={{ fontSize: 26, fontWeight: 900 }}>{T.title}</div>
            <div style={{ fontSize: 13, opacity: 0.9 }}>{T.subtitle}</div>
          </div>
          <div style={{ display: "flex", gap: 6, background: "white", padding: 3, borderRadius: 12 }}>
            {["fr", "ar", "en"].map(c => (
              <button key={c} onClick={() => setLang(c)} style={{ padding: "6px 10px", borderRadius: 9, border: 0, background: lang === c ? DARK : "transparent", color: lang === c ? "white" : DARK, fontWeight: 800, cursor: "pointer", textTransform: "uppercase", fontSize: 12 }}>{c}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "16px auto", padding: "0 16px", display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ background: CARD, borderRadius: 20, padding: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
          <MapView pickup={pickup} dropoff={dropoff} />
        </div>

        <form onSubmit={handleBook} style={{ background: CARD, borderRadius: 20, padding: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>{T.from}</label>
              <select value={pickup} onChange={e => setPickup(e.target.value)} style={inputStyle}>
                <option>Agadir</option><option>Marrakech</option><option>Aéroport</option><option>Taghazout</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>{T.to}</label>
              <select value={dropoff} onChange={e => setDropoff(e.target.value)} style={inputStyle}>
                <option>Marrakech</option><option>Agadir</option><option>Aéroport</option><option>Taghazout</option>
              </select>
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <label style={labelStyle}>{T.name}</label>
            <input value={name} onChange={e => setName(e.target.value)} style={inputStyle} placeholder="Ahmed El Idrissi" />
          </div>
          <div style={{ marginTop: 12 }}>
            <label style={labelStyle}>{T.phone}</label>
            <input value={phone} onChange={e => setPhone(e.target.value)} style={inputStyle} placeholder="+212 6XX XX XX XX" />
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>{T.date}</label>
              <input type="date" value={travelDate} onChange={e => setTravelDate(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>{T.time}</label>
              <input type="time" value={travelTime} onChange={e => setTravelTime(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>{T.pass}</label>
              <select value={passengers} onChange={e => setPassengers(e.target.value)} style={inputStyle}>
                {[1,2,3,4,5,6,7].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <label style={labelStyle}>{T.pay}</label>
            <select value={payment} onChange={e => setPayment(e.target.value)} style={inputStyle}>
              <option>Cash</option><option>WhatsApp</option>
            </select>
          </div>

          <div style={{ marginTop: 16, background: "#FFF4E6", padding: 14, borderRadius: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontWeight: 800 }}>{T.price}</span>
            <b style={{ fontSize: 22, color: GOLD }}>{price} MAD</b>
          </div>

          {success && <div style={{ marginTop: 12, background: "#E6F7F3", color: "#0A0F1E", padding: 12, borderRadius: 12, fontWeight: 800, textAlign: "center" }}>{T.success}</div>}

          <button type="submit" disabled={loading} style={{ width: "100%", marginTop: 14, background: DARK, color: "white", padding: 15, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 16, cursor: "pointer" }}>
            {loading ? "⏳..." : T.book}
          </button>
        </form>
      </div>
    </div>
  );
}
