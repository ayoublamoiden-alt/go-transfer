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
const TEXT_DARK = "#0A0F1E";

const DESTINATIONS = ["Agadir","Marrakech","Casablanca","Essaouira","Aéroport Agadir","Taghazout","Taroudant","Imsouane","Tiznit","Ouarzazate","Agadir Centre"];

const COORDS = {
  "Agadir": [30.4278, -9.5981], "Marrakech": [31.6258, -8.0082], "Casablanca": [33.5731, -7.5898],
  "Essaouira": [31.5085, -9.7595], "Aéroport Agadir": [30.325, -9.4131], "Taghazout": [30.543, -9.708],
  "Taroudant": [30.47, -8.877], "Imsouane": [30.84, -9.82], "Tiznit": [29.698, -9.731],
  "Ouarzazate": [30.9335, -6.937], "Agadir Centre": [30.42, -9.60]
};

const DEST_EMOJI = { "Agadir": "🏖️", "Marrakech": "🕌", "Casablanca": "🏙️", "Essaouira": "🌊", "Aéroport Agadir": "✈️", "Taghazout": "🏄", "Taroudant": "🏰", "Imsouane": "🏄", "Tiznit": "🏜️", "Ouarzazate": "🎬", "Agadir Centre": "📍" };

function MapView({ pickup, dropoff, mapFull, setMapFull }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);
  useEffect(() => {
    if (mapRef.current && !mapInstance.current) {
      const map = L.map(mapRef.current).setView([30.4278, -9.5981], 7);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(map);
      mapInstance.current = map;
    }
    const map = mapInstance.current;
    if (!map) return;
    markersRef.current.forEach(m => map.removeLayer(m));
    markersRef.current = [];
    [pickup, dropoff].forEach(city => {
      const c = COORDS[city];
      if (c) markersRef.current.push(L.marker(c).addTo(map).bindPopup(city));
    });
    if (COORDS[pickup] && COORDS[dropoff]) map.fitBounds([COORDS[pickup], COORDS[dropoff]], { padding: [40, 40] });
    setTimeout(() => map.invalidateSize(), 200);
  }, [pickup, dropoff, mapFull]);
  return (
    <div onTouchStart={() => setMapFull(true)} onTouchEnd={() => setMapFull(false)} onMouseDown={() => setMapFull(true)} onMouseUp={() => setMapFull(false)} style={{ height: mapFull ? "100vh" : "280px", width: "100%", borderRadius: mapFull ? "0px" : "16px", border: "2px solid #F5E6D0", position: mapFull ? "fixed" : "relative", top: mapFull ? 0 : "auto", left: mapFull ? 0 : "auto", zIndex: mapFull ? 9999 : 1, background: "white", overflow: "hidden", touchAction: "none" }}>
      <div ref={mapRef} style={{ height: "100%", width: "100%" }} />
      {mapFull && <div style={{ position: "absolute", top: 12, left: 12, zIndex: 10000, background: "black", color: "white", padding: "8px 12px", borderRadius: 20, fontSize: 13, fontWeight: 800 }}>🗺️ Full Screen - حيد صبعك باش ترجع</div>}
      {!mapFull && <div style={{ position: "absolute", bottom: 10, left: 10, background: "white", color: TEXT_DARK, padding: "6px 10px", borderRadius: 12, fontSize: 12, fontWeight: 800, boxShadow: "0 2px 10px rgba(0,0,0,0.2)" }}>📍 {pickup} → 📍 {dropoff} - بقى ضاغط باش تكبر</div>}
    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mapFull, setMapFull] = useState(false);
  const [mode, setMode] = useState("client");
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
  const [bookings, setBookings] = useState([]);
  const [driverPaid, setDriverPaid] = useState({});
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => { const t = setTimeout(() => setShowSplash(false), 3200); return () => clearTimeout(t); }, []);

  useEffect(() => {
    const handler = (e) => { e.preventDefault(); setInstallPrompt(e); };
    window.addEventListener("beforeinstallprompt", handler);
    window.addEventListener("appinstalled", () => { setIsInstalled(true); setInstallPrompt(null); });
    if (window.matchMedia("(display-mode: standalone)").matches) setIsInstalled(true);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  async function handleInstall() {
    if (!installPrompt) { alert("Pour installer:\n- iPhone: Partager → Ajouter à l'écran d'accueil\n- Android Chrome: Menu ⋮ → Installer l'application"); return; }
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === "accepted") setIsInstalled(true);
    setInstallPrompt(null);
  }

  async function loadBookings() {
    const { data } = await supabase.from("customer_bookings").select("*").order("created_at", { ascending: false });
    if (data) setBookings(data);
  }
  useEffect(() => { if (mode === "driver") loadBookings(); }, [mode]);

  const T = {
    fr: { title: "Go Transfer 🚕", subtitle: "Agadir • Marrakech • Aéroport", from: "Départ", to: "Destination", name: "Nom complet", phone: "Téléphone / WhatsApp", date: "Date", time: "Heure", pass: "Passagers", pay: "Paiement", book: "Réserver Maintenant", price: "Prix estimé", success: "✅ Réservation envoyée !", client: "👤 Client", driver: "🚕 Chauffeur", driverTitle: "Commandes en attente", commission: "Commission 15% à payer avant d'accepter", payCommission: "💳 Payer 15% et Accepter", paid: "✅ Payé - Accepté", noOrder: "Aucune commande", install: "📲 Installer l'App", installed: "✅ App Installée", destTitle: "🌍 Nos Destinations", menuHome: "🏠 Accueil", menuDriver: "🚕 Mode Chauffeur", menuInstall: "📲 Installer l'App", menuContact: "📞 Contact", menuClose: "❌ Fermer" },
    ar: { title: "Go Transfer 🚕", subtitle: "أكادير • مراكش • المطار", from: "منين", to: "فين", name: "السمية الكاملة", phone: "التيليفون / واتساب", date: "التاريخ", time: "الوقت", pass: "عدد الناس", pay: "الخلاص", book: "حجز دابا", price: "الثمن المتوقع", success: "✅ صيفطنا الحجز !", client: "👤 زبون", driver: "🚕 شيفور", driverTitle: "الطلبيات في الانتظار", commission: "خلص 15% قبل ما تقبل", payCommission: "💳 خلص 15% و قبل", paid: "✅ تخلص - مقبول", noOrder: "حتى طلبية ما كاينة", install: "📲 نزل التطبيق", installed: "✅ التطبيق منصب", destTitle: "🌍 الوجهات ديالنا", menuHome: "🏠 الرئيسية", menuDriver: "🚕 مود الشيفور", menuInstall: "📲 نزل التطبيق", menuContact: "📞 تواصل", menuClose: "❌ سد" },
    en: { title: "Go Transfer 🚕", subtitle: "Agadir • Marrakech • Airport", from: "Pickup", to: "Dropoff", name: "Full name", phone: "Phone / WhatsApp", date: "Date", time: "Time", pass: "Passengers", pay: "Payment", book: "Book Now", price: "Estimated Price", success: "✅ Booking sent !", client: "👤 Client", driver: "🚕 Driver", driverTitle: "Pending Orders", commission: "Pay 15% commission before accepting", payCommission: "💳 Pay 15% & Accept", paid: "✅ Paid - Accepted", noOrder: "No orders", install: "📲 Install App", installed: "✅ App Installed", destTitle: "🌍 Our Destinations", menuHome: "🏠 Home", menuDriver: "🚕 Driver Mode", menuInstall: "📲 Install App", menuContact: "📞 Contact", menuClose: "❌ Close" }
  }[lang];

  const PRICES = { "Agadir-Marrakech": 650, "Marrakech-Agadir": 650, "Agadir-Aéroport Agadir": 150, "Aéroport Agadir-Agadir": 150, "Agadir-Taghazout": 200, "Taghazout-Agadir": 200, "Agadir-Essaouira": 550, "Essaouira-Agadir": 550, "Agadir-Casablanca": 900, "Casablanca-Agadir": 900 };
  const price = PRICES[`${pickup}-${dropoff}`] || 400;

  async function handleBook(e) {
    e.preventDefault();
    if (!name || !phone || !travelDate) return alert("3amer ga3 les infos");
    setLoading(true);
    const { error } = await supabase.from("customer_bookings").insert([{ pickup, dropoff, name, phone, travel_date: travelDate, travel_time: travelTime, passengers: Number(passengers), price, payment_method: payment, status: "Pending" }]);
    setLoading(false);
    if (error) alert("Error: " + error.message);
    else setSuccess(true);
  }

  async function handlePayAndAccept(b) {
    const commission = Math.round(b.price * 0.15);
    const ok = window.confirm(`Commission: ${commission} MAD (15% de ${b.price} MAD)\nWach bghiti tkhallas daba?`);
    if (!ok) return;
    setDriverPaid(prev => ({ ...prev, [b.id]: true }));
    await supabase.from("customer_bookings").update({ status: "Accepted" }).eq("id", b.id);
    setBookings(prev => prev.map(x => x.id === b.id ? { ...x, status: "Accepted" } : x));
    alert("✅ Tkhallas 15% w t9eblat la commande !");
  }

  const inputStyle = { width: "100%", padding: 13, borderRadius: 12, border: "1.5px solid #E8DCC8", fontSize: 15, boxSizing: "border-box", background: "#FFFFFF", color: TEXT_DARK, fontWeight: 600 };
  const labelStyle = { fontSize: 13, fontWeight: 800, marginBottom: 5, display: "block", color: TEXT_DARK };
  const cityBtnStyle = (active) => ({ padding: "11px 15px", borderRadius: 20, border: active ? "2.5px solid #FF6B35" : "1.5px solid #E8DCC8", background: active ? "#FFF1E6" : "#FFFFFF", color: TEXT_DARK, fontWeight: 800, fontSize: 14, cursor: "pointer", boxShadow: active ? "0 4px 12px rgba(255,107,53,0.2)" : "0 1px 4px rgba(0,0,0,0.05)" });

  if (showSplash) {
    return (
      <div style={{ height: "100vh", background: "#0A0F1E", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "system-ui", overflow: "hidden", position: "relative" }}>
        <style>{`
          @keyframes drawLine { from { stroke-dashoffset: 800; } to { stroke-dashoffset: 0; } }
          @keyframes carMove { 0% { transform: translate(-10px, 18px); } 25% { transform: translate(10px, -25px); } 50% { transform: translate(35px, -45px); } 75% { transform: translate(55px, -20px); } 100% { transform: translate(58px, 8px); } }
          @keyframes pinDrop { 0% { transform: translateY(-30px); opacity: 0; } 70% { transform: translateY(4px); opacity: 1; } 100% { transform: translateY(0); opacity: 1; } }
          @keyframes fadeUp { 0% { transform: translateY(14px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
          @keyframes glow { 0%,100% { opacity: 0.5; } 50% { opacity: 1; } }
        `}</style>
        <div style={{ position: "absolute", top: 40, left: 20, fontSize: 12, color: "#FFD88A", opacity: 0.8 }}>✦</div>
        <div style={{ position: "absolute", top: 80, right: 30, fontSize: 18, color: "#00C2A8", animation: "glow 1.5s infinite" }}>✦</div>
        <div style={{ position: "relative", width: 240, height: 240 }}>
          <svg width="240" height="240" viewBox="0 0 240 240" fill="none">
            <defs><linearGradient id="gGrad" x1="0" y1="0" x2="240" y2="240"><stop offset="0%" stopColor="#FF6B35" /><stop offset="35%" stopColor="#FFB627" /><stop offset="70%" stopColor="#00C2A8" /><stop offset="100%" stopColor="#2A4A6B" /></linearGradient></defs>
            <path d="M185 55 C 160 25, 110 18, 75 40 C 35 65, 30 120, 55 160 C 80 200, 140 215, 185 195" stroke="url(#gGrad)" strokeWidth="16" strokeLinecap="round" style={{ strokeDasharray: 800, animation: "drawLine 1.6s ease forwards" }} />
            <path d="M185 195 L 165 115 L 185 115" stroke="url(#gGrad)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 800, animation: "drawLine 1.6s 0.5s ease forwards" }} />
            <path d="M20 210 C 80 225, 170 225, 220 205" stroke="#FFFFFF22" strokeWidth="2" strokeDasharray="6 6" />
          </svg>
          <div style={{ position: "absolute", left: "50%", top: "50%", animation: "carMove 2.2s ease-in-out forwards", fontSize: 24 }}>🚕</div>
          <div style={{ position: "absolute", right: 8, bottom: 22, animation: "pinDrop 0.6s 1.8s both", fontSize: 42 }}>📍</div>
        </div>
        <div style={{ animation: "fadeUp 0.7s 1.2s both", textAlign: "center", marginTop: -10 }}>
          <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: 3, color: "white" }}>GO <span style={{ color: "#FF6B35" }}>TRANSFER</span></div>
          <div style={{ fontSize: 10, letterSpacing: 5, color: "#FFD88A", marginTop: 6 }}>— TOURIST TRANSPORT —</div>
          <div style={{ marginTop: 14, fontSize: 13, color: "#FFFFFFAA" }}>Agadir • Marrakech • Aéroport ✈️</div>
          <div style={{ marginTop: 12, width: 110, height: 5, borderRadius: 10, background: "#FFFFFF22", margin: "12px auto 0", overflow: "hidden" }}><div style={{ height: "100%", width: "100%", background: "linear-gradient(90deg,#FF6B35,#FFB627,#00C2A8)", borderRadius: 10, animation: "glow 1s infinite" }} /></div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "system-ui", background: BG, color: TEXT_DARK, minHeight: "100vh", paddingBottom: 30 }}>
      <div style={{ background: GRAD, padding: "22px 18px 26px", borderRadius: "0 0 28px 28px", color: "white" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 900, margin: "0 auto" }}>
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ fontSize: 26, background: "transparent", border: 0, color: "white", cursor: "pointer" }}>☰</button>
          <div style={{ flex: 1, marginLeft: 10 }}><div style={{ fontSize: 26, fontWeight: 900 }}>{T.title}</div><div style={{ fontSize: 13, opacity: 0.9 }}>{T.subtitle}</div></div>
          <div style={{ display: "flex", gap: 6, background: "white", padding: 3, borderRadius: 12 }}>
            {["fr", "ar", "en"].map(c => <button key={c} onClick={() => setLang(c)} style={{ padding: "6px 10px", borderRadius: 9, border: 0, background: lang === c ? DARK : "transparent", color: lang === c ? "white" : TEXT_DARK, fontWeight: 800, cursor: "pointer", textTransform: "uppercase", fontSize: 12 }}>{c}</button>)}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, maxWidth: 900, margin: "14px auto 0", background: "rgba(255,255,255,0.2)", padding: 4, borderRadius: 14 }}>
          <button onClick={() => setMode("client")} style={{ flex: 1, padding: 11, borderRadius: 10, border: 0, background: mode === "client" ? "white" : "transparent", color: mode === "client" ? TEXT_DARK : "white", fontWeight: 900, cursor: "pointer" }}>{T.client}</button>
          <button onClick={() => setMode("driver")} style={{ flex: 1, padding: 11, borderRadius: 10, border: 0, background: mode === "driver" ? "white" : "transparent", color: mode === "driver" ? TEXT_DARK : "white", fontWeight: 900, cursor: "pointer" }}>{T.driver}</button>
        </div>
        {!isInstalled && <button onClick={handleInstall} style={{ width: "100%", maxWidth: 900, margin: "12px auto 0", display: "block", background: "white", color: TEXT_DARK, padding: 12, border: 0, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>{T.install}</button>}
        {isInstalled && <div style={{ textAlign: "center", marginTop: 10, fontWeight: 800, fontSize: 13, color: "white" }}>{T.installed}</div>}
      </div>
      {menuOpen && (
        <div style={{ background: "white", margin: "12px 16px", borderRadius: 16, padding: 12, boxShadow: "0 4px 20px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", gap: 8, maxWidth: 900 }}>
          <button onClick={() => { setMode("client"); setMenuOpen(false); }} style={{ padding: 12, borderRadius: 10, border: 0, background: "#FFF4E6", color: TEXT_DARK, fontWeight: 800, textAlign: "left", cursor: "pointer" }}>{T.menuHome}</button>
          <button onClick={() => { setMode("driver"); setMenuOpen(false); }} style={{ padding: 12, borderRadius: 10, border: 0, background: "#E6F7F3", color: TEXT_DARK, fontWeight: 800, textAlign: "left", cursor: "pointer" }}>{T.menuDriver}</button>
          <button onClick={() => { handleInstall(); setMenuOpen(false); }} style={{ padding: 12, borderRadius: 10, border: 0, background: DARK, color: "white", fontWeight: 800, textAlign: "left", cursor: "pointer" }}>{T.menuInstall}</button>
          <button onClick={() => setMenuOpen(false)} style={{ padding: 12, borderRadius: 10, border: 0, background: "#F5F5F5", color: TEXT_DARK, fontWeight: 800, textAlign: "left", cursor: "pointer" }}>{T.menuContact}</button>
          <button onClick={() => setMenuOpen(false)} style={{ padding: 12, borderRadius: 10, border: 0, background: "#F5F5F5", color: TEXT_DARK, fontWeight: 800, textAlign: "left", cursor: "pointer" }}>{T.menuClose}</button>
        </div>
      )}
      <div style={{ maxWidth: 900, margin: "16px auto", padding: "0 16px", display: "flex", flexDirection: "column", gap: 16 }}>
        {mode === "client" && (
          <>
            <div style={{ background: CARD, borderRadius: 20, padding: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}><MapView pickup={pickup} dropoff={dropoff} mapFull={mapFull} setMapFull={setMapFull} /></div>
            <div style={{ background: CARD, borderRadius: 20, padding: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
              <h3 style={{ margin: "0 0 12px", color: TEXT_DARK }}>{T.destTitle}</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{DESTINATIONS.map(d => <button key={d} onClick={() => setDropoff(d)} style={cityBtnStyle(dropoff === d)}>{DEST_EMOJI[d]} {d}</button>)}</div>
            </div>
            <form onSubmit={handleBook} style={{ background: CARD, borderRadius: 20, padding: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", gap: 10 }}>
                <div style={{ flex: 1 }}><label style={labelStyle}>{T.from}</label><select value={pickup} onChange={e => setPickup(e.target.value)} style={inputStyle}>{DESTINATIONS.map(d => <option key={d} value={d} style={{ color: TEXT_DARK }}>{d}</option>)}</select></div>
                <div style={{ flex: 1 }}><label style={labelStyle}>{T.to}</label><select value={dropoff} onChange={e => setDropoff(e.target.value)} style={inputStyle}>{DESTINATIONS.map(d => <option key={d} value={d} style={{ color: TEXT_DARK }}>{d}</option>)}</select></div>
              </div>
              <div style={{ marginTop: 12 }}><label style={labelStyle}>{T.name}</label><input value={name} onChange={e => setName(e.target.value)} style={inputStyle} placeholder="Ahmed El Idrissi" /></div>
              <div style={{ marginTop: 12 }}><label style={labelStyle}>{T.phone}</label><input value={phone} onChange={e => setPhone(e.target.value)} style={inputStyle} placeholder="+212 6XX XX XX XX" /></div>
              <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                <div style={{ flex: 1 }}><label style={labelStyle}>{T.date}</label><input type="date" value={travelDate} onChange={e => setTravelDate(e.target.value)} style={inputStyle} /></div>
                <div style={{ flex: 1 }}><label style={labelStyle}>{T.time}</label><input type="time" value={travelTime} onChange={e => setTravelTime(e.target.value)} style={inputStyle} /></div>
                <div style={{ flex: 1 }}><label style={labelStyle}>{T.pass}</label><select value={passengers} onChange={e => setPassengers(e.target.value)} style={inputStyle}>{[1,2,3,4,5,6,7].map(n => <option key={n} value={n} style={{ color: TEXT_DARK }}>{n}</option>)}</select></div>
              </div>
              <div style={{ marginTop: 12 }}><label style={labelStyle}>{T.pay}</label><select value={payment} onChange={e => setPayment(e.target.value)} style={inputStyle}><option style={{ color: TEXT_DARK }}>Cash</option><option style={{ color: TEXT_DARK }}>WhatsApp</option></select></div>
              <div style={{ marginTop: 16, background: "#FFF4E6", padding: 14, borderRadius: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontWeight: 800, color: TEXT_DARK }}>{T.price}</span><b style={{ fontSize: 22, color: GOLD }}>{price} MAD</b></div>
              {success && <div style={{ marginTop: 12, background: "#E6F7F3", color: TEXT_DARK, padding: 12, borderRadius: 12, fontWeight: 800, textAlign: "center" }}>{T.success}</div>}
              <button type="submit" disabled={loading} style={{ width: "100%", marginTop: 14, background: DARK, color: "white", padding: 15, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 16, cursor: "pointer" }}>{loading ? "⏳..." : T.book}</button>
              {!isInstalled && <button type="button" onClick={handleInstall} style={{ width: "100%", marginTop: 10, background: TEAL, color: "white", padding: 13, border: 0, borderRadius: 14, fontWeight: 900, cursor: "pointer" }}>{T.install}</button>}
            </form>
          </>
        )}
        {mode === "driver" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3 style={{ margin: 0, color: TEXT_DARK }}>{T.driverTitle}</h3>
            {bookings.filter(b => b.status === "Pending").length === 0 && <div style={{ background: CARD, color: TEXT_DARK, padding: 20, borderRadius: 16, textAlign: "center" }}>{T.noOrder}</div>}
            {bookings.filter(b => b.status === "Pending").map(b => {
              const commission = Math.round(b.price * 0.15);
              const isPaid = driverPaid[b.id];
              return (
                <div key={b.id} style={{ background: CARD, borderRadius: 20, padding: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><b style={{ color: TEXT_DARK }}>{b.pickup} → {b.dropoff}</b><b style={{ color: GOLD }}>{b.price} MAD</b></div>
                  <div style={{ fontSize: 13, color: "#666", marginTop: 6 }}>👤 {b.name} • 📱 {b.phone} • 📅 {b.travel_date} 🕐 {b.travel_time} • 👥 {b.passengers}</div>
                  <div style={{ marginTop: 10, background: "#FFF4E6", color: TEXT_DARK, padding: 10, borderRadius: 12, fontSize: 13, fontWeight: 800 }}>💰 {T.commission}: <span style={{ color: GOLD }}>{commission} MAD</span></div>
                  <button onClick={() => handlePayAndAccept(b)} disabled={isPaid} style={{ width: "100%", marginTop: 10, background: isPaid ? TEAL : DARK, color: "white", padding: 13, border: 0, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>{isPaid ? T.paid : T.payCommission}</button>
                </div>
              );
            })}
            <button onClick={loadBookings} style={{ padding: 12, borderRadius: 12, border: 0, background: "white", color: TEXT_DARK, fontWeight: 800, cursor: "pointer" }}>🔄 Actualiser</button>
          </div>
        )}
      </div>
    </div>
  );
}
