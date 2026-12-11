import { useState, useEffect, useRef } from "react";

export default function App() {
  const [from, setFrom] = useState("Agadir Airport");
  const [to, setTo] = useState("Agadir");
  const [basePrice, setBasePrice] = useState(170);
  const [multiplier, setMultiplier] = useState(1);
  const [multiplierLabel, setMultiplierLabel] = useState("Standard");
  const [showDriver, setShowDriver] = useState(false);
  const [activeChip, setActiveChip] = useState(0);
  const [activeNav, setActiveNav] = useState("Accueil");
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstall, setShowInstall] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDriverMode, setIsDriverMode] = useState(false);
  const [date, setDate] = useState("2026-12-11");
  const [time, setTime] = useState("15:30");
  const [passengers, setPassengers] = useState(2);
  const [luggage, setLuggage] = useState(2);
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [selectedDriver, setSelectedDriver] = useState(0);

  // ===== MAP HOLD =====
  const [mapHolding, setMapHolding] = useState(false);
  const holdTimer = useRef(null);

  // ملي كتضغط و تبقى ضاغط -> كتفتح كاملة
  function onMapPressStart() {
    // باش ما تفتحش غير بالغلط إلا لمستيها دغيا، كنخليو 300ms
    holdTimer.current = setTimeout(() => setMapHolding(true), 300);
  }
  // ملي كتحيد صبعك -> كترجع كيما كانت
  function onMapPressEnd() {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    setMapHolding(false);
  }

  const total = Math.round(basePrice * multiplier);
  const commission = (total * 0.15).toFixed(2);

  useEffect(() => {
    const handler = (e) => { e.preventDefault(); setDeferredPrompt(e); setShowInstall(true); };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  async function handleInstall() {
    if (deferredPrompt) { deferredPrompt.prompt(); const { outcome } = await deferredPrompt.userChoice; if (outcome === "accepted") setShowInstall(false); }
    else alert("iPhone: Partager ⬆️ → Ajouter à l'écran d'accueil\nAndroid: Menu ⋮ → Installer");
  }

  const dests = [
    { label: "✈️ Airport", icon: "✈️", name: "Agadir", from: "Agadir Airport", to: "Agadir", price: 170, time: "20 min", desc: "Aéroport → Centre Agadir" },
    { label: "🏄 Taghazout", icon: "🏄", name: "Taghazout", from: "Agadir Airport", to: "Taghazout", price: 299, time: "35 min", desc: "Surf & Plage" },
    { label: "🌊 Tamraght", icon: "🌊", name: "Tamraght", from: "Agadir Airport", to: "Tamraght", price: 299, time: "30 min", desc: "Tamraght Village" },
    { label: "🏰 Marrakech", icon: "🏰", name: "Marrakech", from: "Agadir Airport", to: "Marrakech", price: 1200, time: "3h 00", desc: "Médina & Jemaa El Fna" },
    { label: "🎣 Essaouira", icon: "🎣", name: "Essaouira", from: "Agadir Airport", to: "Essaouira", price: 970, time: "2h 45", desc: "Port & Médina" },
    { label: "🏙️ Casablanca", icon: "🏙️", name: "Casablanca", from: "Agadir Airport", to: "Casablanca", price: 2200, time: "6h 00", desc: "Hassan II" },
    { label: "🏛️ Rabat", icon: "🏛️", name: "Rabat", from: "Agadir Airport", to: "Rabat", price: 2500, time: "7h 00", desc: "Capitale" },
  ];

  const drivers = [
    { name: "Ayoub", rating: "4.98", car: "Dacia Logan", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200", distance: "8 min", trips: 1240, lang: "FR • EN • AR" },
    { name: "Youssef", rating: "4.95", car: "Dacia Duster", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200", distance: "12 min", trips: 980, lang: "FR • AR" },
    { name: "Karim", rating: "4.92", car: "Renault Clio", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200", distance: "15 min", trips: 760, lang: "EN • AR" },
  ];

  const services = [
    { icon: "✈️", title: "Aéroport", sub: "Accueil" },
    { icon: "🏨", title: "Hôtel", sub: "Transfer" },
    { icon: "🏄", title: "Surf", sub: "Taghazout" },
    { icon: "🍽️", title: "Resto", sub: "Restos" },
    { icon: "🛍️", title: "Souk", sub: "Shopping" },
    { icon: "🏰", title: "Excursion", sub: "Marrakech" },
    { icon: "🎣", title: "Pêche", sub: "Essaouira" },
    { icon: "🌅", title: "Coucher", sub: "Sunset" },
  ];

  function selectDest(i, d) { setActiveChip(i); setFrom(d.from); setTo(d.to); setBasePrice(d.price); }
  const inputStyle = { width: "100%", padding: 12, border: "1px solid #eee", borderRadius: 12, background: "#f9f9f9", margin: "5px 0 12px", boxSizing: "border-box", fontSize: 15 };
  const cardStyle = { background: "#fff", borderRadius: 20, padding: 16, boxShadow: "0 4px 16px rgba(0,0,0,.06)" };

  return (
    <div style={{ background: "#f2f4f7", paddingBottom: 95, fontFamily: "system-ui", minHeight: "100vh" }}>

      {/* TOP */}
      <div style={{ position: "relative", height: 300, background: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900') center/cover", borderRadius: "0 0 28px 28px", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 14, left: 14, right: 14, display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 5 }}>
          <button onClick={() => setMenuOpen(true)} style={{ background: "#fff", border: "none", width: 40, height: 40, borderRadius: "50%", fontSize: 20, cursor: "pointer" }}>☰</button>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setIsDriverMode(!isDriverMode)} style={{ background: isDriverMode ? "#111" : "#fff", color: isDriverMode ? "#fff" : "#111", border: "none", padding: "8px 12px", borderRadius: 20, fontWeight: 700, fontSize: 12, cursor: "pointer" }}>{isDriverMode ? "🚖 Chauffeur" : "🚗 Passager"}</button>
            {showInstall && <button onClick={handleInstall} style={{ background: "#fff", border: "none", padding: "8px 14px", borderRadius: 20, fontWeight: 700, cursor: "pointer" }}>⬇️ Install</button>}
          </div>
          <div style={{ background: "#fff", width: 38, height: 38, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 18 }}>G</div>
        </div>

        {menuOpen && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 100 }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 280, background: "#fff", padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><b>GO TRANSFER</b><button onClick={() => setMenuOpen(false)} style={{ border: "none", background: "#f2f2f2", width: 32, height: 32, borderRadius: "50%" }}>✕</button></div>
              <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 4 }}>
                {[["🏠","Accueil"],["📋","Mes Commandes"],["💬","Chat"],["👤","Profil"],["📍","Mes Adresses"],["💳","Paiement"],["🎁","Promotions"],["⚙️","Paramètres"],["📞","Support"]].map(([icon,label]) => (
                  <div key={label} onClick={()=>{setActiveNav(label); setMenuOpen(false);}} style={{ padding: "12px 10px", borderRadius: 12, cursor: "pointer" }}>{icon} &nbsp; {label}</div>
                ))}
              </div>
              <button onClick={()=>{setIsDriverMode(!isDriverMode); setMenuOpen(false);}} style={{ width: "100%", marginTop: 15, padding: 14, borderRadius: 14, background: isDriverMode ? "#111" : "#fff", color: isDriverMode ? "#fff" : "#111", fontWeight: 700 }}>{isDriverMode ? "🚖 Mode Chauffeur: ON" : "🚗 Passer en Mode Chauffeur"}</button>
            </div>
          </div>
        )}

        <div style={{ position: "absolute", left: 14, right: 14, top: 62, zIndex: 2, background: "rgba(255,255,255,.92)", backdropFilter: "blur(12px)", padding: 14, borderRadius: 18, display: "flex", gap: 10, fontWeight: 700 }}>
          🔍 <span style={{ color: "#666", fontWeight: 400 }}>Where to?</span><b style={{ marginLeft: "auto" }}>Agadir</b>
        </div>
        <div style={{ position: "absolute", left: 14, right: 14, bottom: 14, zIndex: 2, background: "rgba(255,255,255,.95)", backdropFilter: "blur(12px)", borderRadius: 16, padding: 10, display: "flex", alignItems: "center", gap: 10 }}>
          <img src={drivers[selectedDriver].img} style={{ width: 46, height: 46, borderRadius: "50%", objectFit: "cover" }} />
          <div><b style={{ fontSize: 14 }}>{drivers[selectedDriver].name} • ⭐ {drivers[selectedDriver].rating}</b><br /><small style={{ color: "#666" }}>{drivers[selectedDriver].car} • {drivers[selectedDriver].distance}</small></div>
          <div style={{ marginLeft: "auto", background: "#e8f5e9", color: "#1a7f37", padding: "5px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>🟢 Disponible</div>
        </div>
      </div>

      {/* ===== MAP - HOLD TO EXPAND ===== */}
      <div style={{ margin: "14px", ...cardStyle, padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <b>🗺️ Carte - Votre Trajet</b>
          <span style={{ fontSize: 12, color: "#888", background: "#f2f2f2", padding: "6px 10px", borderRadius: 20 }}>👆 Restez appuyé pour agrandir</span>
        </div>
        <div
          onTouchStart={onMapPressStart}
          onTouchEnd={onMapPressEnd}
          onTouchCancel={onMapPressEnd}
          onMouseDown={onMapPressStart}
          onMouseUp={onMapPressEnd}
          onMouseLeave={onMapPressEnd}
          style={{ height: 170, background: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=900') center/cover", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", touchAction: "none", userSelect: "none", cursor: "pointer" }}
        >
          <div style={{ background: "#fff", padding: "8px 14px", borderRadius: 20, fontWeight: 700, boxShadow: "0 4px 12px rgba(0,0,0,.2)", fontSize: 13 }}>📍 {from} → {to}</div>
          <div style={{ position: "absolute", bottom: 10, left: 10, background: "#111", color: "#fff", padding: "6px 12px", borderRadius: 20, fontSize: 12 }}>⏱️ {dests[activeChip]?.time} • {total} MAD</div>
          <div style={{ position: "absolute", bottom: 10, right: 10, background: "rgba(0,0,0,.6)", color: "#fff", padding: "6px 10px", borderRadius: 20, fontSize: 11 }}>🔍 Maintenez pour plein écran</div>
        </div>
      </div>

      {/* MAP FULLSCREEN - KAYBAN GHIR MILLI KATBQA DAGHT */}
      {mapHolding && (
        <div
          onTouchEnd={onMapPressEnd}
          onTouchCancel={onMapPressEnd}
          onMouseUp={onMapPressEnd}
          onMouseLeave={onMapPressEnd}
          style={{ position: "fixed", inset: 0, background: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200') center/cover", zIndex: 200, display: "flex", flexDirection: "column", touchAction: "none", userSelect: "none" }}
        >
          <div style={{ background: "rgba(255,255,255,.95)", margin: 14, padding: 14, borderRadius: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><b>🗺️ Carte Plein Écran</b><br /><small>📍 {from} → 🎯 {to} • ⏱️ {dests[activeChip]?.time} • {total} MAD</small></div>
            <div style={{ background: "#111", color: "#fff", padding: "8px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>👆 Relâchez pour revenir</div>
          </div>
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ background: "#fff", padding: "12px 20px", borderRadius: 20, fontWeight: 700, boxShadow: "0 8px 24px rgba(0,0,0,.3)" }}>📍 {from} → {to}</div>
          </div>
          <div style={{ margin: 14, background: "#fff", padding: 14, borderRadius: 16, display: "flex", justifyContent: "space-between" }}>
            <span>🚗 {drivers[selectedDriver].name} • ⭐ {drivers[selectedDriver].rating}</span><b>{total} MAD</b>
          </div>
          <div style={{ textAlign: "center", color: "#fff", background: "rgba(0,0,0,.6)", margin: "0 14px 14px", padding: 10, borderRadius: 20, fontSize: 13 }}>حيد صبعك باش ترجع للصفحة الرئيسية</div>
        </div>
      )}

      {isDriverMode && (
        <div style={{ margin: "0 14px 14px", background: "#111", color: "#fff", borderRadius: 16, padding: 16 }}>
          <b>🚖 Mode Chauffeur Activé</b><br /><small>Payez 15% avant d'accepter • Vous êtes payé en Cash</small><br />
          <button onClick={() => setShowDriver(true)} style={{ marginTop: 10, background: "#1a7f37", color: "#fff", border: "none", padding: "10px 16px", borderRadius: 12, fontWeight: 700 }}>Voir la Course →</button>
        </div>
      )}

      <div style={{ padding: "0 14px" }}><h3 style={{ fontSize: 16 }}>✨ Services</h3></div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, margin: "0 14px 14px" }}>
        {services.map((s) => (
          <div key={s.title} style={{ background: "#fff", borderRadius: 16, padding: 12, textAlign: "center" }}>
            <div style={{ fontSize: 24 }}>{s.icon}</div><b style={{ fontSize: 12 }}>{s.title}</b><br /><small style={{ color: "#888", fontSize: 11 }}>{s.sub}</small>
          </div>
        ))}
      </div>

      <div style={{ padding: "0 14px" }}>
        <h3 style={{ fontSize: 16 }}>🌍 Destinations populaires</h3>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", padding: "10px 0" }}>
          {dests.map((d, i) => (
            <div key={i} onClick={() => selectDest(i, d)} style={{ whiteSpace: "nowrap", background: activeChip === i ? "#111" : "#fff", color: activeChip === i ? "#fff" : "#111", border: "1px solid #e5e5e5", padding: "9px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{d.label}</div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, overflowX: "auto", padding: "0 14px 14px" }}>
        {drivers.map((d, i) => (
          <div key={i} onClick={() => setSelectedDriver(i)} style={{ minWidth: 220, background: selectedDriver === i ? "#111" : "#fff", color: selectedDriver === i ? "#fff" : "#111", borderRadius: 18, padding: 12, cursor: "pointer" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <img src={d.img} style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }} />
              <div><b>{d.name} ⭐ {d.rating}</b><br /><small>{d.car} • {d.trips} courses</small></div>
            </div>
            <div style={{ marginTop: 8, fontSize: 12 }}>📍 {d.distance} • 🗣️ {d.lang}</div>
          </div>
        ))}
      </div>

      <div style={{ padding: "0 14px" }}>
        <div style={cardStyle}>
          <h3>🧾 Your Transfer</h3>
          <label style={{ fontSize: 12, color: "#888" }}>📍 De / From</label>
          <input value={from} onChange={(e) => setFrom(e.target.value)} style={inputStyle} />
          <label style={{ fontSize: 12, color: "#888" }}>🎯 À / To</label>
          <input value={to} onChange={(e) => setTo(e.target.value)} style={inputStyle} />
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 1 }}><label style={{ fontSize: 12, color: "#888" }}>📅 Date</label><input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ ...inputStyle, background: "#fff" }} /></div>
            <div style={{ flex: 1 }}><label style={{ fontSize: 12, color: "#888" }}>🕒 Heure</label><input type="time" value={time} onChange={(e) => setTime(e.target.value)} style={{ ...inputStyle, background: "#fff" }} /></div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            {[{ n: "Standard", s: "4 places", m: 1, icon: "🚗" }, { n: "Family", s: "7 places", m: 1.5, icon: "🚐" }, { n: "VIP", s: "Luxe", m: 2, icon: "✨" }].map((v) => (
              <div key={v.n} onClick={() => { setMultiplier(v.m); setMultiplierLabel(v.n); }} style={{ flex: 1, background: multiplier === v.m ? "#fff" : "#f7f7f7", border: multiplier === v.m ? "2px solid #111" : "2px solid transparent", borderRadius: 16, padding: 12, textAlign: "center", cursor: "pointer" }}>
                <div style={{ fontSize: 22 }}>{v.icon}</div><b style={{ fontSize: 13 }}>{v.n}</b><br /><small>{v.s}</small>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, background: "#111", color: "#fff", padding: "14px 16px", borderRadius: 16 }}>
            <span>💰 Total - Prix Fixe</span><b style={{ fontSize: 22 }}>{total} MAD</b>
          </div>
          <button onClick={() => setShowDriver(true)} style={{ width: "100%", marginTop: 12, background: "#111", color: "#fff", border: "none", padding: 15, borderRadius: 16, fontWeight: 700, fontSize: 16 }}>Demander un Transfert →</button>
        </div>
      </div>

      {showDriver && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.6)", zIndex: 99, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div style={{ background: "#fff", width: "100%", maxWidth: 480, borderRadius: "24px 24px 0 0", padding: 20, paddingBottom: 30 }}>
            <h2>🚖 Nouvelle Course - Chauffeur</h2>
            <p><b>{from} → {to} - {total} MAD</b></p>
            <div style={{ background: "#fff7e6", border: "1px solid #ffe2a8", padding: 12, borderRadius: 12, fontSize: 13, lineHeight: 1.6 }}>
              <b>⚠️ Important:</b> Payez <b>15% de commission</b> pour accepter.<br />Après, <b>vous êtes payé en Cash {total} MAD</b> par le client.
            </div>
            <p>Commission: <b style={{ color: "#1a7f37" }}>{commission} MAD (15%)</b></p>
            <input value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="💳 Numéro de carte" style={{ width: "100%", padding: 12, border: "1px solid #ddd", borderRadius: 12, margin: "10px 0", boxSizing: "border-box" }} />
            <input value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="👤 Nom sur la carte" style={{ width: "100%", padding: 12, border: "1px solid #ddd", borderRadius: 12, marginBottom: 10, boxSizing: "border-box" }} />
            <div style={{ display: "flex", gap: 10 }}>
              <input value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} placeholder="MM / AA" style={{ flex: 1, padding: 12, border: "1px solid #ddd", borderRadius: 12 }} />
              <input value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} placeholder="CVV" style={{ flex: 1, padding: 12, border: "1px solid #ddd", borderRadius: 12 }} />
            </div>
            <button onClick={() => { alert(`✅ ${commission} MAD confirmé! Vous serez payé ${total} MAD en Cash.`); setShowDriver(false); }} style={{ background: "#1a7f37", color: "#fff", border: "none", width: "100%", padding: 15, borderRadius: 14, fontWeight: 700, marginTop: 12 }}>Payer 15% & Accepter ✅</button>
            <button onClick={() => setShowDriver(false)} style={{ width: "100%", background: "none", border: "none", color: "#888", padding: 10 }}>Annuler</button>
          </div>
        </div>
      )}

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", display: "flex", justifyContent: "space-around", padding: "10px 0 18px", borderTop: "1px solid #eee", zIndex: 50 }}>
        {[["🏠","Accueil"],["📋","Commandes"],["💬","Chat"],["👤","Profil"]].map(([icon,label]) => (
          <div key={label} onClick={()=>setActiveNav(label)} style={{ textAlign: "center", color: activeNav === label ? "#111" : "#888", fontWeight: activeNav === label ? 700 : 400, fontSize: 11, cursor: "pointer" }}><span style={{ fontSize: 20 }}>{icon}</span><br />{label}</div>
        ))}
      </div>
    </div>
  );
}
