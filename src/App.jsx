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

  const pinIcon = L.icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  useEffect(() => {
    if (mapRef.current && !mapInstance.current) {
      const map = L.map(mapRef.current, { zoomControl: false, attributionControl: false }).setView([30.4278, -9.5981], 12);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 }).addTo(map);
      // Blue Dot - بلاصتك
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((pos) => {
          const lat = pos.coords.latitude, lng = pos.coords.longitude;
          L.circleMarker([lat, lng], { radius: 10, fillColor: "#2E7DFF", color: "white", weight: 3, fillOpacity: 1 }).addTo(map).bindPopup("You are here");
        });
      }
      mapInstance.current = map;
    }
    const map = mapInstance.current;
    if (!map) return;
    markersRef.current.forEach(m => map.removeLayer(m));
    markersRef.current = [];
    [pickup, dropoff].forEach(city => {
      const c = COORDS[city];
      if (c) markersRef.current.push(L.marker(c, { icon: pinIcon }).addTo(map).bindPopup(city));
    });
    if (COORDS[pickup] && COORDS[dropoff]) map.fitBounds([COORDS[pickup], COORDS[dropoff]], { padding: [50, 50] });
    setTimeout(() => map.invalidateSize(), 200);
  }, [pickup, dropoff, mapFull]);

  return (
    <div onTouchStart={() => setMapFull(true)} onTouchEnd={() => setMapFull(false)} onMouseDown={() => setMapFull(true)} onMouseUp={() => setMapFull(false)} style={{ height: mapFull ? "100vh" : "420px", width: "100%", borderRadius: mapFull ? "0px" : "20px", position: mapFull ? "fixed" : "relative", top: mapFull ? 0 : "auto", left: mapFull ? 0 : "auto", zIndex: mapFull ? 9999 : 1, background: "#0A0F1E", overflow: "hidden", touchAction: "none" }}>
      <div ref={mapRef} style={{ height: "100%", width: "100%", background: "#0A0F1E", filter: "invert(0.92) hue-rotate(180deg) brightness(0.92) contrast(1.1) grayscale(0.2)" }} />
      {/* زر + و - بحال Google */}
      <div style={{ position: "absolute", top: 12, right: 12, zIndex: 1000, display: "flex", flexDirection: "column", gap: 6 }}>
        <button onClick={(e) => { e.stopPropagation(); mapInstance.current?.zoomIn(); }} style={{ width: 36, height: 36, borderRadius: 10, border: 0, background: "white", fontSize: 20, fontWeight: 900, cursor: "pointer" }}>+</button>
        <button onClick={(e) => { e.stopPropagation(); mapInstance.current?.zoomOut(); }} style={{ width: 36, height: 36, borderRadius: 10, border: 0, background: "white", fontSize: 20, fontWeight: 900, cursor: "pointer" }}>−</button>
      </div>
      {mapFull && <div style={{ position: "absolute", top: 12, left: 12, zIndex: 10000, background: "black", color: "white", padding: "8px 12px", borderRadius: 20, fontSize: 13, fontWeight: 800 }}>🗺️ Full Screen - حيد صبعك باش ترجع</div>}
    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mapFull, setMapFull] = useState(false);
  const [mode, setMode] = useState("client");
  const [bottomTab, setBottomTab] = useState("ride");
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

  useEffect(() => { const t = setTimeout(() => setShowSplash(false), 2600); return () => clearTimeout(t); }, []);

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
  useEffect(() => { if (mode === "driver" || bottomTab === "orders") loadBookings(); }, [mode, bottomTab]);

  const T = {
    fr: { title: "Go Transfer 🚕", subtitle: "Agadir • Marrakech • Aéroport", from: "Départ", to: "Destination", name: "Nom complet", phone: "Téléphone / WhatsApp", date: "Date", time: "Heure", pass: "Passagers", pay: "Paiement", book: "Réserver Maintenant", price: "Prix estimé", success: "✅ Réservation envoyée !", client: "👤 Client", driver: "🚕 Chauffeur", driverTitle: "Commandes en attente", commission: "Commission 15% à payer avant d'accepter", payCommission: "💳 Payer 15% et Accepter", paid: "✅ Payé - Accepté", noOrder: "Aucune commande", install: "📲 Installer l'App", installed: "✅ App Installée", destTitle: "🌍 Nos Destinations", menuHome: "🏠 Accueil", menuDriver: "🚕 Mode Chauffeur", menuInstall: "📲 Installer l'App", menuContact: "📞 Contact", menuClose: "❌ Fermer", ride: "↩ Ride", orders: "📋 My orders" },
    ar: { title: "Go Transfer 🚕", subtitle: "أكادير • مراكش • المطار", from: "منين", to: "فين", name: "السمية الكاملة", phone: "التيليفون / واتساب", date: "التاريخ", time: "الوقت", pass: "عدد الناس", pay: "الخلاص", book: "حجز دابا", price: "الثمن المتوقع", success: "✅ صيفطنا الحجز !", client: "👤 زبون", driver: "🚕 شيفور", driverTitle: "الطلبيات في الانتظار", commission: "خلص 15% قبل ما تقبل", payCommission: "💳 خلص 15% و قبل", paid: "✅ تخلص - مقبول", noOrder: "حتى طلبية ما كاينة", install: "📲 نزل التطبيق", installed: "✅ التطبيق منصب", destTitle: "🌍 الوجهات ديالنا", menuHome: "🏠 الرئيسية", menuDriver: "🚕 مود الشيفور", menuInstall: "📲 نزل التطبيق", menuContact: "📞 تواصل", menuClose: "❌ سد", ride: "↩ Ride", orders: "📋 My orders" },
    en: { title: "Go Transfer 🚕", subtitle: "Agadir • Marrakech • Airport", from: "Pickup", to: "Dropoff", name: "Full name", phone: "Phone / WhatsApp", date: "Date", time: "Time", pass: "Passengers", pay: "Payment", book: "Book Now", price: "Estimated Price", success: "✅ Booking sent !", client: "👤 Client", driver: "🚕 Driver", driverTitle: "Pending Orders", commission: "Pay 15% commission before accepting", payCommission: "💳 Pay 15% & Accept", paid: "✅ Paid - Accepted", noOrder: "No orders", install: "📲 Install App", installed: "✅ App Installed", destTitle: "🌍 Our Destinations", menuHome: "🏠 Home", menuDriver: "🚕 Driver Mode", menuInstall: "📲 Install App", menuContact: "📞 Contact", menuClose: "❌ Close", ride: "↩ Ride", orders: "📋 My orders" }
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
    else { setSuccess(true); setBottomTab("orders"); }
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
  const cityBtnStyle = (active) => ({ padding: "11px 15px", borderRadius: 20, border: active ? "2.5px solid #FF6B35" : "1.5px solid #E8DCC8", background: active ? "#FFF1E6" : "#FFFFFF", color: TEXT_DARK, fontWeight: 800, fontSize: 14, cursor: "pointer" });

  if (showSplash) {
    return (
      <div style={{ height: "100vh", background: "#0A0F1E", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "system-ui", overflow: "hidden" }}>
        <style>{`@keyframes drawLine { from { stroke-dashoffset: 800; } to { stroke-dashoffset: 0; } } @keyframes fadeUp { 0% { transform: translateY(14px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } } @keyframes glow { 0%,100% { opacity: 0.5; } 50% { opacity: 1; } }`}</style>
        <div style={{ width: 240, height: 220 }}>
          <svg width="240" height="220" viewBox="0 0 240 220" fill="none">
            <defs><linearGradient id="gGrad" x1="0" y1="0" x2="240" y2="220"><stop offset="0%" stopColor="#FF6B35" /><stop offset="35%" stopColor="#FFB627" /><stop offset="70%" stopColor="#00C2A8" /><stop offset="100%" stopColor="#2A4A6B" /></linearGradient></defs>
            <path d="M185 55 C 160 25, 110 18, 75 40 C 35 65, 30 120, 55 160 C 80 200, 140 215, 185 195" stroke="url(#gGrad)" strokeWidth="16" strokeLinecap="round" style={{ strokeDasharray: 800, animation: "drawLine 1.4s ease forwards" }} />
            <path d="M185 195 L 165 115 L 185 115" stroke="url(#gGrad)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 800, animation: "drawLine 1.4s 0.4s ease forwards" }} />
          </svg>
        </div>
        <div style={{ animation: "fadeUp 0.7s 1s both", textAlign: "center", marginTop: -10 }}>
          <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: 3, color: "white" }}>GO <span style={{ color: "#FF6B35" }}>TRANSFER</span></div>
          <div style={{ marginTop: 14, width: 110, height: 5, borderRadius: 10, background: "#FFFFFF22", margin: "14px auto 0", overflow: "hidden" }}><div style={{ height: "100%", width: "100%", background: "linear-gradient(90deg,#FF6B35,#FFB627,#00C2A8)", borderRadius: 10, animation: "glow 1s infinite" }} /></div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "system-ui", background: "#0A0F1E", color: TEXT_DARK, minHeight: "100vh", paddingBottom: 90 }}>
      <div style={{ background: GRAD, padding: "18px 16px 20px", borderRadius: "0 0 24px 24px", color: "white" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 900, margin: "0 auto" }}>
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ fontSize: 26, background: "transparent", border: 0, color: "white", cursor: "pointer" }}>☰</button>
          <div style={{ flex: 1, marginLeft: 10 }}><div style={{ fontSize: 22, fontWeight: 900 }}>{T.title}</div></div>
          <div style={{ display: "flex", gap: 6, background: "white", padding: 3, borderRadius: 12 }}>
            {["fr", "ar", "en"].map(c => <button key={c} onClick={() => setLang(c)} style={{ padding: "6px 10px", borderRadius: 9, border: 0, background: lang === c ? DARK : "transparent", color: lang === c ? "white" : TEXT_DARK, fontWeight: 800, cursor: "pointer", textTransform: "uppercase", fontSize: 12 }}>{c}</button>)}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, maxWidth: 900, margin: "12px auto 0", background: "rgba(255,255,255,0.2)", padding: 4, borderRadius: 14 }}>
          <button onClick={() => setMode("client")} style={{ flex: 1, padding: 10, borderRadius: 10, border: 0, background: mode === "client" ? "white" : "transparent", color: mode === "client" ? TEXT_DARK : "white", fontWeight: 900, cursor: "pointer" }}>{T.client}</button>
          <button onClick={() => setMode("driver")} style={{ flex: 1, padding: 10, borderRadius: 10, border: 0, background: mode === "driver" ? "white" : "transparent", color: mode === "driver" ? TEXT_DARK : "white", fontWeight: 900, cursor: "pointer" }}>{T.driver}</button>
        </div>
        {!isInstalled && <button onClick={handleInstall} style={{ width: "100%", maxWidth: 900, margin: "10px auto 0", display: "block", background: "white", color: TEXT_DARK, padding: 11, border: 0, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>{T.install}</button>}
      </div>

      {menuOpen && (
        <div style={{ background: "white", margin: "12px 16px", borderRadius: 16, padding: 12, boxShadow: "0 4px 20px rgba(0,0,0,0.3)", display: "flex", flexDirection: "column", gap: 8 }}>
          <button onClick={() => { setMode("client"); setMenuOpen(false); }} style={{ padding: 12, borderRadius: 10, border: 0, background: "#FFF4E6", color: TEXT_DARK, fontWeight: 800, textAlign: "left" }}>{T.menuHome}</button>
          <button onClick={() => { setMode("driver"); setMenuOpen(false); }} style={{ padding: 12, borderRadius: 10, border: 0, background: "#E6F7F3", color: TEXT_DARK, fontWeight: 800, textAlign: "left" }}>{T.menuDriver}</button>
          <button onClick={() => { handleInstall(); setMenuOpen(false); }} style={{ padding: 12, borderRadius: 10, border: 0, background: DARK, color: "white", fontWeight: 800, textAlign: "left" }}>{T.menuInstall}</button>
          <button onClick={() => setMenuOpen(false)} style={{ padding: 12, borderRadius: 10, border: 0, background: "#F5F5F5", color: TEXT_DARK, fontWeight: 800, textAlign: "left" }}>{T.menuClose}</button>
        </div>
      )}

      <div style={{ maxWidth: 900, margin: "14px auto", padding: "0 12px", display: "flex", flexDirection: "column", gap: 14 }}>
        {bottomTab === "ride" && mode === "client" && (
          <>
            <MapView pickup={pickup} dropoff={dropoff} mapFull={mapFull} setMapFull={setMapFull} />
            <div style={{ background: "#1E2A3A", borderRadius: 20, padding: 16 }}>
              <h3 style={{ margin: "0 0 12px", color: "white" }}>{T.destTitle}</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{DESTINATIONS.map(d => <button key={d} onClick={() => setDropoff(d)} style={{ padding: "10px 13px", borderRadius: 20, border: dropoff === d ? "2px solid #FF6B35" : "1px solid #3A4A5E", background: dropoff === d ? "#FF6B35" : "#2A3A4D", color: "white", fontWeight: 800, fontSize: 13, cursor: "pointer" }}>{DEST_EMOJI[d]} {d}</button>)}</div>
            </div>
            <form onSubmit={handleBook} style={{ background: "white", borderRadius: 20, padding: 16 }}>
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
              <div style={{ marginTop: 16, background: "#FFF4E6", padding: 14, borderRadius: 14, display: "flex", justifyContent: "space-between" }}><span style={{ fontWeight: 800, color: TEXT_DARK }}>{T.price}</span><b style={{ fontSize: 22, color: GOLD }}>{price} MAD</b></div>
              {success && <div style={{ marginTop: 12, background: "#E6F7F3", padding: 12, borderRadius: 12, fontWeight: 800, textAlign: "center", color: TEXT_DARK }}>{T.success}</div>}
              <button type="submit" disabled={loading} style={{ width: "100%", marginTop: 14, background: DARK, color: "white", padding: 15, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 16, cursor: "pointer" }}>{loading ? "⏳..." : T.book}</button>
            </form>
          </>
        )}

        {(bottomTab === "orders" || mode === "driver") && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3 style={{ margin: 0, color: "white" }}>{mode === "driver" ? T.driverTitle : T.orders}</h3>
            {bookings.length === 0 && <div style={{ background: "white", padding: 20, borderRadius: 16, textAlign: "center", color: TEXT_DARK }}>{T.noOrder}</div>}
            {bookings.map(b => {
              const commission = Math.round(b.price * 0.15);
              const isPaid = driverPaid[b.id] || b.status === "Accepted";
              const showPay = mode === "driver" && b.status === "Pending";
              return (
                <div key={b.id} style={{ background: "white", borderRadius: 20, padding: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><b style={{ color: TEXT_DARK }}>{b.pickup} → {b.dropoff}</b><b style={{ color: GOLD }}>{b.price} MAD</b></div>
                  <div style={{ fontSize: 13, color: "#666", marginTop: 6 }}>👤 {b.name} • 📅 {b.travel_date} 🕐 {b.travel_time} • 👥 {b.passengers} • {b.status}</div>
                  {showPay && <><div style={{ marginTop: 10, background: "#FFF4E6", padding: 10, borderRadius: 12, fontSize: 13, fontWeight: 800, color: TEXT_DARK }}>💰 {T.commission}: <span style={{ color: GOLD }}>{commission} MAD</span></div><button onClick={() => handlePayAndAccept(b)} disabled={isPaid} style={{ width: "100%", marginTop: 10, background: isPaid ? TEAL : DARK, color: "white", padding: 13, border: 0, borderRadius: 12, fontWeight: 900 }}>{isPaid ? T.paid : T.payCommission}</button></>}
                </div>
              );
            })}
            <button onClick={loadBookings} style={{ padding: 12, borderRadius: 12, border: 0, background: "white", color: TEXT_DARK, fontWeight: 800 }}>🔄 Actualiser</button>
          </div>
        )}
      </div>

      {/* Bottom Bar بحال Yango - Ride / My orders */}
      <div style={{ position: "fixed", bottom: 12, left: "50%", transform: "translateX(-50%)", background: "#1E2A3A", padding: "6px", borderRadius: 30, display: "flex", gap: 8, zIndex: 9999, boxShadow: "0 8px 30px rgba(0,0,0,0.4)" }}>
        <button onClick={() => { setBottomTab("ride"); setMode("client"); }} style={{ padding: "12px 28px", borderRadius: 24, border: 0, background: bottomTab === "ride" ? "#2E3A4D" : "transparent", color: bottomTab === "ride" ? "#7FB8FF" : "white", fontWeight: 900, cursor: "pointer" }}>{T.ride}</button>
        <button onClick={() => { setBottomTab("orders"); loadBookings(); }} style={{ padding: "12px 28px", borderRadius: 24, border: 0, background: bottomTab === "orders" ? "#2E3A4D" : "transparent", color: bottomTab === "orders" ? "#7FB8FF" : "white", fontWeight: 800, cursor: "pointer" }}>{T.orders}</button>
      </div>
    </div>
  );
}
