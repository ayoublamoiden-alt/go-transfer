import { useState, useEffect } from "react";
import { supabase } from "./supabase";

const ADMIN_CODE = "1234";
const DARK = "#0A0F1E";
const GOLD = "#FF6B35";
const TEAL = "#00C2A8";
const BG = "#FFF8EC";
const GRAD = "linear-gradient(90deg,#FF6B35,#FFB627,#FFD88A,#00C2A8,#0A0F1E)";

const T = {
  fr: {
    login: "Connexion Admin", sub: "GO TRANSFER - Admin", code: "Entrez le code Admin", btn: "Connexion →",
    back: "← Retour Client", revenue: "Revenu Total", bookings: "Réservations", pending: "En attente",
    all: "Toutes les réservations", refresh: "🔄 Actualiser", accept: "✅ Accepter", done: "Terminé",
    cancel: "❌ Annuler", wa: "💬 WhatsApp Client", logout: "Déconnexion Admin", no: "Aucune réservation",
    wrong: "Code incorrect", title: "Tableau de bord Admin", drivers: "Chauffeurs", dashboard: "Tableau de bord", profile: "Profil"
  },
  ar: {
    login: "دخول الأدمن", sub: "GO TRANSFER - أدمن", code: "دخل كود الأدمن", btn: "دخول →",
    back: "← الرجوع للكليان", revenue: "مجموع الأرباح", bookings: "الحجوزات", pending: "معلق",
    all: "كل الحجوزات", refresh: "🔄 تحديث الحجوزات", accept: "✅ قبول", done: "تم",
    cancel: "❌ إلغاء", wa: "💬 واتساب الكليان", logout: "تسجيل خروج الأدمن", no: "ماكاينش حجوزات",
    wrong: "الكود غلط", title: "لوحة الأدمن", drivers: "الشيفورات", dashboard: "لوحة التحكم", profile: "حسابي"
  },
  en: {
    login: "Admin Login", sub: "GO TRANSFER - Admin", code: "Enter Admin Code", btn: "Login →",
    back: "← Back to Client", revenue: "Total Revenue", bookings: "Bookings", pending: "Pending",
    all: "All Bookings", refresh: "🔄 Refresh Bookings", accept: "✅ Accept", done: "Done",
    cancel: "❌ Cancel", wa: "💬 WhatsApp Client", logout: "Logout Admin", no: "No bookings yet",
    wrong: "Wrong code", title: "Admin Dashboard", drivers: "Drivers", dashboard: "Dashboard", profile: "Profile"
  }
};

export default function Admin({ lang, setLang, onBack }) {
  const [code, setCode] = useState("");
  const [auth, setAuth] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [tab, setTab] = useState("dashboard");
  const t = T[lang] || T.fr;

  async function load() {
    const { data } = await supabase.from("customer_bookings").select("*").order("created_at", { ascending: false }).limit(100);
    if (data) setBookings(data);
  }
  useEffect(() => { if (auth) load(); }, [auth]);

  async function update(id, status) {
    await supabase.from("customer_bookings").update({ status }).eq("id", id);
    setBookings(p => p.map(b => b.id === id ? { ...b, status } : b));
  }

  if (!auth) {
    return (
      <div style={{ minHeight: "100vh", background: DARK, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, direction: lang === "ar" ? "rtl" : "ltr" }}>
        <div style={{ background: "white", padding: 28, borderRadius: 24, maxWidth: 380, width: "100%", textAlign: "center" }}>
          <div style={{ fontSize: 44 }}>🔐</div><h2 style={{ color: DARK }}>{t.login}</h2><p style={{ color: "#888", fontSize: 13 }}>{t.sub} • Code: 1234</p>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 12 }}>
            {["fr","ar","en"].map(c => (<button key={c} onClick={() => setLang(c)} style={{ padding: "8px 14px", borderRadius: 10, border: lang === c ? "2px solid " + GOLD : "1px solid #EEE", background: lang === c ? "#FFF4E6" : "white", fontWeight: 800, cursor: "pointer" }}>{c === "fr" ? "🇫🇷 FR" : c === "ar" ? "🇲🇦 AR" : "🇬🇧 EN"}</button>))}
          </div>
          <input type="password" value={code} onChange={e => setCode(e.target.value)} placeholder={t.code} style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #EEE", textAlign: "center", fontSize: 18, boxSizing: "border-box" }} />
          <button onClick={() => code === ADMIN_CODE ? setAuth(true) : alert(t.wrong)} style={{ width: "100%", marginTop: 12, background: GRAD, color: "white", padding: 15, border: 0, borderRadius: 14, fontWeight: 900, cursor: "pointer" }}>{t.btn}</button>
          <button onClick={onBack} style={{ marginTop: 12, background: "none", border: 0, color: "#888", cursor: "pointer" }}>{t.back}</button>
        </div>
      </div>
    );
  }

  const total = bookings.reduce((s, b) => s + (b.price || 0), 0);
  const pending = bookings.filter(b => b.status === "Pending").length;
  const completed = bookings.filter(b => b.status === "Done" || b.status === "Accepted").length;

  return (
    <div style={{ fontFamily: "system-ui", background: BG, color: DARK, minHeight: "100vh", maxWidth: 520, margin: "0 auto", paddingBottom: 90, direction: lang === "ar" ? "rtl" : "ltr" }}>
      <div style={{ background: DARK, color: "white", padding: "18px 18px 22px", borderRadius: "0 0 28px 28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><div style={{ fontSize: 12, opacity: 0.7 }}>{t.sub}</div><div style={{ fontSize: 22, fontWeight: 900 }}>👋 Ayoub • {t.title}</div></div>
          <div style={{ display: "flex", gap: 4, background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: 3 }}>
            {["fr","ar","en"].map(c => (<button key={c} onClick={() => setLang(c)} style={{ padding: "6px 8px", borderRadius: 8, border: 0, background: lang === c ? "white" : "transparent", color: lang === c ? DARK : "white", fontSize: 11, fontWeight: 800, cursor: "pointer", textTransform: "uppercase" }}>{c}</button>))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          <div style={{ flex: 1.2, background: "white", color: DARK, padding: 14, borderRadius: 16 }}><div style={{ fontSize: 12, color: "#888" }}>💰 {t.revenue}</div><div style={{ fontSize: 24, fontWeight: 900 }}>{total} MAD</div><div style={{ fontSize: 11, color: TEAL }}>✅ {completed} {t.done}</div></div>
          <div style={{ flex: 1, background: "white", color: DARK, padding: 14, borderRadius: 16 }}><div style={{ fontSize: 12, color: "#888" }}>📋 {t.bookings}</div><div style={{ fontSize: 24, fontWeight: 900 }}>{bookings.length}</div><div style={{ fontSize: 11, color: GOLD }}>🟡 {pending} {t.pending}</div></div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button onClick={load} style={{ flex: 1, background: "white", color: DARK, padding: 12, border: 0, borderRadius: 12, fontWeight: 800, cursor: "pointer" }}>{t.refresh}</button>
          <button onClick={onBack} style={{ background: "white", color: DARK, border: 0, padding: "12px 14px", borderRadius: 12, fontWeight: 800, cursor: "pointer" }}>{t.back}</button>
        </div>
      </div>
      <div style={{ padding: "16px 18px" }}>
        <h3 style={{ margin: "4px 0 12px" }}>📋 {t.all}</h3>
        {bookings.length === 0 && <div style={{ background: "white", padding: 16, borderRadius: 16, textAlign: "center", color: "#888" }}>{t.no}</div>}
        {bookings.map((b, i) => (
          <div key={b.id} style={{ background: "white", borderRadius: 18, padding: 16, marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><div><div style={{ fontSize: 11, color: "#999", fontWeight: 700 }}>#GT-{1000 + i} • {b.travel_date} • {b.travel_time}</div><b>{b.pickup} → {b.dropoff}</b></div><div style={{ textAlign: "right" }}><b style={{ color: GOLD }}>{b.price} MAD</b><div style={{ fontSize: 11, padding: "4px 8px", borderRadius: 20, background: b.status === "Pending" ? "#FFF4E6" : "#E6F7F3", color: b.status === "Pending" ? GOLD : TEAL, fontWeight: 800 }}>{b.status}</div></div></div>
            <div style={{ fontSize: 13, color: "#666", marginTop: 8 }}>👤 {b.name} • 📱 {b.phone} • 💵 Cash • 👥 {b.passengers || 2}</div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button onClick={() => update(b.id, "Accepted")} style={{ flex: 1, background: "#22C55E", color: "white", padding: 11, border: 0, borderRadius: 10, fontWeight: 800, cursor: "pointer" }}>{t.accept}</button>
              <button onClick={() => update(b.id, "Done")} style={{ flex: 1, background: DARK, color: "white", padding: 11, border: 0, borderRadius: 10, fontWeight: 800, cursor: "pointer" }}>{t.done}</button>
              <button onClick={() => update(b.id, "Cancelled")} style={{ flex: 1, background: "#FEE2E2", color: "#EF4444", padding: 11, border: 0, borderRadius: 10, fontWeight: 800, cursor: "pointer" }}>{t.cancel}</button>
            </div>
            <a href={`https://wa.me/${(b.phone || "").replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hello " + b.name + ", your transfer " + b.pickup + " -> " + b.dropoff + " is " + b.status)}`} target="_blank" rel="noreferrer" style={{ display: "block", textAlign: "center", marginTop: 10, background: "#25D366", color: "white", padding: 11, borderRadius: 10, textDecoration: "none", fontWeight: 800 }}>{t.wa}</a>
          </div>
        ))}
        <button onClick={() => { setAuth(false); onBack(); }} style={{ width: "100%", background: "white", padding: 14, border: "1px solid #EEE", borderRadius: 14, fontWeight: 800, cursor: "pointer" }}>{t.logout}</button>
      </div>
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 520, background: "white", borderTop: "1px solid #F5E6D0", padding: "10px 20px 14px", display: "flex", justifyContent: "space-between", zIndex: 50, boxSizing: "border-box" }}>
        {[["📊", t.dashboard, "dashboard"], ["📋", t.bookings, "bookings"], ["🚗", t.drivers, "drivers"], ["👤", t.profile, "profile"]].map(([e, l, v]) => (<button key={v} onClick={() => { setTab(v); if (v === "profile") setAuth(false); }} style={{ background: "transparent", border: 0, cursor: "pointer", textAlign: "center", color: tab === v ? GOLD : "#888", flex: 1 }}><div style={{ fontSize: 22 }}>{e}</div><div style={{ fontSize: 11 }}>{l}</div></button>))}
      </div>
    </div>
  );
}
