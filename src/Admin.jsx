import { useState, useEffect } from "react";
import { supabase } from "./supabase";

const WHATSAPP = "212695205007";
const ADMIN_CODE = "1234";
const BG = "#FFF8EC";
const CARD = "#FFFFFF";
const DARK = "#0A0F1E";
const GOLD = "#FF6B35";
const TEAL = "#00C2A8";
const GRAD = "linear-gradient(90deg,#FF6B35,#FFB627,#FFD88A,#00C2A8,#0A0F1E)";
const GRAD_TEXT = "linear-gradient(90deg,#FF6B35,#FFB627,#00C2A8)";

const TEXT = {
  fr: {
    where: "Where to?", transfer: "Your Transfer", whereHow: "Where to & for how much?",
    from: "From", to: "To", share: "Share your ride", request: "Request a car", parcel: "Send parcel",
    price: "Ride Price", book: "Book Now →", name: "👤 Nom", phone: "📱 WhatsApp", cash: "💵 Cash on Arrival",
    live: "Live", route: "Route", home: "Home", orders: "Orders", chat: "Chat", profile: "Profile",
    sunset: "Agadir Sunset 🌅", driver: "Driver", seats: "seats", luxury: "Luxury", min: "min",
    cancel: "Free cancellation", secure: "Secure payment • 24/7 support", back: "← Back to Home",
    reserved: "Réservé!", confirm: "💬 Confirmer WhatsApp", another: "Réserver un autre →",
    // Admin
    adminTitle: "Admin Dashboard", adminSub: "GO TRANSFER - Admin", adminLogin: "Admin Login",
    adminCode: "Enter Admin Code", loginBtn: "Login →", backClient: "← Back to Client",
    totalRevenue: "Total Revenue", bookings: "Bookings", pending: "Pending", allBookings: "All Bookings",
    refresh: "🔄 Refresh Bookings", accept: "✅ Accept", doneBtn: "Done", cancelBtn: "❌ Cancel",
    whatsappClient: "💬 WhatsApp Client", logout: "Logout Admin", noBookings: "No bookings yet - Faites une réservation",
    // Driver
    driverTitle: "Driver Mode 🚗", hello: "👋 Hello, Ayoub", earnings: "Earnings Today", rating: "Rating",
    online: "🟢 ONLINE", offline: "🔴 OFFLINE", backToClient: "← Back to Client", accepted: "✅ Accepted",
    decline: "❌ Decline", driverBtn: "🚗 Driver mode →", adminBtn: "🔐 Admin →",
    // Menu
    cityRides: "🚗 City rides ›", orderHistory: "🕐 Order history ›", couriers: "📦 Couriers ›",
    city2city: "🌍 City to City ›", saved: "🔖 Saved places ›", freight: "🚛 Freight ›",
    notif: "🔔 Notifications ›", safety: "🛡️ Safety ›", settings: "⚙️ Settings ›", support: "💬 Support ›",
    orderHistTitle: "Order history", courierTitle: "Couriers", city2cityTitle: "City to City",
    savedTitle: "Saved places", freightTitle: "Freight", notifTitle: "Notifications", safetyTitle: "Safety", settingsTitle: "Settings",
    sendParcel: "Send Parcel 📦", verified: "✅ Verified • ⭐ 4.98 • 📍 Live GPS", notifMsg: "✅ Driver Ayoub is 8 min away",
    codeWrong: "Code incorrect", dashboard: "Dashboard", drivers: "Drivers"
  },
  ar: {
    where: "فين غادي؟", transfer: "الرحلة ديالك", whereHow: "فين غادي و شحال؟",
    from: "من", to: "إلى", share: "شارك الرحلة", request: "طلب سيارة", parcel: "إرسال طرد",
    price: "ثمن الرحلة", book: "حجز الآن →", name: "👤 الاسم", phone: "📱 واتساب", cash: "💵 الخلاص كاش",
    live: "مباشر", route: "المسار", home: "الرئيسية", orders: "طلباتي", chat: "الدردشة", profile: "حسابي",
    sunset: "غروب أكادير 🌅", driver: "السائق", seats: "مقاعد", luxury: "فاخر", min: "دقيقة",
    cancel: "إلغاء مجاني", secure: "دفع آمن • دعم 24/7", back: "← الرجوع للرئيسية",
    reserved: "تم الحجز!", confirm: "💬 تأكيد واتساب", another: "حجز آخر →",
    adminTitle: "لوحة الأدمن", adminSub: "GO TRANSFER - أدمن", adminLogin: "دخول الأدمن",
    adminCode: "دخل كود الأدمن", loginBtn: "دخول →", backClient: "← الرجوع للكليان",
    totalRevenue: "مجموع الأرباح", bookings: "الحجوزات", pending: "معلق", allBookings: "كل الحجوزات",
    refresh: "🔄 تحديث الحجوزات", accept: "✅ قبول", doneBtn: "تم", cancelBtn: "❌ إلغاء",
    whatsappClient: "💬 واتساب الكليان", logout: "تسجيل خروج الأدمن", noBookings: "ماكاينش حجوزات - دير حجز من الكليان",
    driverTitle: "وضع الشيفور 🚗", hello: "👋 سلام، أيوب", earnings: "أرباح اليوم", rating: "التقييم",
    online: "🟢 متاح", offline: "🔴 غير متاح", backToClient: "← الرجوع للكليان", accepted: "✅ تم القبول",
    decline: "❌ رفض", driverBtn: "🚗 وضع الشيفور →", adminBtn: "🔐 أدمن →",
    cityRides: "🚗 رحلات المدينة ›", orderHistory: "🕐 تاريخ الطلبات ›", couriers: "📦 الطرود ›",
    city2city: "🌍 بين المدن ›", saved: "🔖 أماكن محفوظة ›", freight: "🚛 الشحن ›",
    notif: "🔔 الإشعارات ›", safety: "🛡️ الأمان ›", settings: "⚙️ الإعدادات ›", support: "💬 الدعم ›",
    orderHistTitle: "تاريخ الطلبات", courierTitle: "الطرود", city2cityTitle: "بين المدن",
    savedTitle: "أماكن محفوظة", freightTitle: "الشحن", notifTitle: "الإشعارات", safetyTitle: "الأمان", settingsTitle: "الإعدادات",
    sendParcel: "إرسال طرد 📦", verified: "✅ موثق • ⭐ 4.98 • 📍 GPS مباشر", notifMsg: "✅ الشيفور أيوب على بعد 8 دقائق",
    codeWrong: "الكود غلط", dashboard: "لوحة التحكم", drivers: "الشيفورات"
  },
  en: {
    where: "Where to?", transfer: "Your Transfer", whereHow: "Where to & for how much?",
    from: "From", to: "To", share: "Share your ride", request: "Request a car", parcel: "Send parcel",
    price: "Ride Price", book: "Book Now →", name: "👤 Name", phone: "📱 WhatsApp", cash: "💵 Cash on Arrival",
    live: "Live", route: "Route", home: "Home", orders: "Orders", chat: "Chat", profile: "Profile",
    sunset: "Agadir Sunset 🌅", driver: "Driver", seats: "seats", luxury: "Luxury", min: "min",
    cancel: "Free cancellation", secure: "Secure payment • 24/7 support", back: "← Back to Home",
    reserved: "Booked!", confirm: "💬 Confirm WhatsApp", another: "Book another →",
    adminTitle: "Admin Dashboard", adminSub: "GO TRANSFER - Admin", adminLogin: "Admin Login",
    adminCode: "Enter Admin Code", loginBtn: "Login →", backClient: "← Back to Client",
    totalRevenue: "Total Revenue", bookings: "Bookings", pending: "Pending", allBookings: "All Bookings",
    refresh: "🔄 Refresh Bookings", accept: "✅ Accept", doneBtn: "Done", cancelBtn: "❌ Cancel",
    whatsappClient: "💬 WhatsApp Client", logout: "Logout Admin", noBookings: "No bookings yet - Make a booking from Client",
    driverTitle: "Driver Mode 🚗", hello: "👋 Hello, Ayoub", earnings: "Earnings Today", rating: "Rating",
    online: "🟢 ONLINE", offline: "🔴 OFFLINE", backToClient: "← Back to Client", accepted: "✅ Accepted",
    decline: "❌ Decline", driverBtn: "🚗 Driver mode →", adminBtn: "🔐 Admin →",
    cityRides: "🚗 City rides ›", orderHistory: "🕐 Order history ›", couriers: "📦 Couriers ›",
    city2city: "🌍 City to City ›", saved: "🔖 Saved places ›", freight: "🚛 Freight ›",
    notif: "🔔 Notifications ›", safety: "🛡️ Safety ›", settings: "⚙️ Settings ›", support: "💬 Support ›",
    orderHistTitle: "Order history", courierTitle: "Couriers", city2cityTitle: "City to City",
    savedTitle: "Saved places", freightTitle: "Freight", notifTitle: "Notifications", safetyTitle: "Safety", settingsTitle: "Settings",
    sendParcel: "Send Parcel 📦", verified: "✅ Verified • ⭐ 4.98 • 📍 Live GPS", notifMsg: "✅ Driver Ayoub is 8 min away",
    codeWrong: "Wrong code", dashboard: "Dashboard", drivers: "Drivers"
  }
};

function LogoVideo({ size = 120 }) {
  return (
    <div style={{ textAlign: "center" }}>
      <svg width={size} height={size} viewBox="0 0 220 220" fill="none" style={{ display: "block", margin: "0 auto" }}>
        <defs><linearGradient id="gMain" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#FFB627" /><stop offset="35%" stopColor="#FF6B35" /><stop offset="60%" stopColor="#00C2A8" /><stop offset="100%" stopColor="#0A0F1E" /></linearGradient></defs>
        <path d="M 165 55 A 80 80 0 1 0 168 165 L 168 115 L 118 115" stroke="url(#gMain)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 165 115 C 155 115 148 123 148 132 C 148 145 165 162 165 162 C 165 162 182 145 182 132 C 182 123 175 115 165 115 Z" fill="#00C2A8" />
        <circle cx="165" cy="132" r="7" fill="white" />
      </svg>
      <div style={{ fontSize: 24, fontWeight: 900, color: "#1A1A1A", letterSpacing: 3, lineHeight: 1, marginTop: -8 }}>GO TRANSFER</div>
    </div>
  );
}

const ANIM = `
@keyframes drawG { 0% { stroke-dashoffset: 700; opacity: 0; } 100% { stroke-dashoffset: 0; opacity: 1; } }
@keyframes pinDrop { 0% { opacity: 0; transform: translateY(-40px) scale(0.5); } 100% { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes textUp { 0% { opacity: 0; transform: translateY(20px); } 100% { opacity: 1; transform: translateY(0); } }
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.drawG { stroke-dasharray: 700; animation: drawG 1.5s ease forwards; }
.pinDrop { animation: pinDrop 0.6s ease forwards; }
.textUp { animation: textUp 0.8s ease forwards; }
.fadeIn { animation: fadeIn 0.5s ease; }
`;

export default function App() {
  const [splash, setSplash] = useState(true);
  const [step, setStep] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState("fr");
  const [view, setView] = useState("home");
  const [driverMode, setDriverMode] = useState(false);
  const [driverOnline, setDriverOnline] = useState(true);
  const [driverEarnings, setDriverEarnings] = useState(897);
  const [adminMode, setAdminMode] = useState(false);
  const [adminCode, setAdminCode] = useState("");
  const [adminAuth, setAdminAuth] = useState(false);
  const [adminBookings, setAdminBookings] = useState([]);
  const [adminTab, setAdminTab] = useState("dashboard");
  const [requests, setRequests] = useState([
    { id: 1, from: "Agadir Airport", to: "Taghazout", price: 299, name: "Sara", phone: "+212 6 12 34 56 78", time: "15:30", status: "new" },
    { id: 2, from: "Agadir", to: "Tamraght", price: 199, name: "Mehdi", phone: "+212 6 98 76 54 32", time: "16:00", status: "new" }
  ]);
  const [pickup, setPickup] = useState("Agadir Airport");
  const [dropoff, setDropoff] = useState("Taghazout");
  const [date, setDate] = useState("2026-12-11");
  const [time, setTime] = useState("15:30");
  const [passengers, setPassengers] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("Standard");
  const [done, setDone] = useState(false);
  const [mapMode, setMapMode] = useState("live");
  const [tab, setTab] = useState("home");
  const t = TEXT[lang];

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 200);
    const t2 = setTimeout(() => setStep(2), 1600);
    const t3 = setTimeout(() => setStep(3), 2400);
    const t4 = setTimeout(() => setSplash(false), 4200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []);

  async function loadAdmin() {
    const { data } = await supabase.from("customer_bookings").select("*").order("created_at", { ascending: false }).limit(100);
    if (data) setAdminBookings(data);
  }

  function goHome() { setMenuOpen(false); setView("home"); setTab("home"); setDriverMode(false); setAdminMode(false); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function openView(v) { setMenuOpen(false); setView(v); setDriverMode(false); setAdminMode(false); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function enterDriverMode() { setMenuOpen(false); setDriverMode(true); setView("driver"); setAdminMode(false); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function enterAdmin() { setMenuOpen(false); setAdminMode(true); setView("admin"); setDriverMode(false); loadAdmin(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function acceptRequest(id) { const r = requests.find(x => x.id === id); setRequests(prev => prev.map(x => x.id === id ? { ...x, status: "accepted" } : x)); if (r) { setDriverEarnings(p => p + r.price); } }
  function declineRequest(id) { setRequests(prev => prev.map(x => x.id === id ? { ...x, status: "declined" } : x)); }
  async function updateBookingStatus(id, status) {
    await supabase.from("customer_bookings").update({ status }).eq("id", id);
    setAdminBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  }
  function getPrice() {
    const map = { "Agadir Airport->Agadir": 219, "Agadir Airport->Aourir": 249, "Agadir Airport->Taghazout": 299, "Agadir Airport->Tamraght": 299, "Agadir Airport->Marrakech": 680, "Agadir Airport->Essaouira": 480 };
    let b = map[pickup + "->" + dropoff] || 299;
    if (vehicle === "Family") b = Math.round(b * 1.33);
    if (vehicle === "VIP") b = Math.round(b * 1.67);
    return b;
  }
  const price = getPrice();
  const input = { width: "100%", padding: "14px 16px", borderRadius: 14, border: "1px solid #F5E6D0", background: "#FFFBF5", color: DARK, margin: "6px 0 12px", fontSize: 15, boxSizing: "border-box", outline: "none" };
  const waLink = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hello GoTransfer! " + pickup + " -> " + dropoff + " - " + price + " MAD - " + name);
  async function handleBook(e) {
    e.preventDefault();
    await supabase.from("customer_bookings").insert([{ pickup, dropoff, travel_date: date, travel_time: time, passengers: Number(passengers), name, phone, price, status: "Pending", driver: "Any Driver", payment_method: "Cash on Arrival" }]);
    setDone(true);
  }

  if (splash) {
    return (
      <div style={{ minHeight: "100vh", background: "#F5F0E8", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <style>{ANIM}</style>
        <div style={{ textAlign: "center" }}>
          {step >= 1 && <svg width="240" height="240" viewBox="0 0 220 220" fill="none" style={{ display: "block", margin: "0 auto" }}><defs><linearGradient id="gVideo" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#FFB627" /><stop offset="35%" stopColor="#FF6B35" /><stop offset="60%" stopColor="#00C2A8" /><stop offset="100%" stopColor="#0A0F1E" /></linearGradient></defs><path className="drawG" d="M 165 55 A 80 80 0 1 0 168 165 L 168 115 L 118 115" stroke="url(#gVideo)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />{step >= 2 && <g className="pinDrop"><path d="M 165 115 C 155 115 148 123 148 132 C 148 145 165 162 165 162 C 165 162 182 145 182 132 C 182 123 175 115 165 115 Z" fill="#00C2A8" /><circle cx="165" cy="132" r="7" fill="white" /></g>}</svg>}
          {step >= 3 && <div className="textUp" style={{ marginTop: -10 }}><div style={{ fontSize: 36, fontWeight: 900, color: "#1A1A1A", letterSpacing: 4 }}>GO TRANSFER</div></div>}
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div style={{ minHeight: "100vh", background: BG, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, color: DARK }}>
        <div style={{ background: CARD, padding: 28, borderRadius: 28, textAlign: "center", maxWidth: 420, width: "100%" }}>
          <LogoVideo size={120} /><div style={{ fontSize: 50 }}>✅</div><h2>{t.reserved} {name}</h2><p>{pickup} → {dropoff} • {price} MAD • 💵 Cash</p>
          <a href={waLink} target="_blank" rel="noreferrer" style={{ display: "block", background: "#25D366", color: "white", padding: 15, borderRadius: 16, textDecoration: "none", fontWeight: 900 }}>{t.confirm}</a>
          <button onClick={() => { setDone(false); goHome(); }} style={{ marginTop: 12, background: "none", border: 0, color: "#888", cursor: "pointer" }}>{t.another}</button>
        </div>
      </div>
    );
  }

  // ===== ADMIN =====
  if (adminMode) {
    if (!adminAuth) {
      return (
        <div style={{ minHeight: "100vh", background: DARK, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, direction: lang === "ar" ? "rtl" : "ltr" }}>
          <div style={{ background: "white", padding: 28, borderRadius: 24, maxWidth: 380, width: "100%", textAlign: "center" }}>
            <div style={{ fontSize: 44 }}>🔐</div><h2 style={{ color: DARK }}>{t.adminLogin}</h2>
            <p style={{ color: "#888", fontSize: 13 }}>{t.adminSub} • Code: 1234</p>
            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 12 }}>
              {["fr","ar","en"].map(c => (<button key={c} onClick={() => setLang(c)} style={{ padding: "8px 14px", borderRadius: 10, border: lang === c ? "2px solid " + GOLD : "1px solid #EEE", background: lang === c ? "#FFF4E6" : "white", fontWeight: 800, cursor: "pointer", textTransform: "uppercase" }}>{c === "fr" ? "🇫🇷 FR" : c === "ar" ? "🇲🇦 AR" : "🇬🇧 EN"}</button>))}
            </div>
            <input type="password" value={adminCode} onChange={e => setAdminCode(e.target.value)} placeholder={t.adminCode} style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #EEE", textAlign: "center", fontSize: 18, boxSizing: "border-box" }} />
            <button onClick={() => { if (adminCode === ADMIN_CODE) { setAdminAuth(true); loadAdmin(); } else alert(t.codeWrong); }} style={{ width: "100%", marginTop: 12, background: GRAD, color: "white", padding: 15, border: 0, borderRadius: 14, fontWeight: 900, cursor: "pointer" }}>{t.loginBtn}</button>
            <button onClick={goHome} style={{ marginTop: 12, background: "none", border: 0, color: "#888", cursor: "pointer" }}>{t.backClient}</button>
          </div>
        </div>
      );
    }
    const total = adminBookings.reduce((s, b) => s + (b.price || 0), 0);
    const pending = adminBookings.filter(b => b.status === "Pending").length;
    const completed = adminBookings.filter(b => b.status === "Done" || b.status === "Accepted").length;
    return (
      <div style={{ fontFamily: "system-ui", background: BG, color: DARK, minHeight: "100vh", maxWidth: 520, margin: "0 auto", paddingBottom: 90, direction: lang === "ar" ? "rtl" : "ltr" }}>
        <style>{ANIM}</style>
        <div style={{ background: DARK, color: "white", padding: "18px 18px 22px", borderRadius: "0 0 28px 28px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><div style={{ fontSize: 12, opacity: 0.7 }}>{t.adminSub}</div><div style={{ fontSize: 22, fontWeight: 900 }}>👋 Ayoub • {t.adminTitle}</div></div>
            <div style={{ display: "flex", gap: 4, background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: 3 }}>
              {["fr","ar","en"].map(c => (<button key={c} onClick={() => setLang(c)} style={{ padding: "6px 8px", borderRadius: 8, border: 0, background: lang === c ? "white" : "transparent", color: lang === c ? DARK : "white", fontSize: 11, fontWeight: 800, cursor: "pointer", textTransform: "uppercase" }}>{c}</button>))}
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <div style={{ flex: 1.2, background: "white", color: DARK, padding: 14, borderRadius: 16 }}><div style={{ fontSize: 12, color: "#888" }}>💰 {t.totalRevenue}</div><div style={{ fontSize: 24, fontWeight: 900 }}>{total} MAD</div><div style={{ fontSize: 11, color: TEAL }}>✅ {completed} {t.doneBtn}</div></div>
            <div style={{ flex: 1, background: "white", color: DARK, padding: 14, borderRadius: 16 }}><div style={{ fontSize: 12, color: "#888" }}>📋 {t.bookings}</div><div style={{ fontSize: 24, fontWeight: 900 }}>{adminBookings.length}</div><div style={{ fontSize: 11, color: GOLD }}>🟡 {pending} {t.pending}</div></div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button onClick={loadAdmin} style={{ flex: 1, background: "white", color: DARK, padding: 12, border: 0, borderRadius: 12, fontWeight: 800, cursor: "pointer" }}>{t.refresh}</button>
            <button onClick={goHome} style={{ background: "white", color: DARK, border: 0, padding: "12px 14px", borderRadius: 12, fontWeight: 800, cursor: "pointer" }}>{t.backClient}</button>
          </div>
        </div>
        <div style={{ padding: "16px 18px" }}>
          <h3 style={{ margin: "4px 0 12px" }}>📋 {t.allBookings}</h3>
          {adminBookings.length === 0 && <div style={{ background: "white", padding: 16, borderRadius: 16, textAlign: "center", color: "#888" }}>{t.noBookings}</div>}
          {adminBookings.map((b, i) => (
            <div key={b.id} className="fadeIn" style={{ background: "white", borderRadius: 18, padding: 16, marginBottom: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div><div style={{ fontSize: 11, color: "#999", fontWeight: 700 }}>#GT-{1000 + i} • {b.travel_date || "2026-12-11"} • {b.travel_time || "15:30"}</div><b style={{ fontSize: 16 }}>{b.pickup} → {b.dropoff}</b></div>
                <div style={{ textAlign: "right" }}><b style={{ color: GOLD, fontSize: 18 }}>{b.price} MAD</b><div style={{ fontSize: 11, padding: "4px 8px", borderRadius: 20, background: b.status === "Pending" ? "#FFF4E6" : b.status === "Cancelled" ? "#FEE2E2" : "#E6F7F3", color: b.status === "Pending" ? GOLD : b.status === "Cancelled" ? "#EF4444" : TEAL, fontWeight: 800, display: "inline-block", marginTop: 4 }}>{b.status}</div></div>
              </div>
              <div style={{ fontSize: 13, color: "#666", marginTop: 8 }}>👤 {b.name} • 📱 {b.phone} • 💵 Cash • 👥 {b.passengers || 2}</div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <button onClick={() => updateBookingStatus(b.id, "Accepted")} style={{ flex: 1, background: "#22C55E", color: "white", padding: 11, border: 0, borderRadius: 10, fontWeight: 800, cursor: "pointer" }}>{t.accept}</button>
                <button onClick={() => updateBookingStatus(b.id, "Done")} style={{ flex: 1, background: DARK, color: "white", padding: 11, border: 0, borderRadius: 10, fontWeight: 800, cursor: "pointer" }}>{t.doneBtn}</button>
                <button onClick={() => updateBookingStatus(b.id, "Cancelled")} style={{ flex: 1, background: "#FEE2E2", color: "#EF4444", padding: 11, border: 0, borderRadius: 10, fontWeight: 800, cursor: "pointer" }}>{t.cancelBtn}</button>
              </div>
              <a href={`https://wa.me/${(b.phone || "").replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hello " + b.name + ", your transfer " + b.pickup + " -> " + b.dropoff + " is " + b.status)}`} target="_blank" rel="noreferrer" style={{ display: "block", textAlign: "center", marginTop: 10, background: "#25D366", color: "white", padding: 11, borderRadius: 10, textDecoration: "none", fontWeight: 800 }}>{t.whatsappClient}</a>
            </div>
          ))}
          <button onClick={() => { setAdminAuth(false); goHome(); }} style={{ width: "100%", background: "white", padding: 14, border: "1px solid #EEE", borderRadius: 14, fontWeight: 800, cursor: "pointer" }}>{t.logout}</button>
        </div>
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 520, background: "white", borderTop: "1px solid #F5E6D0", padding: "10px 20px 14px", display: "flex", justifyContent: "space-between", zIndex: 50, boxSizing: "border-box" }}>
          {[["📊", t.dashboard, "dashboard"], ["📋", t.bookings, "bookings"], ["🚗", t.drivers, "drivers"], ["👤", t.profile, "profile"]].map(([e, l, v]) => (<button key={v} onClick={() => { setAdminTab(v); if (v === "profile") setAdminAuth(false); }} style={{ background: "transparent", border: 0, cursor: "pointer", textAlign: "center", color: adminTab === v ? GOLD : "#888", flex: 1 }}><div style={{ fontSize: 22 }}>{e}</div><div style={{ fontSize: 11 }}>{l}</div></button>))}
        </div>
      </div>
    );
  }

  // ===== DRIVER =====
  if (driverMode) {
    return (
      <div style={{ fontFamily: "system-ui", background: DARK, color: "white", minHeight: "100vh", maxWidth: 520, margin: "0 auto", paddingBottom: 90, direction: lang === "ar" ? "rtl" : "ltr" }}>
        <div style={{ padding: "16px 18px", background: GRAD, borderRadius: "0 0 28px 28px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><div style={{ fontSize: 13, opacity: 0.9 }}>{t.hello}</div><div style={{ fontSize: 22, fontWeight: 900 }}>{t.driverTitle}</div></div>
            <button onClick={goHome} style={{ background: "white", color: DARK, border: 0, padding: "10px 14px", borderRadius: 14, fontWeight: 800, cursor: "pointer" }}>{t.backToClient}</button>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            {["fr","ar","en"].map(c => (<button key={c} onClick={() => setLang(c)} style={{ padding: "6px 10px", borderRadius: 10, border: 0, background: lang === c ? "white" : "rgba(255,255,255,0.3)", color: lang === c ? DARK : "white", fontWeight: 800, cursor: "pointer", textTransform: "uppercase", fontSize: 11 }}>{c}</button>))}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            <div style={{ flex: 1, background: "rgba(255,255,255,0.95)", color: DARK, padding: 14, borderRadius: 16 }}><div style={{ fontSize: 12, color: "#888" }}>{t.earnings}</div><div style={{ fontSize: 26, fontWeight: 900 }}>{driverEarnings} MAD</div></div>
            <div style={{ flex: 1, background: "rgba(255,255,255,0.95)", color: DARK, padding: 14, borderRadius: 16 }}><div style={{ fontSize: 12, color: "#888" }}>{t.rating}</div><div style={{ fontSize: 26, fontWeight: 900 }}>⭐ 4.98</div></div>
          </div>
          <button onClick={() => setDriverOnline(!driverOnline)} style={{ width: "100%", marginTop: 12, background: driverOnline ? "#22C55E" : "#EF4444", color: "white", padding: 14, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 16, cursor: "pointer" }}>{driverOnline ? t.online : t.offline}</button>
        </div>
        <div style={{ padding: "16px 18px" }}>
          {requests.map(r => (
            <div key={r.id} style={{ background: "white", color: DARK, borderRadius: 20, padding: 16, marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><b>{r.from} → {r.to}</b><b style={{ color: GOLD }}>{r.price} MAD</b></div>
              <div style={{ fontSize: 13, color: "#666", marginTop: 6 }}>👤 {r.name} • {r.time} • 💵 Cash</div>
              {r.status === "new" && driverOnline && <div style={{ display: "flex", gap: 8, marginTop: 12 }}><button onClick={() => acceptRequest(r.id)} style={{ flex: 1, background: "#22C55E", color: "white", padding: 12, border: 0, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>{t.accept}</button><button onClick={() => declineRequest(r.id)} style={{ flex: 1, background: "#F5F5F5", padding: 12, border: 0, borderRadius: 12, fontWeight: 800, cursor: "pointer" }}>{t.decline}</button></div>}
              {r.status === "accepted" && <div style={{ marginTop: 12, background: "#E6F7F3", color: TEAL, padding: 10, borderRadius: 12, fontWeight: 800, textAlign: "center" }}>{t.accepted}</div>}
            </div>
          ))}
          <button onClick={goHome} style={{ width: "100%", background: "white", color: DARK, padding: 15, border: 0, borderRadius: 14, fontWeight: 900, cursor: "pointer" }}>{t.backToClient}</button>
        </div>
      </div>
    );
  }

  function renderView() {
    const box = { background: CARD, borderRadius: 24, padding: 20, margin: "16px 18px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" };
    const backBtn = <button onClick={goHome} style={{ background: DARK, color: "white", border: 0, padding: "12px 16px", borderRadius: 14, fontWeight: 800, cursor: "pointer", width: "100%", marginTop: 14 }}>{t.back}</button>;
    if (view === "orders") return <div style={box}><div style={{ fontSize: 40 }}>🕐</div><h2>{t.orderHistTitle}</h2><div style={{ background: BG, padding: 14, borderRadius: 14, marginTop: 12 }}><b>Agadir Airport → Taghazout</b><div style={{ fontSize: 13, color: "#666" }}>299 MAD • Cash • Pending</div></div>{backBtn}</div>;
    if (view === "couriers") return <div style={box}><div style={{ fontSize: 40 }}>📦</div><h2>{t.courierTitle}</h2><input placeholder={t.from} style={input} /><input placeholder={t.to} style={input} /><button onClick={goHome} style={{ width: "100%", background: GRAD, color: "white", padding: 15, border: 0, borderRadius: 14, fontWeight: 900, cursor: "pointer" }}>{t.sendParcel}</button>{backBtn}</div>;
    if (view === "city2city") return <div style={box}><div style={{ fontSize: 40 }}>🌍</div><h2>{t.city2cityTitle}</h2>{[["Agadir → Marrakech", "680 MAD"]].map(([l, p]) => (<button key={l} onClick={() => { setDropoff("Marrakech"); setView("home"); }} style={{ display: "flex", justifyContent: "space-between", width: "100%", padding: 14, marginTop: 8, borderRadius: 14, border: "1px solid #F5E6D0", background: BG, fontWeight: 800, cursor: "pointer" }}><span>{l}</span><span>{p}</span></button>))}{backBtn}</div>;
    if (view === "saved") return <div style={box}><div style={{ fontSize: 40 }}>🔖</div><h2>{t.savedTitle}</h2>{backBtn}</div>;
    if (view === "freight") return <div style={box}><div style={{ fontSize: 40 }}>🚛</div><h2>{t.freightTitle}</h2><div style={{ background: BG, padding: 14, borderRadius: 14 }}>🚛 Van • 350 MAD • Cash</div>{backBtn}</div>;
    if (view === "notifications") return <div style={box}><div style={{ fontSize: 40 }}>🔔</div><h2>{t.notifTitle}</h2><div style={{ background: BG, padding: 14, borderRadius: 14, marginTop: 8 }}>{t.notifMsg}</div>{backBtn}</div>;
    if (view === "safety") return <div style={box}><div style={{ fontSize: 40 }}>🛡️</div><h2>{t.safetyTitle}</h2><div style={{ background: "#E6F7F3", padding: 14, borderRadius: 14 }}>{t.verified}</div>{backBtn}</div>;
    if (view === "settings") return <div style={box}><div style={{ fontSize: 40 }}>⚙️</div><h2>{t.settingsTitle}</h2><div style={{ display: "flex", gap: 8 }}>{[{ code: "fr", label: "🇫🇷 FR" }, { code: "ar", label: "🇲🇦 AR" }, { code: "en", label: "🇬🇧 EN" }].map(l => (<button key={l.code} onClick={() => setLang(l.code)} style={{ flex: 1, padding: 12, borderRadius: 12, border: lang === l.code ? "2px solid " + GOLD : "1px solid #F5E6D0", background: lang === l.code ? "#FFF4E6" : "white", fontWeight: 800, cursor: "pointer" }}>{l.label}</button>))}</div>{backBtn}</div>;
    return null;
  }

  return (
    <div style={{ fontFamily: "system-ui", background: BG, color: DARK, minHeight: "100vh", maxWidth: 520, margin: "0 auto", position: "relative", paddingBottom: 90, direction: lang === "ar" ? "rtl" : "ltr" }}>
      <style>{ANIM}</style>
      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(10,15,30,0.4)", zIndex: 100 }} onClick={() => setMenuOpen(false)}>
          <div style={{ width: 330, maxWidth: "88vw", height: "100%", background: "white", padding: 20, overflowY: "auto", display: "flex", flexDirection: "column" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: 16, borderBottom: "1px solid #F5E6D0" }}>
              <div onClick={goHome} style={{ width: 60, height: 60, background: "#FFF8EC", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", cursor: "pointer" }}><LogoVideo size={60} /></div>
              <div onClick={goHome} style={{ cursor: "pointer" }}><div style={{ fontSize: 18, fontWeight: 800 }}>Ayoub</div><div style={{ fontSize: 13, color: GOLD }}>⭐⭐⭐⭐⭐ 5.0 (10)</div></div>
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              {[{ code: "fr", label: "🇫🇷 FR" }, { code: "ar", label: "🇲🇦 AR" }, { code: "en", label: "🇬🇧 EN" }].map(l => (<button key={l.code} onClick={() => setLang(l.code)} style={{ flex: 1, padding: 10, borderRadius: 12, border: lang === l.code ? "2px solid " + GOLD : "1px solid #F5E6D0", background: lang === l.code ? "#FFF4E6" : "white", fontWeight: 800, cursor: "pointer" }}>{l.label}</button>))}
            </div>
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column" }}>
              <button onClick={goHome} style={{ display: "flex", gap: 14, padding: "13px 8px", background: "transparent", border: 0, color: DARK, fontSize: 17, cursor: "pointer", textAlign: "left" }}>{t.cityRides}</button>
              <button onClick={() => openView("orders")} style={{ display: "flex", gap: 14, padding: "13px 8px", background: "transparent", border: 0, color: DARK, fontSize: 17, cursor: "pointer", textAlign: "left" }}>{t.orderHistory}</button>
              <button onClick={() => openView("couriers")} style={{ display: "flex", gap: 14, padding: "13px 8px", background: "transparent", border: 0, color: DARK, fontSize: 17, cursor: "pointer", textAlign: "left" }}>{t.couriers}</button>
              <button onClick={() => openView("city2city")} style={{ display: "flex", gap: 14, padding: "13px 8px", background: "transparent", border: 0, color: DARK, fontSize: 17, cursor: "pointer", textAlign: "left" }}>{t.city2city}</button>
              <button onClick={() => openView("saved")} style={{ display: "flex", gap: 14, padding: "13px 8px", background: "transparent", border: 0, color: DARK, fontSize: 17, cursor: "pointer", textAlign: "left" }}>{t.saved}</button>
              <button onClick={() => openView("freight")} style={{ display: "flex", gap: 14, padding: "13px 8px", background: "transparent", border: 0, color: DARK, fontSize: 17, cursor: "pointer", textAlign: "left" }}>{t.freight}</button>
              <button onClick={() => openView("notifications")} style={{ display: "flex", gap: 14, padding: "13px 8px", background: "transparent", border: 0, color: DARK, fontSize: 17, cursor: "pointer", textAlign: "left" }}>{t.notif}</button>
              <button onClick={() => openView("safety")} style={{ display: "flex", gap: 14, padding: "13px 8px", background: "transparent", border: 0, color: DARK, fontSize: 17, cursor: "pointer", textAlign: "left" }}>{t.safety}</button>
              <button onClick={() => openView("settings")} style={{ display: "flex", gap: 14, padding: "13px 8px", background: "transparent", border: 0, color: DARK, fontSize: 17, cursor: "pointer", textAlign: "left" }}>{t.settings}</button>
              <button onClick={() => window.open(waLink, "_blank")} style={{ display: "flex", gap: 14, padding: "13px 8px", background: "transparent", border: 0, color: DARK, fontSize: 17, cursor: "pointer", textAlign: "left" }}>{t.support}</button>
            </div>
            <div style={{ marginTop: "auto", paddingTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
              <button onClick={enterDriverMode} style={{ width: "100%", padding: 16, borderRadius: 16, border: 0, background: GRAD, color: "white", fontWeight: 900, fontSize: 18, cursor: "pointer" }}>{t.driverBtn}</button>
              <button onClick={enterAdmin} style={{ width: "100%", padding: 16, borderRadius: 16, border: "2px solid " + DARK, background: "white", color: DARK, fontWeight: 900, fontSize: 18, cursor: "pointer" }}>{t.adminBtn}</button>
            </div>
          </div>
        </div>
      )}

      {view === "home" && (
        <div style={{ position: "relative", width: "100%", overflow: "hidden", background: "#D8E8E0" }}>
          <div style={{ position: "relative", height: 210, width: "100%", overflow: "hidden" }}>
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80" alt="Agadir Sunset" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,15,30,0.15) 0%, rgba(255,107,53,0.15) 55%, rgba(255,248,236,1) 100%)" }}></div>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "12px 12px", display: "flex", gap: 8, alignItems: "center", zIndex: 10 }}>
              <button onClick={() => setMenuOpen(true)} style={{ width: 42, height: 42, background: "rgba(255,255,255,0.95)", borderRadius: 13, border: 0, color: DARK, fontSize: 20, cursor: "pointer", flexShrink: 0 }}>☰</button>
              <div style={{ flex: 1, background: "rgba(255,255,255,0.95)", padding: "11px 14px", borderRadius: 14, display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 16 }}>🔍</span><span style={{ fontSize: 13, fontWeight: 700, color: "#888" }}>{t.where}</span><span style={{ marginLeft: "auto", fontSize: 11, background: "#E6F7F3", color: TEAL, padding: "4px 8px", borderRadius: 20, fontWeight: 800 }}>🟢 Online</span>
              </div>
              <div style={{ display: "flex", background: "white", borderRadius: 12, padding: 3 }}>{["fr","ar","en"].map(c => (<button key={c} onClick={() => setLang(c)} style={{ padding: "6px 7px", borderRadius: 9, border: 0, background: lang === c ? DARK : "transparent", color: lang === c ? "white" : DARK, fontSize: 11, fontWeight: 800, cursor: "pointer", textTransform: "uppercase" }}>{c}</button>))}</div>
            </div>
            <div style={{ position: "absolute", left: 16, bottom: 18, zIndex: 5, color: "white", textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>
              <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.1 }}>{t.sunset}</div>
              <div style={{ fontSize: 12, opacity: 0.95, marginTop: 4 }}>Taghazout • Tamraght • Airport • 8 min away</div>
            </div>
            <div style={{ position: "absolute", right: 16, bottom: 18, zIndex: 5, background: "rgba(255,255,255,0.95)", padding: "6px 10px", borderRadius: 20, fontSize: 11, fontWeight: 800, color: DARK }}>⭐ 4.98 • Ayoub</div>
          </div>
          <div style={{ position: "relative", height: 230, width: "100%", overflow: "hidden" }}>
            <div style={{ width: "100%", height: "100%", filter: "sepia(0.12) saturate(1.3) hue-rotate(-8deg)" }}>
              <iframe title="GoTransfer Map" style={{ width: "100%", height: "100%", border: 0, display: "block", marginTop: -46 }} loading="lazy" src={mapMode === "live" ? "https://www.google.com/maps?q=" + encodeURIComponent(dropoff + ", Agadir, Morocco") + "&z=13&output=embed" : "https://www.google.com/maps?saddr=" + encodeURIComponent(pickup + ", Agadir") + "&daddr=" + encodeURIComponent(dropoff + ", Agadir") + "&output=embed"} />
            </div>
            <div style={{ position: "absolute", left: 12, right: 12, bottom: 10, zIndex: 10, background: "white", borderRadius: 16, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: GRAD, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "white", fontWeight: 900 }}>A</div>
              <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 800 }}>Ayoub • {t.driver} ⭐ 4.98</div><div style={{ fontSize: 11, color: "#666" }}>🚗 Dacia Logan • 8 min away • {dropoff}</div></div>
              <div style={{ width: 38, height: 38, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>💬</div>
            </div>
          </div>
        </div>
      )}

      {view !== "home" && <div style={{ paddingTop: 12 }}><div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 18px" }}><button onClick={() => setMenuOpen(true)} style={{ width: 42, height: 42, background: "white", borderRadius: 13, border: "1px solid #F5E6D0", fontSize: 20, cursor: "pointer" }}>☰</button><div style={{ fontSize: 18, fontWeight: 900 }}>GO TRANSFER</div></div>{renderView()}</div>}

      {view === "home" && (
        <div className="fadeIn" style={{ position: "relative", zIndex: 5, marginTop: -22, background: BG, borderRadius: "28px 28px 0 0", padding: "12px 18px 20px" }}>
          <div style={{ width: 50, height: 5, borderRadius: 10, background: "#DDD", margin: "0 auto 12px" }}></div>
          <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 6, marginBottom: 12 }}>
            {[["✈️","Agadir Airport","Agadir Airport"],["🏖️","Taghazout","Taghazout"],["🌴","Tamraght","Tamraght"],["🕌","Marrakech","Marrakech"]].map(([e,l,v]) => (<button key={l} type="button" onClick={() => setDropoff(v)} style={{ whiteSpace: "nowrap", padding: "9px 14px", borderRadius: 20, border: dropoff === v ? "2px solid " + GOLD : "1px solid #F5E6D0", background: dropoff === v ? "#FFF4E6" : "white", fontWeight: 800, cursor: "pointer" }}>{e} {l}</button>))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 14, background: GRAD, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, color: "white", fontWeight: 900 }}>G</div>
            <div><div style={{ fontSize: 19, fontWeight: 900 }}>{t.transfer}</div><div style={{ fontSize: 12, color: "#888" }}>{t.whereHow}</div></div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 6, background: "white", padding: 4, borderRadius: 20, border: "1px solid #F5E6D0" }}>
              <button type="button" onClick={() => setMapMode("live")} style={{ padding: "6px 12px", borderRadius: 16, border: 0, background: mapMode === "live" ? DARK : "transparent", color: mapMode === "live" ? "white" : DARK, fontSize: 11, fontWeight: 800, cursor: "pointer" }}>{t.live}</button>
              <button type="button" onClick={() => setMapMode("route")} style={{ padding: "6px 12px", borderRadius: 16, border: 0, background: mapMode === "route" ? TEAL : "transparent", color: mapMode === "route" ? "white" : DARK, fontSize: 11, fontWeight: 800, cursor: "pointer" }}>{t.route}</button>
            </div>
          </div>
          <form onSubmit={handleBook} style={{ background: CARD, borderRadius: 24, padding: 18 }}>
            <div style={{ background: "#FFFBF5", borderRadius: 14, padding: "12px 14px", border: "1px solid #F5E6D0", marginBottom: 8 }}><div style={{ fontSize: 11, color: GOLD, fontWeight: 800 }}>{t.from}</div><select value={pickup} onChange={e => setPickup(e.target.value)} style={{ background: "transparent", border: 0, fontSize: 17, fontWeight: 800, outline: "none", width: "100%" }}><option>Agadir Airport</option><option>Agadir</option><option>Taghazout</option><option>Tamraght</option><option>Marrakech</option></select></div>
            <div style={{ background: "#FFFBF5", borderRadius: 14, padding: "12px 14px", border: "1px solid #F5E6D0" }}><div style={{ fontSize: 11, color: TEAL, fontWeight: 800 }}>{t.to}</div><select value={dropoff} onChange={e => setDropoff(e.target.value)} style={{ background: "transparent", border: 0, fontSize: 17, fontWeight: 800, outline: "none", width: "100%" }}><option>Taghazout</option><option>Tamraght</option><option>Agadir</option><option>Marrakech</option><option>Essaouira</option></select></div>
            <div style={{ display: "flex", gap: 8, margin: "14px 0" }}>
              <div style={{ flex: 1, background: "#FFFBF5", padding: "10px", borderRadius: 12, border: "1px solid #F5E6D0", display: "flex", gap: 6 }}>📅 <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ background: "transparent", border: 0, outline: "none", width: "100%" }} /></div>
              <div style={{ background: "#FFFBF5", padding: "10px", borderRadius: 12, border: "1px solid #F5E6D0", display: "flex", gap: 6 }}>🕐 <input type="time" value={time} onChange={e => setTime(e.target.value)} style={{ background: "transparent", border: 0, outline: "none" }} /></div>
              <div style={{ background: "#FFFBF5", padding: "10px", borderRadius: 12, border: "1px solid #F5E6D0", display: "flex", gap: 6 }}>👤 <select value={passengers} onChange={e => setPassengers(e.target.value)} style={{ background: "transparent", border: 0, outline: "none" }}><option>1</option><option>2</option><option>3</option><option>4</option><option>8</option></select></div>
            </div>
            <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>{[{ n: "Standard", e: "🚕" }, { n: "Family", e: "🚐" }, { n: "VIP", e: "✨" }].map(v => (<button key={v.n} type="button" onClick={() => setVehicle(v.n)} style={{ flex: 1, padding: 12, borderRadius: 16, border: vehicle === v.n ? "2px solid " + GOLD : "1px solid #F5E6D0", background: vehicle === v.n ? GRAD : "#FFFBF5", color: vehicle === v.n ? "white" : DARK, cursor: "pointer" }}><div style={{ fontSize: 28 }}>{v.e}</div><div style={{ fontSize: 12, fontWeight: 900 }}>{v.n}</div></button>))}</div>
            <div style={{ display: "flex", gap: 8 }}><input placeholder={t.name} value={name} onChange={e => setName(e.target.value)} style={{ ...input, flex: 1 }} required /><input placeholder={t.phone} value={phone} onChange={e => setPhone(e.target.value)} style={{ ...input, flex: 1 }} required /></div>
            <div style={{ background: "#E6F7F3", border: "2px solid " + TEAL, borderRadius: 14, padding: 14, textAlign: "center", fontWeight: 900, marginBottom: 14 }}>{t.cash} • {price} MAD</div>
            <div style={{ background: BG, padding: 16, borderRadius: 20 }}><div style={{ fontSize: 12, background: GRAD_TEXT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontWeight: 800 }}>{t.price}</div><div style={{ fontSize: 52, fontWeight: 900, background: GRAD_TEXT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{price} MAD</div></div>
            <button style={{ width: "100%", marginTop: 14, background: GRAD, color: "white", padding: 16, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 22, cursor: "pointer" }}>{t.book}</button>
          </form>
        </div>
      )}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 520, background: "white", borderTop: "1px solid #F5E6D0", padding: "10px 20px 14px", display: "flex", justifyContent: "space-between", zIndex: 50, boxSizing: "border-box" }}>
        {[["🏠",t.home,"home"],["📋",t.orders,"orders"],["💬",t.chat,"chat"],["👤",t.profile,"profile"]].map(([e,l,v]) => (<button key={v} type="button" onClick={() => { if (v === "home") goHome(); else if (v === "orders") openView("orders"); else if (v === "chat") window.open(waLink, "_blank"); else openView("settings"); setTab(v); }} style={{ background: "transparent", border: 0, cursor: "pointer", textAlign: "center", color: tab === v ? GOLD : "#888", flex: 1 }}><div style={{ fontSize: 24 }}>{e}</div><div style={{ fontSize: 11 }}>{l}</div></button>))}
      </div>
    </div>
  );
}
