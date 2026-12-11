import { useState, useEffect } from "react";

export default function App() {
  const [from, setFrom] = useState("Agadir Airport");
  const [to, setTo] = useState("Agadir");
  const [basePrice, setBasePrice] = useState(170);
  const [multiplier, setMultiplier] = useState(1);
  const [showDriver, setShowDriver] = useState(false);
  const [activeChip, setActiveChip] = useState(0);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstall, setShowInstall] = useState(false);

  // INSTALL - PWA
  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstall(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    // إلا كان التطبيق ديجا installé ما يبانش الزر
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setShowInstall(false);
    } else {
      // في iPhone ما كاينش beforeinstallprompt، كنبينو الزر باش يوري التعليمات
      setShowInstall(true);
    }
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  async function handleInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setShowInstall(false);
        setDeferredPrompt(null);
      }
    } else {
      alert("Pour installer sur iPhone:\n1. Cliquez sur Partager ⬆️\n2. Ajouter à l'écran d'accueil\n\nSur Android:\nMenu ⋮ → Installer l'application");
    }
  }

  const total = Math.round(basePrice * multiplier);
  const commission = (total * 0.15).toFixed(2);

  const dests = [
    { label: "✈️ Airport", from: "Agadir Airport", to: "Agadir", price: 170 },
    { label: "🏄 Taghazout", from: "Agadir Airport", to: "Taghazout", price: 299 },
    { label: "🌊 Tamraght", from: "Agadir Airport", to: "Tamraght", price: 299 },
    { label: "🏰 Marrakech", from: "Agadir Airport", to: "Marrakech", price: 1200 },
    { label: "🎣 Essaouira", from: "Agadir Airport", to: "Essaouira", price: 970 },
    { label: "🏙️ Casablanca", from: "Agadir Airport", to: "Casablanca", price: 2200 },
    { label: "🏛️ Rabat", from: "Agadir Airport", to: "Rabat", price: 2500 },
  ];

  function selectDest(i, d) {
    setActiveChip(i);
    setFrom(d.from);
    setTo(d.to);
    setBasePrice(d.price);
  }

  return (
    <div style={{ background: "#f2f4f7", paddingBottom: 90, fontFamily: "system-ui", minHeight: "100vh" }}>
      {/* TOP - GLASS */}
      <div style={{ position: "relative", height: 260, background: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900') center/cover", borderRadius: "0 0 28px 28px", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 14, left: 14, right: 14, display: "flex", justifyContent: "space-between", zIndex: 2 }}>
          {showInstall ? (
            <button onClick={handleInstall} style={{ background: "#fff", border: "none", padding: "8px 14px", borderRadius: 20, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,.2)" }}>⬇️ Install</button>
          ) : (
            <div style={{ background: "#fff", padding: "8px 14px", borderRadius: 20, fontWeight: 700, fontSize: 13 }}>✅ Installé</div>
          )}
          <div style={{ background: "#fff", width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900 }}>G</div>
        </div>

        <div style={{ position: "absolute", left: 14, right: 14, top: 58, zIndex: 2, background: "rgba(255,255,255,.92)", backdropFilter: "blur(12px)", padding: 14, borderRadius: 18, display: "flex", gap: 10, fontWeight: 700 }}>
          🔍 <span style={{ color: "#666", fontWeight: 400 }}>Where to?</span><b style={{ marginLeft: "auto" }}>Agadir</b>
        </div>

        <div style={{ position: "absolute", left: 14, right: 14, bottom: 14, zIndex: 2, background: "rgba(255,255,255,.95)", backdropFilter: "blur(12px)", borderRadius: 16, padding: 10, display: "flex", alignItems: "center", gap: 10 }}>
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }} />
          <div><b style={{ fontSize: 14 }}>Ayoub • Chauffeur ⭐ 4.98</b><br /><small style={{ color: "#666" }}>Dacia Logan • 8 min away • Taghazout</small></div>
          <div style={{ marginLeft: "auto", background: "#e8f5e9", color: "#1a7f37", padding: "5px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>Disponible</div>
        </div>
      </div>

      {/* DESTINATIONS */}
      <div style={{ padding: 14 }}>
        <h3 style={{ margin: 0 }}>Destinations populaires</h3>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingTop: 10 }}>
          {dests.map((d, i) => (
            <div key={i} onClick={() => selectDest(i, d)} style={{ whiteSpace: "nowrap", background: activeChip === i ? "#111" : "#fff", color: activeChip === i ? "#fff" : "#111", border: "1px solid #e5e5e5", padding: "9px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{d.label}</div>
          ))}
        </div>
      </div>

      {/* TRANSFER FORM */}
      <div style={{ padding: "0 14px" }}>
        <div style={{ background: "#fff", borderRadius: 20, padding: 16, boxShadow: "0 4px 16px rgba(0,0,0,.06)" }}>
          <h3 style={{ margin: "0 0 12px" }}>Your Transfer</h3>
          <label style={{ fontSize: 12, color: "#888" }}>De / From</label>
          <input value={from} onChange={(e) => setFrom(e.target.value)} style={{ width: "100%", padding: 12, border: "1px solid #eee", borderRadius: 12, background: "#f9f9f9", margin: "5px 0 12px", boxSizing: "border-box" }} />
          <label style={{ fontSize: 12, color: "#888" }}>À / To</label>
          <input value={to} onChange={(e) => setTo(e.target.value)} style={{ width: "100%", padding: 12, border: "1px solid #eee", borderRadius: 12, background: "#f9f9f9", margin: "5px 0 12px", boxSizing: "border-box" }} />
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 1 }}><label style={{ fontSize: 12, color: "#888" }}>📅 Date</label><input type="date" defaultValue="2026-12-11" style={{ width: "100%", padding: 12, border: "1px solid #eee", borderRadius: 12, boxSizing: "border-box" }} /></div>
            <div style={{ flex: 1 }}><label style={{ fontSize: 12, color: "#888" }}>🕒 Heure</label><input type="time" defaultValue="15:30" style={{ width: "100%", padding: 12, border: "1px solid #eee", borderRadius: 12, boxSizing: "border-box" }} /></div>
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
            {[
              { n: "Standard", s: "4 places", m: 1 },
              { n: "Family", s: "7 places", m: 1.5 },
              { n: "VIP", s: "Luxe", m: 2 },
            ].map((v) => (
              <div key={v.n} onClick={() => setMultiplier(v.m)} style={{ flex: 1, background: multiplier === v.m ? "#fff" : "#f7f7f7", border: multiplier === v.m ? "2px solid #111" : "2px solid transparent", borderRadius: 16, padding: 10, textAlign: "center", cursor: "pointer" }}>
                <b style={{ fontSize: 13 }}>{v.n}</b><br /><small style={{ color: "#666" }}>{v.s}</small>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, background: "#111", color: "#fff", padding: "14px 16px", borderRadius: 16 }}>
            <span>Total - Prix Fixe</span><b style={{ fontSize: 22 }}>{total} MAD</b>
          </div>
          <button onClick={() => setShowDriver(true)} style={{ width: "100%", marginTop: 12, background: "#111", color: "#fff", border: "none", padding: 15, borderRadius: 16, fontWeight: 700, fontSize: 16, cursor: "pointer" }}>Demander un Transfert →</button>
          <p style={{ fontSize: 12, color: "#666", textAlign: "center", lineHeight: 1.5 }}>Prix fixe • Sans attente • Chauffeur vérifié<br />Coucher de soleil Agadir 🌇 • Taghazout • Tamraght</p>
        </div>
      </div>

      {/* DRIVER 15% MODAL */}
      {showDriver && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.6)", zIndex: 99, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div style={{ background: "#fff", width: "100%", maxWidth: 480, borderRadius: "24px 24px 0 0", padding: 20, paddingBottom: 30 }}>
            <h2 style={{ margin: 0 }}>🚖 Nouvelle Course - Pour le Chauffeur</h2>
            <p><b>{from} → {to} - {total} MAD</b></p>
            <div style={{ background: "#fff7e6", border: "1px solid #ffe2a8", padding: 12, borderRadius: 12, fontSize: 13, lineHeight: 1.5, margin: "12px 0" }}>
              <b>⚠️ Important:</b> Pour accepter cette course, vous devez payer <b>15% de commission</b> à l'application.<br /><br />Après ça, <b>vous serez payé en Cash</b> ou par la méthode que vous voulez par le client. L'application ne prend pas le reste.
            </div>
            <p>Commission à payer: <b style={{ color: "#1a7f37" }}>{commission} MAD (15%)</b></p>
            <input placeholder="💳 Numéro de carte - 4242 4242 4242 4242" style={{ width: "100%", padding: 12, border: "1px solid #ddd", borderRadius: 12, margin: "10px 0", boxSizing: "border-box" }} />
            <input placeholder="👤 Nom sur la carte" style={{ width: "100%", padding: 12, border: "1px solid #ddd", borderRadius: 12, marginBottom: 10, boxSizing: "border-box" }} />
            <div style={{ display: "flex", gap: 10 }}>
              <input placeholder="MM / AA" style={{ flex: 1, padding: 12, border: "1px solid #ddd", borderRadius: 12 }} />
              <input placeholder="CVV" style={{ flex: 1, padding: 12, border: "1px solid #ddd", borderRadius: 12 }} />
            </div>
            <button onClick={() => { alert("✅ Paiement 15% confirmé! Vous avez accepté la course. Vous serez payé en Cash par le client."); setShowDriver(false); }} style={{ background: "#1a7f37", color: "#fff", border: "none", width: "100%", padding: 15, borderRadius: 14, fontWeight: 700, marginTop: 12, cursor: "pointer" }}>Payer 15% & Accepter la Course ✅</button>
            <p style={{ fontSize: 12, color: "#666", textAlign: "center", marginTop: 10 }}>Paiement sécurisé 🔒 • Comme dans toutes les applications<br />Vous recevrez le montant total en Cash du client.</p>
            <button onClick={() => setShowDriver(false)} style={{ width: "100%", background: "none", border: "none", color: "#888", padding: 10, cursor: "pointer" }}>Annuler</button>
          </div>
        </div>
      )}

      {/* BOTTOM NAV */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", display: "flex", justifyContent: "space-around", padding: "10px 0 18px", borderTop: "1px solid #eee" }}>
        <div style={{ textAlign: "center", fontWeight: 700, fontSize: 11 }}>🏠<br />Accueil</div>
        <div style={{ textAlign: "center", color: "#888", fontSize: 11 }}>📋<br />Commandes</div>
        <div style={{ textAlign: "center", color: "#888", fontSize: 11 }}>💬<br />Chat</div>
        <div style={{ textAlign: "center", color: "#888", fontSize: 11 }}>👤<br />Profil</div>
      </div>
    </div>
  );
}
