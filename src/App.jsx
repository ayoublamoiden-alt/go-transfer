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
      {!mapFull && <div style={{ position: "absolute", bottom: 10, left: 10, background: "white", padding: "6px 10px", borderRadius: 12, fontSize: 12, fontWeight: 800, boxShadow: "0 2px 10px rgba(0,0,0,0.2)" }}>📍 {pickup} → 📍 {dropoff} - بقى ضاغط باش تكبر</div>}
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

  useEffect(() => { const t = setTimeout(() => setShowSplash(false), 2800); return () => clearTimeout(t); }, []);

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

  const inputStyle = { width: "100%", padding: 13, borderRadius: 12, border: "1px solid #F5E6D0", fontSize: 15, boxSizing: "border-box", background: "white" };
  const labelStyle = { fontSize: 13, fontWeight: 800, marginBottom: 5, display: "block", color: DARK };

  if (showSplash) {
    return (
      <div style={{ height: "100vh", background: "#FFF8EC", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "system-ui", overflow: "hidden", position: "relative" }}>
        <style>{`@keyframes drawG { 0% { transform: scale(0.7) rotate(-10deg); opacity: 0; } 50% { transform: scale(1.05) rotate(2deg); opacity: 1; } 100% { transform: scale(1) rotate(0deg); opacity: 1; } } @keyframes fadeUp { 0% { transform: translateY(15px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } } @keyframes wave { 0% { transform: translateX(-20px); opacity: 0.3; } 50% { transform: translateX(20px); opacity: 0.8; } 100% { transform: translateX(-20px); opacity: 0.3; } } @keyframes pulsePin { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }`}</style>
        <div style={{ position: "absolute", top: "20%", left: "-20%", width: "140%", height: 120, background: "linear-gradient(90deg, rgba(0,194,168,0.18), rgba(255,107,53,0.18))", borderRadius: "50%", filter: "blur(10px)", animation: "wave 2.5s ease-in-out infinite" }} />
        <div style={{ animation: "drawG 1.2s ease forwards", position: "relative", textAlign: "center" }}>
          <div style={{ fontSize: 150, fontWeight: 900, lineHeight: 1, background: "linear-gradient(180deg,#FF6B35 0%, #FFB627 35%, #00C2A8 70%, #0A0F1E 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", filter: "drop-shadow(0 10px 20px rgba(255,107,53,0.3))" }}>G</div>
          <div style={{ position: "absolute", right: 10, bottom: 18, fontSize: 28, animation: "pulsePin 1s ease-in-out infinite" }}>📍</div>
        </div>
        <div style={{ animation: "fadeUp 0.8s 0.6s both", textAlign: "center", marginTop: 5 }}>
          <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: 2, color: DARK }}>GO TRANSFER</div>
          <div style={{ fontSize: 11, letterSpacing: 4, color: "#888", marginTop: 4 }}>— TOURIST TRANSPORT —</div>
          <div style={{ marginTop: 14, fontSize: 13, color: "#888" }}>Agadir • Marrakech • Aéroport</div>
        </div>
        <div style={{ position: "absolute", bottom: 30, display: "flex", gap: 6 }}><div style={{ width: 30, height: 5, borderRadius: 10, background: GOLD }} /><div style={{ width: 12, height: 5, borderRadius: 10, background: "#FFD88A" }} /><div style={{ width: 12, height: 5, borderRadius: 10, background: TEAL }} /></div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "system-ui", background: BG, color: DARK, minHeight: "100vh", paddingBottom: 30 }}>
      <div style={{ background: GRAD, padding: "22px 18px 26px", borderRadius: "0 0 28px 28px", color: "white" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 900, margin: "0 auto" }}>
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ fontSize: 26, background: "transparent", border: 0, color: "white", cursor: "pointer" }}>☰</button>
          <div style={{ flex: 1, marginLeft: 10 }}><div style={{ fontSize: 26, fontWeight: 900 }}>{T.title}</div><div style={{ fontSize: 13, opacity: 0.9 }}>{T.subtitle}</div></div>
          <div style={{ display: "flex", gap: 6, background: "white", padding: 3, borderRadius: 12 }}>
            {["fr", "ar", "en"].map(c => <button key={c} onClick={() => setLang(c)} style={{ padding: "6px 10px", borderRadius: 9, border: 0, background: lang === c ? DARK : "transparent", color: lang === c ? "white" : DARK, fontWeight: 800, cursor: "pointer", textTransform: "uppercase", fontSize: 12 }}>{c}</button>)}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, maxWidth: 900, margin: "14px auto 0", background: "rgba(255,255,255,0.2)", padding: 4, borderRadius: 14 }}>
          <button onClick={() => setMode("client")} style={{ flex: 1, padding: 11, borderRadius: 10, border: 0, background: mode === "client" ? "white" : "transparent", color: mode === "client" ? DARK : "white", fontWeight: 900, cursor: "pointer" }}>{T.client}</button>
          <button onClick={() => setMode("driver")} style={{ flex: 1, padding: 11, borderRadius: 10, border: 0, background: mode === "driver" ? "white" : "transparent", color: mode === "driver" ? DARK : "white", fontWeight: 900, cursor: "pointer" }}>{T.driver}</button>
        </div>
        {!isInstalled && <button onClick={handleInstall} style={{ width: "100%", maxWidth: 900, margin: "12px auto 0", display: "block", background: "white", color: DARK, padding: 12, border: 0, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>{T.install}</button>}
        {isInstalled && <div style={{ textAlign: "center", marginTop: 10, fontWeight: 800, fontSize: 13 }}>{T.installed}</div>}
      </div>
      {menuOpen && (
        <div style={{ background: "white", margin: "12px 16px", borderRadius: 16, padding: 12, boxShadow: "0 4px 20px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", gap: 8, maxWidth: 900 }}>
          <button onClick={() => { setMode("client"); setMenuOpen(false); }} style={{ padding: 12, borderRadius: 10, border: 0, background: "#FFF4E6", fontWeight: 800, textAlign: "left", cursor: "pointer" }}>{T.menuHome}</button>
          <button onClick={() => { setMode("driver"); setMenuOpen(false); }} style={{ padding: 12, borderRadius: 10, border: 0, background: "#E6F7F3", fontWeight: 800, textAlign: "left", cursor: "pointer" }}>{T.menuDriver}</button>
          <button onClick={() => { handleInstall(); setMenuOpen(false); }} style={{ padding: 12, borderRadius: 10, border: 0, background: DARK, color: "white", fontWeight: 800, textAlign: "left", cursor: "pointer" }}>{T.menuInstall}</button>
          <button onClick={() => setMenuOpen(false)} style={{ padding: 12, borderRadius: 10, border: 0, background: "#F5F5F5", fontWeight: 800, textAlign: "left", cursor: "pointer" }}>{T.menuContact}</button>
          <button onClick={() => setMenuOpen(false)} style={{ padding: 12, borderRadius: 10, border: 0, background: "#F5F5F5", fontWeight: 800, textAlign: "left", cursor: "pointer" }}>{T.menuClose}</button>
        </div>
      )}
      <div style={{ maxWidth: 900, margin: "16px auto", padding: "0 16px", display: "flex", flexDirection: "column", gap: 16 }}>
        {mode === "client" && (
          <>
            <div style={{ background: CARD, borderRadius: 20, padding: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}><MapView pickup={pickup} dropoff={dropoff} mapFull={mapFull} setMapFull={setMapFull} /></div>
            <div style={{ background: CARD, borderRadius: 20, padding: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
              <h3 style={{ margin: "0 0 12px" }}>{T.destTitle}</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{DESTINATIONS.map(d => <button key={d} onClick={() => setDropoff(d)} style={{ padding: "10px 14px", borderRadius: 20, border: dropoff === d ? "2px solid " + GOLD : "1px solid #F5E6D0", background: dropoff === d ? "#FFF4E6" : "white", fontWeight: 800, cursor: "pointer" }}>{DEST_EMOJI[d]} {d}</button>)}</div>
            </div>
            <form onSubmit={handleBook} style={{ background: CARD, borderRadius: 20, padding: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", gap: 10 }}>
                <div style={{ flex: 1 }}><label style={labelStyle}>{T.from}</label><select value={pickup} onChange={e => setPickup(e.target.value)} style={inputStyle}>{DESTINATIONS.map(d => <option key={d} value={d}>{d}</option>)}</select></div>
                <div style={{ flex: 1 }}><label style={labelStyle}>{T.to}</label><select value={dropoff} onChange={e => setDropoff(e.target.value)} style={inputStyle}>{DESTINATIONS.map(d => <option key={d} value={d}>{d}</option>)}</select></div>
              </div>
              <div style={{ marginTop: 12 }}><label style={labelStyle}>{T.name}</label><input value={name} onChange={e => setName(e.target.value)} style={inputStyle} placeholder="Ahmed El Idrissi" /></div>
              <div style={{ marginTop: 12 }}><label style={labelStyle}>{T.phone}</label><input value={phone} onChange={e => setPhone(e.target.value)} style={inputStyle} placeholder="+212 6XX XX XX XX" /></div>
              <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                <div style={{ flex: 1 }}><label style={labelStyle}>{T.date}</label><input type="date" value={travelDate} onChange={e => setTravelDate(e.target.value)} style={inputStyle} /></div>
                <div style={{ flex: 1 }}><label style={labelStyle}>{T.time}</label><input type="time" value={travelTime} onChange={e => setTravelTime(e.target.value)} style={inputStyle} /></div>
                <div style={{ flex: 1 }}><label style={labelStyle}>{T.pass}</label><select value={passengers} onChange={e => setPassengers(e.target.value)} style={inputStyle}>{[1,2,3,4,5,6,7].map(n => <option key={n} value={n}>{n}</option>)}</select></div>
              </div>
              <div style={{ marginTop: 12 }}><label style={labelStyle}>{T.pay}</label><select value={payment} onChange={e => setPayment(e.target.value)} style={inputStyle}><option>Cash</option><option>WhatsApp</option></select></div>
              <div style={{ marginTop: 16, background: "#FFF4E6", padding: 14, borderRadius: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontWeight: 800 }}>{T.price}</span><b style={{ fontSize: 22, color: GOLD }}>{price} MAD</b></div>
              {success && <div style={{ marginTop: 12, background: "#E6F7F3", padding: 12, borderRadius: 12, fontWeight: 800, textAlign: "center" }}>{T.success}</div>}
              <button type="submit" disabled={loading} style={{ width: "100%", marginTop: 14, background: DARK, color: "white", padding: 15, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 16, cursor: "pointer" }}>{loading ? "⏳..." : T.book}</button>
              {!isInstalled && <button type="button" onClick={handleInstall} style={{ width: "100%", marginTop: 10, background: TEAL, color: "white", padding: 13, border: 0, borderRadius: 14, fontWeight: 900, cursor: "pointer" }}>{T.install}</button>}
            </form>
          </>
        )}
        {mode === "driver" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3 style={{ margin: 0 }}>{T.driverTitle}</h3>
            {bookings.filter(b => b.status === "Pending").length === 0 && <div style={{ background: CARD, padding: 20, borderRadius: 16, textAlign: "center" }}>{T.noOrder}</div>}
            {bookings.filter(b => b.status === "Pending").map(b => {
              const commission = Math.round(b.price * 0.15);
              const isPaid = driverPaid[b.id];
              return (
                <div key={b.id} style={{ background: CARD, borderRadius: 20, padding: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><b>{b.pickup} → {b.dropoff}</b><b style={{ color: GOLD }}>{b.price} MAD</b></div>
                  <div style={{ fontSize: 13, color: "#666", marginTop: 6 }}>👤 {b.name} • 📱 {b.phone} • 📅 {b.travel_date} 🕐 {b.travel_time} • 👥 {b.passengers}</div>
                  <div style={{ marginTop: 10, background: "#FFF4E6", padding: 10, borderRadius: 12, fontSize: 13, fontWeight: 800 }}>💰 {T.commission}: <span style={{ color: GOLD }}>{commission} MAD</span></div>
                  <button onClick={() => handlePayAndAccept(b)} disabled={isPaid} style={{ width: "100%", marginTop: 10, background: isPaid ? TEAL : DARK, color: "white", padding: 13, border: 0, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>{isPaid ? T.paid : T.payCommission}</button>
                </div>
              );
            })}
            <button onClick={loadBookings} style={{ padding: 12, borderRadius: 12, border: 0, background: "white", fontWeight: 800, cursor: "pointer" }}>🔄 Actualiser</button>
          </div>
        )}
      </div>
    </div>
  );
}
