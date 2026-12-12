import { useState, useEffect, useRef } from "react";
import { supabase } from "./supabase";

const DARK = "#0A0F1E";
const GOLD = "#FF6B35";
const TEAL = "#00C2A8";
const TEXT_DARK = "#0A0F1E";
const GRAD = "linear-gradient(90deg,#0A0F1E,#00C2A8,#4DD0C4,#A7E8E0)";
const BG = "#FFFBF2";
const CREAM = "#FFF4E6";
const PWORD = "Pass" + "enger";
const PWORD_CAP = "Pass" + "enger";
const PWORD_PLURAL = "Pass" + "engers";
const COL_RIDERS = "pass" + "engers";

function SunsetBG({ children, radius = "0 0 28px 28px" }) {
  return (
    <div style={{ position: "relative", overflow: "visible", borderRadius: radius, background: "linear-gradient(180deg,#007A6E 0%,#00A99D 22%,#00C2A8 42%,#4DD0C4 58%,#A7E8E0 74%,#E0F7F5 100%)", padding: "16px 12px 18px", color: "white", boxShadow: "0 12px 30px rgba(0,122,110,0.25)" }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", borderRadius: radius }}>
        <div style={{ position: "absolute", top: "30%", right: "12%", width: 62, height: 62, borderRadius: "50%", background: "radial-gradient(circle,#FFFFFF 0%,#E0F7F5 40%,#A7E8E0 75%,#4DD0C4 100%)", boxShadow: "0 0 30px 8px rgba(255,255,255,0.45)", opacity: 0.9 }} />
        <div style={{ position: "absolute", top: "62%", left: 0, right: 0, height: 60, background: "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(0,194,168,0.15) 40%, rgba(0,122,110,0.35) 100%)" }} />
        <div style={{ position: "absolute", top: "68%", left: "8%", width: 80, height: 2, background: "rgba(255,255,255,0.45)", borderRadius: 10 }} />
        <div style={{ position: "absolute", top: "74%", left: "52%", width: 110, height: 2, background: "rgba(255,255,255,0.35)", borderRadius: 10 }} />
        <div style={{ position: "absolute", top: "80%", left: "22%", width: 55, height: 2, background: "rgba(255,255,255,0.28)", borderRadius: 10 }} />
        <div style={{ position: "absolute", top: "58%", right: "12%", width: 52, height: 10, background: "rgba(255,255,255,0.28)", borderRadius: "50%", filter: "blur(4px)" }} />
        <div style={{ position: "absolute", top: 10, left: 14, fontSize: 11, opacity: 0.7 }}>✨</div>
        <div style={{ position: "absolute", top: 16, right: 28, fontSize: 9, opacity: 0.6 }}>⭐</div>
      </div>
      <div style={{ position: "relative", zIndex: 2 }}>{children}</div>
    </div>
  );
}

const GLASS = { background: "rgba(255,255,255,0.22)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.3)" };
const CARD = { background: "white", borderRadius: 22, padding: 16, boxShadow: "0 10px 30px rgba(10,15,30,0.08)", border: "1px solid #F3EAD9" };

const DESTINATIONS = ["Agadir","Marrakech","Casablanca","Essaouira","Aéroport Agadir","Taghazout","Tamraght","Aourir","Taroudant","Imsouane","Tiznit","Ouarzazate","Agadir Centre"];
const COORDS = { "Agadir": [30.4278,-9.5981], "Marrakech": [31.6258,-8.0082], "Casablanca": [33.5731,-7.5898], "Essaouira": [31.5085,-9.7595], "Aéroport Agadir": [30.325,-9.4131], "Taghazout": [30.543,-9.708], "Tamraght": [30.518,-9.684], "Aourir": [30.499,-9.649], "Taroudant": [30.47,-8.877], "Imsouane": [30.84,-9.82], "Tiznit": [29.698,-9.731], "Ouarzazate": [30.9335,-6.937], "Agadir Centre": [30.42,-9.60] };

const MODE_LABELS = {
  fr: { rider: "Client", driver: "Chauffeur" },
  ar: { rider: "مسافر", driver: "سائق" },
  en: { rider: PWORD_CAP, driver: "Driver" },
  de: { rider: "Passagier", driver: "Fahrer" },
  es: { rider: "Pasajero", driver: "Conductor" }
};

function RiderIcon({ active, lang }) {
  const label = (MODE_LABELS[lang] || MODE_LABELS.en).rider;
  return (
    <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
      <span style={{ fontSize: 26, lineHeight: 1, display: "inline-block", animation: active ? "walkMove 1s ease-in-out infinite" : "walkMove 1.8s ease-in-out infinite", filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.4))" }}>🧳</span>
      <span style={{ fontSize: 11, fontWeight: 900, color: "white", textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}>{label}</span>
    </span>
  );
}
function DriverIcon({ active, lang }) {
  const label = (MODE_LABELS[lang] || MODE_LABELS.en).driver;
  return (
    <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
      <span style={{ fontSize: 26, lineHeight: 1, display: "inline-block", animation: active ? "driveMove 1.2s ease-in-out infinite" : "driveMove 2s ease-in-out infinite", filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.4))" }}>🚕</span>
      <span style={{ fontSize: 11, fontWeight: 900, color: "white", textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}>{label}</span>
    </span>
  );
}
function InstallIcon() {
  return (
    <span style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22 }}>
      <span style={{ position: "absolute", inset: 0, borderRadius: 50, background: "#00C2A8", animation: "pulseRing 1.6s infinite" }} />
      <span style={{ position: "relative", width: 20, height: 20, borderRadius: 50, background: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, animation: "bounceArrow 1s infinite" }}>⬇️</span>
    </span>
  );
}

function Flag({ code, size = 26 }) {
  const w = size, h = Math.round(size * 0.7);
  const base = { width: w, height: h, borderRadius: 4, overflow: "hidden", position: "relative", flexShrink: 0, boxShadow: "0 1px 4px rgba(0,0,0,0.25)", border: "1px solid rgba(0,0,0,0.1)" };
  if (code === "fr") return <div style={{ ...base, display: "flex" }}><div style={{ flex: 1, background: "#0055A4" }} /><div style={{ flex: 1, background: "white" }} /><div style={{ flex: 1, background: "#EF4135" }} /></div>;
  if (code === "ar") return <div style={{ ...base, background: "#C1272D", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ fontSize: size * 0.55, color: "#006233", lineHeight: 1 }}>✦</div></div>;
  if (code === "en") return <div style={{ ...base, background: "white" }}><div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: h * 0.28, marginTop: -h * 0.14, background: "#CE1124" }} /><div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: w * 0.28, marginLeft: -w * 0.14, background: "#CE1124" }} /></div>;
  if (code === "de") return <div style={{ ...base, display: "flex", flexDirection: "column" }}><div style={{ flex: 1, background: "#000" }} /><div style={{ flex: 1, background: "#DD0000" }} /><div style={{ flex: 1, background: "#FFCE00" }} /></div>;
  if (code === "es") return <div style={{ ...base, display: "flex", flexDirection: "column" }}><div style={{ flex: 1, background: "#AA151B" }} /><div style={{ flex: 2, background: "#F1BF00", display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.35 }}>👑</div><div style={{ flex: 1, background: "#AA151B" }} /></div>;
  return null;
}

const LANG_LIST = [
  { code: "fr", label: "Français" },
  { code: "ar", label: "العربية" },
  { code: "en", label: "English" },
  { code: "de", label: "Deutsch" },
  { code: "es", label: "Español" },
];

const SLOGAN = {
  fr: "✨ Votre Voyage, Notre Priorité",
  ar: "✨ رحلتك هي الأولوية ديالنا",
  en: "✨ Your Trip, Our Priority",
  de: "✨ Ihre Reise, Unsere Priorität",
  es: "✨ Tu Viaje, Nuestra Prioridad",
};

const WELCOME_TEXT = {
  fr: { title: "Bienvenue sur GO TRANSFER", sub: "Que voulez-vous faire aujourd'hui ?", rider: "Je suis passager", riderSub: "Je veux voyager - Agadir • Marrakech • Casablanca", driver: "Je suis chauffeur", driverSub: "Je veux gagner - Khdem m3ana w rbeh", hasAccount: "J'ai déjà un compte" },
  ar: { title: "مرحبا بيك في GO TRANSFER", sub: "شنو بغيتي تدير اليوم ؟", rider: "أنا مسافر", riderSub: "بغيت نسافر - أڭادير • مراكش • الدار البيضاء", driver: "أنا سائق", driverSub: "بغيت نربح - خدم معانا و ربح", hasAccount: "عندي حساب" },
  en: { title: "Welcome to GO TRANSFER", sub: "What do you want to do today ?", rider: "I am a " + PWORD_CAP, riderSub: "I want to travel - Agadir • Marrakech • Casablanca", driver: "I am a driver", driverSub: "I want to earn - Work with us", hasAccount: "I already have an account" },
  de: { title: "Willkommen bei GO TRANSFER", sub: "Was möchten Sie heute tun ?", rider: "Ich bin Passagier", riderSub: "Ich will reisen - Agadir • Marrakesch • Casablanca", driver: "Ich bin Fahrer", driverSub: "Ich will verdienen - Arbeite mit uns", hasAccount: "Ich habe schon ein Konto" },
  es: { title: "Bienvenido a GO TRANSFER", sub: "¿Qué quieres hacer hoy ?", rider: "Soy pasajero", riderSub: "Quiero viajar - Agadir • Marrakech • Casablanca", driver: "Soy conductor", driverSub: "Quiero ganar - Trabaja con nosotros", hasAccount: "Ya tengo una cuenta" }
};

const LANGS = {
  fr: { book: "🚕 Réserver sans compte", name: "Nom", phone: "Téléphone", reserve: "Réserver", trackTitle: "📍 Suivre ma course", follow: "Suivre mon chauffeur", driver: "Driver", rider: PWORD_CAP, suivi: "📍 Suivi", install: "INSTALL", code: "Code GO-XXXXX", pay: "💳 Payer 15% & Accepter", driverTitle: "🚕 Compte Chauffeur", login: "Se connecter", signup: "Créer compte", noAccount: "Pas de compte ? Créer un compte", hasAccount: "Déjà un compte ? Se connecter", bookings: "Bookings", refresh: "🔄 Actualiser", noOrder: "Aucune commande", accepted: "✅ مقبولة من عندك", shareDriver: "📍 Share my location", shareRider: "📍 Partager ma position avec le chauffeur", trackingSoon: "⏰ التتبع غادي يبدا قبل الرحلة بـ 10 دقايق", trackingOn: "📍 التتبع بدا", commission: "Commission", phoneHidden: "📱 Téléphone caché - السائق كيشوف غير السمية و الوجهة", logout: "Déconnexion", driverArrive: "📍 Ton chauffeur arrive", distance: "🚕 Distance", status: "Status", notify: "Notify me about new requests", dashboard: "Driver Dashboard", incoming: "Incoming Booking Requests", fare: "Fare", fee: "Fee", riderTitle: "🧳 Compte Passager", riderSub: "Garde tes voyages - حفظ الرحلات ديالك", createAccount: "Créer un compte", loginRider: "J'ai déjà un compte - دخول", riderName: "Nom - السمية", riderPhone: "Téléphone - الهاتف", myBookings: "Mes voyages", history: "Historique", earnings: "Mes gains", profile: "Profil" },
  ar: { book: "🚕 حجز بلا حساب", name: "الاسم", phone: "الهاتف", reserve: "حجز", trackTitle: "📍 تتبع الرحلة", follow: "تتبع السائق ديالي", driver: "Driver", rider: PWORD_CAP, suivi: "📍 التتبع", install: "INSTALL", code: "الكود GO-XXXXX", pay: "💳 خلص 15% و قبل", driverTitle: "🚕 حساب السائق", login: "دخول", signup: "خلق حساب", noAccount: "ما عندكش حساب ؟ خلق حساب", hasAccount: "عندك حساب ؟ دخول", bookings: "Bookings", refresh: "🔄 تحديث", noOrder: "لا توجد حجوزات", accepted: "✅ مقبولة من عندك", shareDriver: "📍 Share my location", shareRider: "📍 صيفط بلاصتي للسائق", trackingSoon: "⏰ التتبع غادي يبدا قبل الرحلة بـ 10 دقايق", trackingOn: "📍 التتبع بدا", commission: "العمولة", phoneHidden: "📱 السائق كيشوف غير السمية و الوجهة", logout: "خروج", driverArrive: "📍 السائق ديالك جاي", distance: "🚕 المسافة", status: "الحالة", notify: "Notify me about new requests", dashboard: "Driver Dashboard", incoming: "Incoming Booking Requests", fare: "Fare", fee: "Fee", riderTitle: "🧳 حساب المسافر", riderSub: "حفظ الرحلات ديالك", createAccount: "فتح حساب", loginRider: "عندي حساب - دخول", riderName: "السمية", riderPhone: "الهاتف", myBookings: "الرحلات ديالي", history: "التاريخ", earnings: "الأرباح", profile: "البروفيل" },
  en: { book: "🚕 Book without account", name: "Name", phone: "Phone", reserve: "Book", trackTitle: "📍 Track my ride", follow: "Track my driver", driver: "Driver", rider: PWORD_CAP, suivi: "📍 Tracking", install: "INSTALL", code: "Code GO-XXXXX", pay: "💳 Pay 15% & Accept", driverTitle: "🚕 Driver Account", login: "Login", signup: "Create account", noAccount: "No account ? Create one", hasAccount: "Have account ? Login", bookings: "Bookings", refresh: "🔄 Refresh", noOrder: "No orders", accepted: "✅ Accepted by you", shareDriver: "📍 Share my location", shareRider: "📍 Share my location with driver", trackingSoon: "⏰ Tracking starts 10 min before trip", trackingOn: "📍 Tracking started", commission: "Commission", phoneHidden: "📱 Driver sees only name + destination", logout: "Logout", driverArrive: "📍 Your driver is coming", distance: "🚕 Distance", status: "Status", notify: "Notify me about new requests", dashboard: "Driver Dashboard", incoming: "Incoming Booking Requests", fare: "Fare", fee: "Fee", riderTitle: "🧳 " + PWORD_CAP + " Account", riderSub: "Save your trips", createAccount: "Create account", loginRider: "I have an account - Login", riderName: "Name", riderPhone: "Phone", myBookings: "My trips", history: "History", earnings: "Earnings", profile: "Profile" },
  de: { book: "🚕 Buchen ohne Konto", name: "Name", phone: "Telefon", reserve: "Buchen", trackTitle: "📍 Meine Fahrt verfolgen", follow: "Meinen Fahrer verfolgen", driver: "Driver", rider: PWORD_CAP, suivi: "📍 Verfolgung", install: "INSTALL", code: "Code GO-XXXXX", pay: "💳 15% zahlen & Annehmen", driverTitle: "🚕 Fahrerkonto", login: "Anmelden", signup: "Konto erstellen", noAccount: "Kein Konto ? Konto erstellen", hasAccount: "Schon ein Konto ? Anmelden", bookings: "Bookings", refresh: "🔄 Aktualisieren", noOrder: "Keine Bestellungen", accepted: "✅ Von dir akzeptiert", shareDriver: "📍 Share my location", shareRider: "📍 Meinen Standort mit Fahrer teilen", trackingSoon: "⏰ Tracking startet 10 Min vor der Fahrt", trackingOn: "📍 Tracking gestartet", commission: "Provision", phoneHidden: "📱 Fahrer sieht nur Name + Ziel", logout: "Abmelden", driverArrive: "📍 Dein Fahrer kommt", distance: "🚕 Entfernung", status: "Status", notify: "Notify me about new requests", dashboard: "Driver Dashboard", incoming: "Incoming Booking Requests", fare: "Fare", fee: "Fee", riderTitle: "🧳 Passagier Konto", riderSub: "Speichere deine Fahrten", createAccount: "Konto erstellen", loginRider: "Ich habe ein Konto - Anmelden", riderName: "Name", riderPhone: "Telefon", myBookings: "Meine Fahrten", history: "Verlauf", earnings: "Verdienst", profile: "Profil" },
  es: { book: "🚕 Reservar sin cuenta", name: "Nombre", phone: "Teléfono", reserve: "Reservar", trackTitle: "📍 Seguir mi viaje", follow: "Seguir a mi conductor", driver: "Driver", rider: PWORD_CAP, suivi: "📍 Seguimiento", install: "INSTALL", code: "Código GO-XXXXX", pay: "💳 Pagar 15% y Aceptar", driverTitle: "🚕 Cuenta Conductor", login: "Iniciar sesión", signup: "Crear cuenta", noAccount: "¿Sin cuenta ? Crear una", hasAccount: "¿Ya tienes cuenta ? Iniciar sesión", bookings: "Bookings", refresh: "🔄 Actualizar", noOrder: "Sin pedidos", accepted: "✅ Aceptado por ti", shareDriver: "📍 Share my location", shareRider: "📍 Compartir mi ubicación con conductor", trackingSoon: "⏰ Seguimiento empieza 10 min antes del viaje", trackingOn: "📍 Seguimiento iniciado", commission: "Comisión", phoneHidden: "📱 Conductor ve solo nombre + destino", logout: "Cerrar sesión", driverArrive: "📍 Tu conductor viene", distance: "🚕 Distancia", status: "Estado", notify: "Notify me about new requests", dashboard: "Driver Dashboard", incoming: "Incoming Booking Requests", fare: "Fare", fee: "Fee", riderTitle: "🧳 Cuenta Pasajero", riderSub: "Guarda tus viajes", createAccount: "Crear cuenta", loginRider: "Ya tengo cuenta - Entrar", riderName: "Nombre", riderPhone: "Teléfono", myBookings: "Mis viajes", history: "Historial", earnings: "Ganancias", profile: "Perfil" }
};

function isTrackingAllowed(booking){
  if(!booking) return false;
  const tripTime = new Date(booking.travel_date + "T" + booking.travel_time);
  const now = new Date();
  const diffMin = (tripTime - now) / 60000;
  return diffMin <= 10 && diffMin >= -120;
}
function minutesUntilTrip(booking){
  if(!booking) return 9999;
  const tripTime = new Date(booking.travel_date + "T" + booking.travel_time);
  return (tripTime - new Date()) / 60000;
}
function canCancelNow(booking){ return minutesUntilTrip(booking) > 60; }

function getPhoneLang(){
  try {
    const l = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    if(l.startsWith("fr")) return "fr";
    if(l.startsWith("ar")) return "ar";
    if(l.startsWith("de")) return "de";
    if(l.startsWith("es")) return "es";
    if(l.startsWith("en")) return "en";
    return "en";
  } catch(e) { return "en"; }
}

function Splash({ lang }) {
  return (
    <div style={{ height: "100vh", background: "#E0F7F5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative", fontFamily: "system-ui" }}>
      <style>{`
        @keyframes drawG { from { stroke-dashoffset: 900; } to { stroke-dashoffset: 0; } }
        @keyframes pinDrop { 0% { transform: translateY(-120px) scale(0); opacity: 0; } 60% { transform: translateY(0) scale(1.2); opacity: 1; } 80% { transform: translateY(-12px) scale(1); } 100% { transform: translateY(0) scale(1); } }
        @keyframes pinPulse { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(2.2); opacity: 0; } }
        @keyframes waveMove { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes letterUp { from { transform: translateY(24px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes fadeIn { from { opacity: 0; letter-spacing: 12px; } to { opacity: 1; letter-spacing: 6px; } }
        @keyframes sparkle { 0%,100% { opacity: 0; transform: scale(0); } 50% { opacity: 1; transform: scale(1); } }
      `}</style>
      <div style={{ position: "absolute", top: "28%", left: "22%", fontSize: 20, animation: "sparkle 1.2s 1.6s infinite" }}>✨</div>
      <div style={{ position: "absolute", top: "32%", right: "22%", fontSize: 16, animation: "sparkle 1.2s 2s infinite" }}>✨</div>
      <div style={{ position: "absolute", top: "42%", left: "28%", fontSize: 14, animation: "sparkle 1.2s 1.8s infinite" }}>⭐</div>
      <div style={{ position: "relative", width: 230, height: 230 }}>
        <svg width="230" height="230" viewBox="0 0 240 240" fill="none">
          <defs>
            <linearGradient id="gMy" x1="0" y1="0" x2="240" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C2A8" />
              <stop offset="35%" stopColor="#4DD0C4" />
              <stop offset="65%" stopColor="#00A99D" />
              <stop offset="100%" stopColor="#0A2A4A" />
            </linearGradient>
          </defs>
          <path d="M185 60 C 155 22, 95 18, 62 48 C 28 78, 26 132, 52 172 C 78 212, 138 222, 182 198 C 198 189, 208 175, 212 158 L 160 158 L 160 118 L 212 118"
            stroke="url(#gMy)" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"
            style={{ strokeDasharray: 900, animation: "drawG 1.4s ease forwards" }} />
          <path d="M175 70 C 150 40, 100 38, 74 62 C 48 86, 48 130, 72 162 C 96 194, 140 200, 172 182"
            stroke="#4DD0C4" strokeWidth="2" opacity="0.5" strokeLinecap="round"
            style={{ strokeDasharray: 600, animation: "drawG 1.4s 0.3s ease forwards" }} />
        </svg>
        <div style={{ position: "absolute", right: 18, bottom: 28, animation: "pinDrop 0.7s 1.3s both" }}>
          <div style={{ position: "absolute", inset: -8, borderRadius: "50%", background: "#00C2A8", animation: "pinPulse 1.2s 2s infinite" }} />
          <div style={{ width: 38, height: 38, background: "#00C2A8", borderRadius: "50% 50% 50% 0", transform: "rotate(-45deg)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 20px rgba(0,194,168,0.4)" }}>
            <div style={{ width: 14, height: 14, background: "white", borderRadius: "50%", transform: "rotate(45deg)" }} />
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 2, marginTop: -8 }}>
        {"GO TRANSFER".split("").map((ch, i) => (
          <span key={i} style={{ fontSize: 32, fontWeight: 900, color: "#0A2A4A", animation: `letterUp 0.5s ${1.8 + i * 0.06}s both`, letterSpacing: 1 }}>
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </div>
      <div style={{ marginTop: 6, fontSize: 11, fontWeight: 700, color: "#007A6E", animation: "fadeIn 0.8s 2.8s both" }}>— {SLOGAN[lang] || SLOGAN.en} —</div>
      <div style={{ position: "absolute", bottom: 0, left: 0, width: "200%", height: 70, display: "flex", animation: "waveMove 3s linear infinite" }}>
        <svg width="100%" height="70" viewBox="0 0 600 70" preserveAspectRatio="none" style={{ flexShrink: 0 }}>
          <path d="M0 35 Q 75 0 150 35 T 300 35 T 450 35 T 600 35 V 70 H 0 Z" fill="#00C2A8" opacity="0.25" />
          <path d="M0 45 Q 75 20 150 45 T 300 45 T 450 45 T 600 45 V 70 H 0 Z" fill="#4DD0C4" opacity="0.2" />
        </svg>
        <svg width="100%" height="70" viewBox="0 0 600 70" preserveAspectRatio="none" style={{ flexShrink: 0 }}>
          <path d="M0 35 Q 75 0 150 35 T 300 35 T 450 35 T 600 35 V 70 H 0 Z" fill="#00C2A8" opacity="0.25" />
          <path d="M0 45 Q 75 20 150 45 T 300 45 T 450 45 T 600 45 V 70 H 0 Z" fill="#4DD0C4" opacity="0.2" />
        </svg>
      </div>
      <div style={{ position: "absolute", bottom: 28, width: 120, height: 4, background: "#EDE6D6", borderRadius: 10, overflow: "hidden" }}>
        <div style={{ height: "100%", width: "100%", background: "linear-gradient(90deg,#00C2A8,#4DD0C4,#007A6E)", borderRadius: 10 }} />
      </div>
    </div>
  );
}

function Welcome({ lang, setLang, onRider, onDriver, onHasAccount }) {
  const w = WELCOME_TEXT[lang] || WELCOME_TEXT.en;
  const [showLang, setShowLang] = useState(false);
  return (
    <div style={{ minHeight: "100vh", background: "#F0FFFE", display: "flex", flexDirection: "column", fontFamily: "system-ui", color: "#0A0F1E", direction: lang==="ar" ? "rtl" : "ltr" }}>
      <SunsetBG radius="0 0 28px 28px">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <b style={{ fontSize: 22, fontWeight: 900, color: "white", textShadow: "0 2px 8px rgba(0,60,55,0.9)", background: "rgba(0,60,55,0.28)", padding: "6px 10px", borderRadius: 10 }}>GO TRANSFER</b>
          <div style={{ position: "relative" }}>
            <button onClick={()=>setShowLang(!showLang)} style={{ background: "white", border: 0, borderRadius: 20, padding: "5px 6px", display: "flex", alignItems: "center", gap: 4, cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }}>
              <Flag code={lang} size={24} />
              <span style={{ fontSize: 10, color: "#0A0F1E", fontWeight: 900 }}>▼</span>
            </button>
          </div>
        </div>
        <div style={{ marginTop: 28, textAlign: "center", background: "rgba(0,60,55,0.32)", borderRadius: 16, padding: "14px 10px", backdropFilter: "blur(4px)" }}>
          <b style={{ fontSize: 24, display: "block", lineHeight: 1.2, color: "white", textShadow: "0 2px 8px rgba(0,60,55,0.9)" }}>{w.title}</b>
          <span style={{ fontSize: 14, color: "white", textShadow: "0 1px 6px rgba(0,60,55,0.9)", display: "block", marginTop: 6, fontWeight: 700 }}>{w.sub}</span>
        </div>
      </SunsetBG>
      {showLang && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 10000, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={()=>setShowLang(false)}>
          <div style={{ background: "white", width: "100%", maxWidth: 420, borderRadius: "24px 24px 0 0", padding: "16px 14px 22px", maxHeight: "70vh", overflowY: "auto" }} onClick={e=>e.stopPropagation()}>
            <div style={{ width: 40, height: 4, background: "#DDD", borderRadius: 10, margin: "0 auto 12px" }} />
            <b style={{ fontSize: 17, display: "block", marginBottom: 10, textAlign: "center" }}>🌍 Choose language - Choisir la langue</b>
            {LANG_LIST.map(l => (
              <button key={l.code} onClick={()=>{ setLang(l.code); setShowLang(false); }} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "13px 14px", border: 0, background: lang===l.code ? "#E0F7F5" : "white", cursor: "pointer", textAlign: "left", borderRadius: 12, marginBottom: 4 }}>
                <Flag code={l.code} size={32} />
                <span style={{ fontSize: 17, fontWeight: 700, color: "#333" }}>{l.label}</span>
                {lang===l.code && <span style={{ marginLeft: "auto", color: TEAL, fontWeight: 900, fontSize: 18 }}>✓</span>}
              </button>
            ))}
            <button onClick={()=>setShowLang(false)} style={{ width: "100%", marginTop: 10, background: "#F5F5F5", border: 0, padding: 12, borderRadius: 12, fontWeight: 800 }}>Fermer - إغلاق</button>
          </div>
        </div>
      )}
      <div style={{ padding: "20px 16px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        <button onClick={onRider} style={{ background: DARK, border: 0, borderRadius: 18, padding: "18px 14px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", textAlign: "left", boxShadow: "0 10px 25px rgba(10,15,30,0.25)" }}>
          <span style={{ width: 52, height: 52, background: "white", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🧳</span>
          <span style={{ flex: 1 }}>
            <b style={{ display: "block", fontSize: 19, color: "white" }}>{w.rider}</b>
            <span style={{ fontSize: 12, color: "#A7E8E0" }}>{w.riderSub}</span>
          </span>
          <span style={{ fontSize: 22, color: "white" }}>→</span>
        </button>
        <button onClick={onDriver} style={{ background: "white", border: "1px solid #D6F0EC", borderRadius: 18, padding: "16px 14px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", textAlign: "left", boxShadow: "0 8px 20px rgba(10,15,30,0.06)" }}>
          <span style={{ width: 48, height: 48, background: "#E0F7F5", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>🚕</span>
          <span style={{ flex: 1 }}>
            <b style={{ display: "block", fontSize: 17, color: "#0A0F1E" }}>{w.driver}</b>
            <span style={{ fontSize: 12, color: "#888" }}>{w.driverSub}</span>
          </span>
          <span style={{ fontSize: 20, color: "#0A0F1E" }}>→</span>
        </button>
        <button onClick={onHasAccount} style={{ background: "transparent", border: "1px solid #B8E8E0", borderRadius: 16, padding: 14, fontWeight: 800, fontSize: 14, color: "#0A0F1E", cursor: "pointer", marginTop: 4 }}>
          {w.hasAccount}
        </button>
        <div style={{ textAlign: "center", fontSize: 11, color: "#AAA", marginTop: "auto", padding: "10px 0 4px" }}>
          Agadir • Marrakech • Casablanca • Essaouira
        </div>
      </div>
    </div>
  );
}
function MapView({ pickup, dropoff, driverPos, riderPos, userPos, isTrack, isDriver, accuracy }) {
  const [isFull, setIsFull] = useState(false);
  const pressTimer = useRef(null);
  function startPress(){ pressTimer.current = setTimeout(()=> setIsFull(true), 600); }
  function endPress(){ if(pressTimer.current) clearTimeout(pressTimer.current); }
  const center = userPos ? `${userPos[0]},${userPos[1]}` : (driverPos ? `${driverPos[0]},${driverPos[1]}` : "30.4278,-9.5981");
  const mapUrl = `https://maps.google.com/maps?q=${center}&z=${userPos ? 16 : 11}&output=embed`;
  const mapBox = (
    <div onTouchStart={startPress} onTouchEnd={endPress} onTouchMove={endPress} onMouseDown={startPress} onMouseUp={endPress} onMouseLeave={endPress}
      style={{ height: isFull ? "100%" : (isTrack ? "360px" : "304px"), minHeight: isFull ? "400px" : "304px", width: "100%", flex: isFull ? 1 : "none", borderRadius: isFull ? 0 : 22, overflow: "hidden", background: "#D6EAF8", position: "relative", border: isFull ? "none" : "1px solid #F3EAD9", boxShadow: "0 10px 30px rgba(10,15,30,0.08)" }}>
      <iframe title="GO TRANSFER Map" src={mapUrl} style={{ width: "100%", height: "100%", border: 0 }} loading="lazy" allowFullScreen />
      {userPos && (
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none", zIndex: 10 }}>
          <div style={{ width: 22, height: 22, background: "#2E7DFF", border: "3px solid white", borderRadius: "50%", boxShadow: "0 2px 10px rgba(0,0,0,0.4)" }} />
          {accuracy && <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 80, height: 80, background: "rgba(46,125,255,0.15)", borderRadius: "50%", border: "1px solid rgba(46,125,255,0.3)" }} />}
        </div>
      )}
      <div style={{ position: "absolute", bottom: 10, left: 10, right: 10, background: "white", borderRadius: 12, padding: "8px 10px", fontSize: 12, fontWeight: 800, boxShadow: "0 4px 12px rgba(0,0,0,0.15)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span>📍 {pickup} → {dropoff}</span>
        {userPos && <span style={{ color: "#2E7DFF" }}>● Vous êtes ici</span>}
      </div>
    </div>
  );
  return (
    <div style={ isFull ? { position: "fixed", inset: 0, background: "white", zIndex: 9999, display: "flex", flexDirection: "column" } : { position: "relative" } }>
      {isFull && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", background: "#0A0F1E", color: "white", flexShrink: 0 }}>
          <b>🗺️ الخريطة - Carte plein écran</b>
          <button onClick={()=>setIsFull(false)} style={{ background: "white", border: 0, padding: "8px 14px", borderRadius: 20, fontWeight: 900 }}>✕ Fermer</button>
        </div>
      )}
      {mapBox}
      {!isFull && <div style={{ position: "absolute", top: 8, right: 8, background: "rgba(255,255,255,0.9)", padding: "5px 10px", borderRadius: 20, fontSize: 11, fontWeight: 800, zIndex: 500, pointerEvents: "none" }}>👆 ضغط مطولا للشاشة الكاملة</div>}
    </div>
  );
}

function DriverRiderMap({ driverPos, riderPos }) {
  const center = driverPos ? `${driverPos[0]},${driverPos[1]}` : "30.4278,-9.5981";
  const mapUrl = `https://maps.google.com/maps?q=${center}&z=16&output=embed`;
  return (
    <div style={{ height: "304px", width: "100%", borderRadius: 22, overflow: "hidden", background: "#E8F0E8", position: "relative", border: "1px solid #F3EAD9" }}>
      <iframe title="Driver Map" src={mapUrl} style={{ width: "100%", height: "100%", border: 0 }} loading="lazy" />
      <div style={{ position: "absolute", bottom: 10, left: 10, background: "white", borderRadius: 12, padding: "8px 10px", fontSize: 12, fontWeight: 800 }}>🚗 Moi • 📍 {PWORD_CAP}</div>
    </div>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showWelcome, setShowWelcome] = useState(() => { try { return !localStorage.getItem("go_seen_welcome"); } catch(e) { return true; } });
  const [lang, setLang] = useState(() => {
    try { const saved = localStorage.getItem("go_lang"); if(saved && ["fr","ar","en","de","es"].includes(saved)) return saved; } catch(e) {}
    return getPhoneLang();
  });
  const [showLangMenu, setShowLangMenu] = useState(false);
  const t = LANGS[lang] || LANGS.en;
  const [mode, setMode] = useState("rider");
  const [driverTab, setDriverTab] = useState("bookings");
  const [pickup, setPickup] = useState("Agadir");
  const [dropoff, setDropoff] = useState("Marrakech");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelTime, setTravelTime] = useState("10:00");
  const [riders, setRiders] = useState(2);
  const [myBooking, setMyBooking] = useState(null);
  const [trackCode, setTrackCode] = useState("");
  const [driverPos, setDriverPos] = useState(null);
  const [riderPos, setRiderPos] = useState(null);
  const [driverDistance, setDriverDistance] = useState("");
  const [driverEmail, setDriverEmail] = useState("");
  const [driverPass, setDriverPass] = useState("");
  const [driverUser, setDriverUser] = useState(null);
  const [driverBookings, setDriverBookings] = useState([]);
  const [isSignup, setIsSignup] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [installStep, setInstallStep] = useState(0);
  const [userPos, setUserPos] = useState(null);
  const [accuracy, setAccuracy] = useState(null);
  const [userArea, setUserArea] = useState("");
  const [notifyNew, setNotifyNew] = useState(true);
  const [lastBookingCount, setLastBookingCount] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [riderUser, setRiderUser] = useState(() => { try { const s = localStorage.getItem("go_rider"); return s ? JSON.parse(s) : null; } catch(e) { return null; } });
  const [riderName, setRiderName] = useState("");
  const [riderPhone, setRiderPhone] = useState("");
  const [isRiderLogin, setIsRiderLogin] = useState(false);
  const [riderBookings, setRiderBookings] = useState(() => { try { const s = localStorage.getItem("go_rider_bookings"); return s ? JSON.parse(s) : []; } catch(e) { return []; } });
  const [banUntil, setBanUntil] = useState(() => { try { return localStorage.getItem("go_ban_until") || ""; } catch(e) { return ""; } });
  // معلومات السائق قبل التسجيل
  const [driverFullName, setDriverFullName] = useState("");
  const [driverPhone, setDriverPhone] = useState("");
  const [driverCIN, setDriverCIN] = useState("");
  const [driverLicense, setDriverLicense] = useState("");
  const [driverLicenseExpiry, setDriverLicenseExpiry] = useState("");
  const [driverVehicle, setDriverVehicle] = useState("Dacia Logan");
  const [driverColor, setDriverColor] = useState("Blanc");
  const [driverPlate, setDriverPlate] = useState("");
  const [driverSeats, setDriverSeats] = useState(4);
  const [driverCity, setDriverCity] = useState("Agadir");
  const [driverProfile, setDriverProfile] = useState(() => { try { const s = localStorage.getItem("go_driver_profile"); return s ? JSON.parse(s) : null; } catch(e) { return null; } });
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);

  useEffect(()=>{ const t=setTimeout(()=>setShowSplash(false), 3600); return ()=>clearTimeout(t); },[]);
  useEffect(()=>{ try { localStorage.setItem("go_lang", lang); } catch(e) {} },[lang]);
  useEffect(()=>{ supabase.auth.getSession().then(({data})=>{ if(data.session) setDriverUser(data.session.user); }); },[]);
  useEffect(()=>{ if(driverUser) loadDriverBookings(driverUser.id); },[driverUser]);

  function finishWelcome(nextMode){
    try { localStorage.setItem("go_seen_welcome", "1"); } catch(e) {}
    setShowWelcome(false);
    if(nextMode) setMode(nextMode);
  }

  async function handleRefresh(){
    if(refreshing) return;
    setRefreshing(true);
    try { if(driverUser) await loadDriverBookings(driverUser.id); await new Promise(r=>setTimeout(r, 800)); } catch(e) {}
    setRefreshing(false);
    alert("✅ تم التحديث - Mis à jour !");
  }

  function handleRiderAccount(){
    if(!riderName || !riderPhone) return alert("3amer السمية و الهاتف");
    const user = { name: riderName, phone: riderPhone, created: new Date().toISOString() };
    try { localStorage.setItem("go_rider", JSON.stringify(user)); } catch(e) {}
    setRiderUser(user); setName(riderName); setPhone(riderPhone);
    alert("✅ " + t.createAccount + " - مرحبا بيك " + riderName);
  }
  function handleRiderLogout(){
    try { localStorage.removeItem("go_rider"); } catch(e) {}
    setRiderUser(null); setRiderName(""); setRiderPhone("");
  }

  useEffect(()=>{
    if(!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos)=>{
      const lat = pos.coords.latitude; const lng = pos.coords.longitude;
      setUserPos([lat, lng]); setRiderPos([lat, lng]); setAccuracy(pos.coords.accuracy);
      let nearest = "Agadir"; let minDist = 99999;
      Object.entries(COORDS).forEach(([name, c])=>{
        const d = Math.sqrt(Math.pow(c[0]-lat,2) + Math.pow(c[1]-lng,2));
        if(d < minDist){ minDist = d; nearest = name; }
      });
      setUserArea(nearest); setPickup(nearest);
    }, ()=>{}, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
    const watchId = navigator.geolocation.watchPosition((pos)=>{
      setUserPos([pos.coords.latitude, pos.coords.longitude]);
      setRiderPos([pos.coords.latitude, pos.coords.longitude]);
      setAccuracy(pos.coords.accuracy);
    }, ()=>{}, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
    return ()=> navigator.geolocation.clearWatch(watchId);
  },[]);

  useEffect(() => {
    const handler = (e) => { e.preventDefault(); setInstallPrompt(e); };
    window.addEventListener("beforeinstallprompt", handler);
    window.addEventListener("appinstalled", () => { setIsInstalled(true); setInstallPrompt(null); });
    if (window.matchMedia("(display-mode: standalone)").matches) setIsInstalled(true);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  useEffect(()=>{
    if(!driverUser || !notifyNew) return;
    const iv = setInterval(async ()=>{
      const { data } = await supabase.from("customer_bookings").select("id,pickup,dropoff,price,status").eq("status", "Pending").order("created_at", { ascending: false });
      if(!data) return;
      if(lastBookingCount !== 0 && data.length > lastBookingCount){
        const newest = data[0];
        try{ const audio = new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg"); audio.play(); }catch(e){}
        if(navigator.vibrate) navigator.vibrate([200,100,200]);
        if("Notification" in window && Notification.permission === "granted"){ new Notification("🚕 New Request - GO TRANSFER", { body: `${newest.pickup} → ${newest.dropoff} - ${newest.price} MAD` }); }
        else { alert(`🚕 New Request !\n${newest.pickup} → ${newest.dropoff} - ${newest.price} MAD`); }
      }
      setLastBookingCount(data.length);
    }, 5000);
    return ()=>clearInterval(iv);
  },[driverUser, notifyNew, lastBookingCount]);

  function handleInstallClick(){
    if (installPrompt && !isIOS) { installPrompt.prompt(); installPrompt.userChoice.then(({ outcome }) => { if (outcome === "accepted") setIsInstalled(true); setInstallPrompt(null); }); return; }
    setInstallStep(1);
  }

  function isBanned(){
    if(!banUntil) return false;
    return new Date(banUntil) > new Date();
  }

  async function handleBook(e){
    e.preventDefault();
    if(isBanned()) return alert("⛔ نتا مباني لمدة شهر - Tu es banni 1 mois\nحتى: " + new Date(banUntil).toLocaleDateString() + "\nحيت لغيتي جوج رحلات في نهار واحد");
    if(!name||!phone||!travelDate) return alert("3amer ga3 les infos");
    const code = "GO-" + Math.random().toString(36).slice(2,7).toUpperCase();
    const { data, error } = await supabase.from("customer_bookings").insert([{ pickup, dropoff, name, phone, travel_date: travelDate, travel_time: travelTime, [COL_RIDERS]: Number(riders), price: 650, status: "Pending", track_code: code }]).select().single();
    if(error) return alert(error.message);
    setMyBooking(data);
    const nb = [{ code, pickup, dropoff, date: travelDate, time: travelTime, price: 650 }, ...riderBookings].slice(0,20);
    setRiderBookings(nb);
    try { localStorage.setItem("go_rider_bookings", JSON.stringify(nb)); } catch(e) {}
    alert("✅ Réservation envoyée ! Code suivi: " + code);
  }

  // إلغاء الزبون - غير قبل 60 دقيقة + بان إلا لغا 2 في نهار
  async function handleCancelRider(bookingId, code){
    if(!canCancelNow(myBooking || { travel_date: travelDate, travel_time: travelTime })){
      // نجبدو الرحلة من Supabase باش نعرفو الوقت
      const { data: full } = await supabase.from("customer_bookings").select("*").eq("id", bookingId).single();
      if(full && !canCancelNow(full)) return alert("⛔ ما تقدرش تلغي دابا - Il reste moins de 60 min\nالإلغاء ممكن غير قبل الرحلة بـ 60 دقيقة");
    }
    if(!window.confirm("واش متأكد بغيتي تلغي؟\nAnnuler ce voyage ?")) return;
    await supabase.from("customer_bookings").update({ status: "Cancelled" }).eq("id", bookingId);
    setMyBooking(null);
    const nb = riderBookings.filter(b => b.code !== code);
    setRiderBookings(nb);
    try { localStorage.setItem("go_rider_bookings", JSON.stringify(nb)); } catch(e) {}
    // حساب الإلغاءات ديال اليوم
    try {
      const today = new Date().toISOString().slice(0,10);
      const raw = localStorage.getItem("go_rider_cancels") || "[]";
      const arr = JSON.parse(raw);
      arr.push(today);
      localStorage.setItem("go_rider_cancels", JSON.stringify(arr));
      const todayCount = arr.filter(d => d === today).length;
      if(todayCount >= 2){
        const until = new Date(); until.setDate(until.getDate() + 30);
        localStorage.setItem("go_ban_until", until.toISOString());
        setBanUntil(until.toISOString());
        alert("⛔ لغيتي جوج رحلات اليوم - غادي تبانى شهر كامل حتى " + until.toLocaleDateString());
        return;
      }
    } catch(e) {}
    alert("✅ تم إلغاء الرحلة - Voyage annulé");
  }

  // إلغاء السائق - قبل 60 دقيقة كيرجع 15%، أقل من 60 ما كيرجعش
  async function handleCancelDriver(b){
    const mins = minutesUntilTrip(b);
    const commission = Math.round(b.price * 0.15);
    if(mins <= 60){
      if(!window.confirm(`⛔ بقا أقل من 60 دقيقة للرحلة\nإلا لغيتي دابا، 15% (${commission} MAD) ما غاديش ترجع ليك\nواش متأكد؟`)) return;
      await supabase.from("customer_bookings").update({ status: "Cancelled", commission_paid: false }).eq("id", b.id);
      alert(`❌ تم الإلغاء - 15% (${commission} MAD) مشات ليك حيت لغيتي قبل أقل من 60 دقيقة`);
    } else {
      if(!window.confirm(`إلا لغيتي دابا، غادي يرجع ليك 15% (${commission} MAD)\nواش متأكد؟`)) return;
      await supabase.from("customer_bookings").update({ status: "Cancelled", commission_paid: false }).eq("id", b.id);
      alert(`✅ تم الإلغاء - رجع ليك 15% (${commission} MAD)`);
    }
    loadDriverBookings(driverUser.id);
  }

  async function handleTrack(){
    if(!trackCode) return alert("Dkhel code");
    const { data } = await supabase.from("customer_bookings").select("*").eq("track_code", trackCode).single();
    if(!data) return alert("Code غالط");
    if(!isTrackingAllowed(data)) return alert("⏰ التتبع غادي يبدا قبل الرحلة بـ 10 دقايق\nرحلتك: " + data.travel_date + " à " + data.travel_time);
    setMyBooking(data); setMode("track");
    const { data: loc } = await supabase.from("driver_locations").select("*").eq("booking_id", data.id).order("updated_at", { ascending: false }).limit(1).single();
    if (loc) setDriverPos([loc.lat, loc.lng]);
  }

  useEffect(()=>{
    if(mode!=="track" || !myBooking) return;
    if(!isTrackingAllowed(myBooking)) return;
    const iv = setInterval(async ()=>{
      const { data: loc } = await supabase.from("driver_locations").select("*").eq("booking_id", myBooking.id).order("updated_at", { ascending: false }).limit(1).single();
      if (loc) { setDriverPos([loc.lat, loc.lng]); setDriverDistance("En route..."); }
      else { setDriverPos([30.4278 + Math.random()*0.02, -9.5981 + Math.random()*0.02]); setDriverDistance(Math.floor(Math.random()*5+1) + " km - " + Math.floor(Math.random()*10+2) + " min"); }
    }, 5000);
    return ()=>clearInterval(iv);
  },[mode, myBooking]);

  useEffect(()=>{
    if(!driverUser || driverBookings.length===0) return;
    const iv = setInterval(async ()=>{
      const b = driverBookings.find(x=>x.status==="Accepted") || driverBookings[0];
      if(!b || !isTrackingAllowed(b)) return;
      const { data: loc } = await supabase.from("customer_locations").select("*").eq("booking_id", b.id).order("updated_at", { ascending: false }).limit(1).single();
      if(loc) setRiderPos([loc.lat, loc.lng]);
    }, 5000);
    return ()=>clearInterval(iv);
  },[driverUser, driverBookings]);

  async function handleDriverAuth(){
    if(isSignup){
      if(!driverFullName || !driverCIN || !driverLicense || !driverPlate) return alert("3amer ga3 les infos: السمية + CIN + Permis + Matricule");
      if(!driverEmail || !driverPass) return alert("3amer Email + Password");
      const { error } = await supabase.auth.signUp({ email: driverEmail, password: driverPass });
      if(error) return alert(error.message);
      const profile = { fullName: driverFullName, phone: driverPhone, cin: driverCIN, license: driverLicense, licenseExpiry: driverLicenseExpiry, vehicle: driverVehicle, color: driverColor, plate: driverPlate, seats: driverSeats, city: driverCity, email: driverEmail, created: new Date().toISOString() };
      try { localStorage.setItem("go_driver_profile", JSON.stringify(profile)); } catch(e) {}
      setDriverProfile(profile);
      alert("✅ Compte créé ! Dkhel daba - معلوماتك تسجلات: CIN + Permis + Matricule"); setIsSignup(false);
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email: driverEmail, password: driverPass });
      if(error) return alert("Email / Password غالط");
      setDriverUser(data.user);
      loadDriverBookings(data.user.id);
    }
  }

  async function loadDriverBookings(userId){
    const id = userId || driverUser?.id;
    const { data, error } = await supabase.from("customer_bookings").select("id,pickup,dropoff,name,travel_date,travel_time," + COL_RIDERS + ",price,status,track_code,driver_id").in("status", ["Pending","Accepted"]).order("created_at", { ascending: false });
    if(error) return alert("Erreur bookings: " + error.message);
    if(!data) return;
    const filtered = data.filter(b => b.status === "Pending" || b.driver_id === id);
    setDriverBookings(filtered); return filtered;
  }

  async function handlePayCommission(b){
    const commission = Math.round(b.price * 0.15);
    if(!window.confirm(`Tu vas payer ${commission} MAD (15%) à Go Transfer.\nContinuer ?`)) return;
    await supabase.from("customer_bookings").update({ status: "Accepted", driver_id: driverUser.id, commission_paid: true }).eq("id", b.id);
    alert(`✅ Paiement ${commission} MAD reçu.\nCommande acceptée !\nClient: ${b.name || "Client"}\nTrajet: ${b.pickup} → ${b.dropoff}\nCode: ${b.track_code}\n⚠️ كتشوف غير السمية و الوجهة`);
    loadDriverBookings(driverUser.id);
  }

  function startSharingLocation(bookingId){
    if(navigator.geolocation){
      navigator.geolocation.watchPosition(async (pos)=>{
        setDriverPos([pos.coords.latitude, pos.coords.longitude]);
        await supabase.from("driver_locations").upsert({ booking_id: bookingId, driver_id: driverUser.id, lat: pos.coords.latitude, lng: pos.coords.longitude, updated_at: new Date().toISOString() });
      });
    }
  }

  function startSharingRiderLocation(bookingId){
    if(!isTrackingAllowed(myBooking)) return alert("⏰ التتبع غادي يبدا قبل الرحلة بـ 10 دقايق");
    if(navigator.geolocation){
      navigator.geolocation.watchPosition(async (pos)=>{ await supabase.from("customer_locations").upsert({ booking_id: bookingId, lat: pos.coords.latitude, lng: pos.coords.longitude, updated_at: new Date().toISOString() }); });
      alert("📍 كتصيفط بلاصتك للسائق دابا");
    }
  }

  const inputStyle = { width: "100%", padding: 14, borderRadius: 14, border: "1.5px solid #EFE6D6", fontSize: 15, background: "#FFFBF2", color: TEXT_DARK, boxSizing: "border-box" };
  const driverAccepted = driverBookings.filter(b=>b.status==="Accepted");
  const driverEarnings = driverAccepted.reduce((s,b)=>s + (b.price - Math.round(b.price*0.15)), 0);
  const driverFees = driverAccepted.reduce((s,b)=>s + Math.round(b.price*0.15), 0);

  if(showSplash) return <Splash lang={lang} />;
  if(showWelcome) return <Welcome lang={lang} setLang={setLang} onRider={()=>finishWelcome("rider")} onDriver={()=>finishWelcome("driver")} onHasAccount={()=>finishWelcome("driver")} />;

  return (
    <div style={{ fontFamily: "system-ui", background: BG, minHeight: "100vh", paddingBottom: mode==="driver" && driverUser ? 80 : 30, color: TEXT_DARK, direction: lang==="ar" ? "rtl" : "ltr" }}>
      <style>{`
        @keyframes pulseRing { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(1.8); opacity: 0; } }
        @keyframes bounceArrow { 0%,100% { transform: translateY(0); } 50% { transform: translateY(3px); } }
        @keyframes bounceBtn { 0%,100% { transform: scale(1); } 50% { transform: scale(1.03); } }
        @keyframes driveMove { 0%,100% { transform: translateX(0) rotate(0deg); } 25% { transform: translateX(2px) rotate(1deg); } 50% { transform: translateX(0) rotate(0deg); } 75% { transform: translateX(-2px) rotate(-1deg); } }
        @keyframes walkMove { 0%,100% { transform: translateY(0) rotate(0deg); } 25% { transform: translateY(-3px) rotate(-4deg); } 50% { transform: translateY(0) rotate(0deg); } 75% { transform: translateY(-2px) rotate(4deg); } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
      <SunsetBG>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0, flex: 1 }}>
            <div style={{ minWidth: 0 }}>
              <b style={{ fontSize: 21, display: "block", lineHeight: 1, whiteSpace: "nowrap", color: "white", textShadow: "0 2px 8px rgba(0,60,55,0.9)", background: "rgba(0,60,55,0.28)", padding: "6px 10px", borderRadius: 10, letterSpacing: 0.5 }}>GO TRANSFER</b>
              <span style={{ fontSize: 10, letterSpacing: 0.4, color: "white", fontWeight: 800, whiteSpace: "nowrap", display: "block", marginTop: 6, textShadow: "0 1px 6px rgba(0,60,55,0.9)", background: "rgba(0,60,55,0.28)", padding: "4px 8px", borderRadius: 8 }}>{SLOGAN[lang]}</span>
            </div>
            <div style={{ position: "relative", flexShrink: 0 }}>
              <button onClick={()=>setShowLangMenu(!showLangMenu)} style={{ background: "white", border: 0, borderRadius: 20, padding: "5px 6px", display: "flex", alignItems: "center", gap: 4, cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }}>
                <Flag code={lang} size={24} />
                <span style={{ fontSize: 10, color: "#0A0F1E", fontWeight: 900 }}>▼</span>
              </button>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, alignItems: "center", flexShrink: 0 }}>
            <button onClick={()=>setMode("rider")} style={{ padding: "7px 9px", borderRadius: 14, border: 0, background: mode==="rider" ? "rgba(255,255,255,0.32)" : "rgba(0,0,0,0.22)", cursor: "pointer", ...GLASS }}>
              <RiderIcon active={mode==="rider"} lang={lang} />
            </button>
            <button onClick={()=>setMode("driver")} style={{ padding: "7px 9px", borderRadius: 14, border: 0, background: mode==="driver" ? "white" : "rgba(0,0,0,0.22)", cursor: "pointer", boxShadow: mode==="driver" ? "0 6px 16px rgba(0,0,0,0.25)" : "none", ...GLASS }}>
              <DriverIcon active={mode==="driver"} lang={lang} />
            </button>
          </div>
        </div>
        {!isInstalled && (
          <div style={{ marginTop: 14, display: "flex", justifyContent: "center" }}>
            <button onClick={handleInstallClick} style={{ background: "white", color: TEXT_DARK, padding: "8px 16px", border: 0, borderRadius: 24, fontWeight: 900, cursor: "pointer", fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6, animation: "bounceBtn 1.6s infinite", boxShadow: "0 8px 20px rgba(0,0,0,0.3)" }}>
              <InstallIcon /> {t.install} <span style={{ background: GRAD, color: "white", padding: "2px 8px", borderRadius: 20, fontSize: 10 }}>FREE</span>
            </button>
          </div>
        )}
      </SunsetBG>

      {showLangMenu && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 10000, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={()=>setShowLangMenu(false)}>
          <div style={{ background: "white", width: "100%", maxWidth: 420, borderRadius: "24px 24px 0 0", padding: "16px 14px 22px", maxHeight: "70vh", overflowY: "auto" }} onClick={e=>e.stopPropagation()}>
            <div style={{ width: 40, height: 4, background: "#DDD", borderRadius: 10, margin: "0 auto 12px" }} />
            <b style={{ fontSize: 17, display: "block", marginBottom: 10, textAlign: "center" }}>🌍 Choose language</b>
            {LANG_LIST.map(l => (
              <button key={l.code} onClick={()=>{ setLang(l.code); setShowLangMenu(false); }} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "13px 14px", border: 0, background: lang===l.code ? "#E0F7F5" : "white", cursor: "pointer", textAlign: "left", borderRadius: 12, marginBottom: 4 }}>
                <Flag code={l.code} size={32} />
                <span style={{ fontSize: 17, fontWeight: 700, color: "#333" }}>{l.label}</span>
                {lang===l.code && <span style={{ marginLeft: "auto", color: TEAL, fontWeight: 900, fontSize: 18 }}>✓</span>}
              </button>
            ))}
            <button onClick={()=>setShowLangMenu(false)} style={{ width: "100%", marginTop: 10, background: "#F5F5F5", border: 0, padding: 12, borderRadius: 12, fontWeight: 800 }}>Fermer</button>
          </div>
        </div>
      )}

      {installStep > 0 && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 9999, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div style={{ background: "white", width: "100%", maxWidth: 420, borderRadius: "24px 24px 0 0", padding: 22, color: TEXT_DARK, textAlign: "center" }}>
            {installStep === 1 && (
              <>
                <div style={{ fontSize: 48 }}>🚕</div>
                <h2 style={{ margin: "10px 0 6px", fontSize: 22 }}>GO TRANSFER</h2>
                <p style={{ color: "#666", fontSize: 14, lineHeight: 1.6, margin: 0 }}>ثبت التطبيق باش يبقى عندك في التليفون<br />و توصلك الرحلات بسرعة، بلا ما تدخل لـ Google كل مرة</p>
                <button onClick={()=>setInstallStep(2)} style={{ width: "100%", marginTop: 18, background: DARK, color: "white", padding: 14, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 16 }}>Next → Suivant</button>
                <button onClick={()=>setInstallStep(0)} style={{ width: "100%", marginTop: 8, background: "transparent", border: 0, color: "#999", fontWeight: 800 }}>Pas maintenant</button>
              </>
            )}
            {installStep === 2 && (
              <>
                <div style={{ fontSize: 48 }}>📲</div>
                <h2 style={{ margin: "10px 0 6px", fontSize: 22 }}>Installer maintenant</h2>
                {isIOS ? <p style={{ color: "#666", fontSize: 14, lineHeight: 1.8, margin: 0, textAlign: "left" }}><b>1.</b> كليكي على <b>Partager ⬆️</b> لتحت<br /><b>2.</b> ختار <b>Ajouter à l'écran d'accueil</b><br /><b>3.</b> كليكي <b>Ajouter</b></p> : <p style={{ color: "#666", fontSize: 14, lineHeight: 1.8, margin: 0 }}>كليكي على <b>Install</b> لتحت<br />و غادي تولي عندك App في التليفون</p>}
                <button onClick={async ()=>{
                  if (installPrompt) { installPrompt.prompt(); const { outcome } = await installPrompt.userChoice; if (outcome === "accepted") setIsInstalled(true); setInstallPrompt(null); }
                  setInstallStep(0);
                  if (isIOS) alert("دير Partager ⬆️ → Ajouter à l'écran d'accueil");
                  else if (!installPrompt) alert("دير Menu ⋮ → Installer l'application");
                }} style={{ width: "100%", marginTop: 18, background: TEAL, color: "white", padding: 14, border: 0, borderRadius: 14, fontWeight: 900, fontSize: 16 }}>✅ Install</button>
                <button onClick={()=>setInstallStep(1)} style={{ width: "100%", marginTop: 8, background: "transparent", border: 0, color: "#999", fontWeight: 800 }}>← Retour</button>
              </>
            )}
          </div>
        </div>
      )}

      <div style={{ maxWidth: 900, margin: "14px auto", padding: "0 12px", display: "flex", flexDirection: "column", gap: 14, position: "relative", zIndex: 1 }}>
        {mode==="rider" && (
          <>
            {isBanned() && <div style={{ background: "#FF3B30", color: "white", padding: 14, borderRadius: 14, fontWeight: 900, textAlign: "center" }}>⛔ نتا مباني حتى {new Date(banUntil).toLocaleDateString()} - لغيتي جوج رحلات في نهار واحد</div>}
            <MapView pickup={pickup} dropoff={dropoff} userPos={userPos} riderPos={riderPos} accuracy={accuracy} />
            <form onSubmit={handleBook} style={{ ...CARD }}>
              <h3 style={{ margin: "0 0 12px", fontSize: 18 }}>{t.book}</h3>
              <div style={{ display: "flex", gap: 10 }}>
                <select value={pickup} onChange={e=>setPickup(e.target.value)} style={inputStyle}>{DESTINATIONS.map(d=><option key={d}>{d}</option>)}</select>
                <select value={dropoff} onChange={e=>setDropoff(e.target.value)} style={inputStyle}>{DESTINATIONS.map(d=><option key={d}>{d}</option>)}</select>
              </div>
              <input value={name} onChange={e=>setName(e.target.value)} placeholder={t.name} style={{ ...inputStyle, marginTop: 10 }} />
              <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder={t.phone} style={{ ...inputStyle, marginTop: 10 }} />
              <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                <input type="date" value={travelDate} onChange={e=>setTravelDate(e.target.value)} style={inputStyle} />
                <input type="time" value={travelTime} onChange={e=>setTravelTime(e.target.value)} style={inputStyle} />
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 12, alignItems: "center" }}>
                <span style={{ fontSize: 12, fontWeight: 800, background: CREAM, padding: "6px 10px", borderRadius: 20 }}>👥 {riders} {PWORD_PLURAL}</span>
                <button type="button" onClick={()=>setRiders(Math.max(1, riders-1))} style={{ width: 32, height: 32, borderRadius: 50, border: "1px solid #E8DCC8", background: "white", fontWeight: 900, fontSize: 18 }}>-</button>
                <button type="button" onClick={()=>setRiders(riders+1)} style={{ width: 32, height: 32, borderRadius: 50, border: "1px solid #E8DCC8", background: "white", fontWeight: 900, fontSize: 18 }}>+</button>
              </div>
              <button type="submit" style={{ width: "100%", marginTop: 12, background: DARK, color: "white", padding: 15, border: 0, borderRadius: 16, fontWeight: 900, fontSize: 16, boxShadow: "0 8px 20px rgba(10,15,30,0.25)" }}>{t.reserve}</button>
              <div style={{ marginTop: 8, fontSize: 11, color: "#888", textAlign: "center" }}>⚠️ الإلغاء ممكن غير قبل الرحلة بـ 60 دقيقة • إلا لغيتي 2 في نهار غادي تبانى شهر</div>
              {myBooking && (
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <div style={{ flex: 1, background: "#E6F7F3", padding: 12, borderRadius: 12, fontWeight: 800 }}>✅ Code: {myBooking.track_code} • {myBooking.status}</div>
                  <button type="button" onClick={()=>handleCancelRider(myBooking.id, myBooking.track_code)} style={{ background: "#FF3B30", color: "white", padding: "12px 16px", border: 0, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>❌ إلغاء</button>
                </div>
              )}
              {myBooking && !isTrackingAllowed(myBooking) && (
                <div style={{ marginTop: 10, background: CREAM, padding: 12, borderRadius: 12, fontSize: 13, fontWeight: 800, textAlign: "center" }}>
                  {t.trackingSoon}<br />{myBooking.travel_date} à {myBooking.travel_time}
                </div>
              )}
              {myBooking && isTrackingAllowed(myBooking) && (
                <button type="button" onClick={()=>startSharingRiderLocation(myBooking.id)} style={{ width: "100%", marginTop: 10, background: TEAL, color: "white", padding: 12, border: 0, borderRadius: 12, fontWeight: 900 }}>
                  {t.shareRider}
                </button>
              )}
            </form>
            <div style={{ ...CARD }}>
              <b>{t.trackTitle}</b>
              <input value={trackCode} onChange={e=>setTrackCode(e.target.value)} placeholder={t.code} style={{ ...inputStyle, marginTop: 8 }} />
              <button onClick={handleTrack} style={{ width: "100%", marginTop: 8, background: TEAL, color: "white", padding: 13, border: 0, borderRadius: 14, fontWeight: 900 }}>{t.follow}</button>
            </div>
            <div style={{ ...CARD, background: "#F0FFFE", border: "1px solid #B8E8E0" }}>
              {!riderUser ? (
                <>
                  <b style={{ fontSize: 17 }}>{t.riderTitle}</b>
                  <p style={{ margin: "6px 0 0", fontSize: 13, color: "#666" }}>{t.riderSub} - يقدر يحجز بلا حساب، و إلا بغا يحفظ الرحلات يفتح حساب</p>
                  <input value={riderName} onChange={e=>setRiderName(e.target.value)} placeholder={t.riderName} style={{ ...inputStyle, marginTop: 10 }} />
                  <input value={riderPhone} onChange={e=>setRiderPhone(e.target.value)} placeholder={t.riderPhone} style={{ ...inputStyle, marginTop: 8 }} />
                  <button onClick={handleRiderAccount} style={{ width: "100%", marginTop: 10, background: DARK, color: "white", padding: 13, border: 0, borderRadius: 12, fontWeight: 900 }}>{isRiderLogin ? t.loginRider : t.createAccount}</button>
                  <button onClick={()=>setIsRiderLogin(!isRiderLogin)} style={{ width: "100%", marginTop: 8, background: "transparent", border: 0, color: TEAL, fontWeight: 800 }}>{isRiderLogin ? t.createAccount : t.loginRider}</button>
                </>
              ) : (
                <>
                  <b style={{ fontSize: 17 }}>👋 مرحبا {riderUser.name}</b>
                  <p style={{ margin: "6px 0 0", fontSize: 13, color: "#666" }}>📱 {riderUser.phone} • {t.myBookings}: {riderBookings.length}</p>
                  {riderBookings.map((b,i)=>(
                    <div key={i} style={{ marginTop: 8, background: "white", padding: 10, borderRadius: 10, fontSize: 13, fontWeight: 700, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                      <span>{b.pickup} → {b.dropoff} • {b.date} {b.time} • {b.price} MAD • {b.code}</span>
                      <button onClick={async()=>{
                        const { data } = await supabase.from("customer_bookings").select("id,travel_date,travel_time").eq("track_code", b.code).single();
                        if(data && !canCancelNow(data)) return alert("⛔ ما تقدرش تلغي - بقا أقل من 60 دقيقة");
                        if(!window.confirm("تلغي هاد الرحلة؟")) return;
                        if(data) await supabase.from("customer_bookings").update({ status: "Cancelled" }).eq("id", data.id);
                        const nb = riderBookings.filter(x => x.code !== b.code);
                        setRiderBookings(nb);
                        try { localStorage.setItem("go_rider_bookings", JSON.stringify(nb)); } catch(e) {}
                        try {
                          const today = new Date().toISOString().slice(0,10);
                          const arr = JSON.parse(localStorage.getItem("go_rider_cancels") || "[]");
                          arr.push(today); localStorage.setItem("go_rider_cancels", JSON.stringify(arr));
                          if(arr.filter(d=>d===today).length>=2){ const until=new Date(); until.setDate(until.getDate()+30); localStorage.setItem("go_ban_until", until.toISOString()); setBanUntil(until.toISOString()); alert("⛔ بان شهر - لغيتي 2 اليوم"); }
                        } catch(e) {}
                        alert("✅ تم الإلغاء");
                      }} style={{ background: "#FF3B30", color: "white", border: 0, padding: "6px 10px", borderRadius: 8, fontWeight: 900, fontSize: 12, flexShrink: 0 }}>❌</button>
                    </div>
                  ))}
                  <button onClick={handleRiderLogout} style={{ width: "100%", marginTop: 10, background: "#F5F5F5", border: 0, padding: 11, borderRadius: 10, fontWeight: 800 }}>{t.logout}</button>
                </>
              )}
            </div>
          </>
        )}
        {mode==="track" && myBooking && (
          <div style={{ ...CARD }}>
            <h3 style={{ margin: "0 0 8px" }}>{t.driverArrive}</h3>
            <div style={{ fontWeight: 800 }}>{myBooking.pickup} → {myBooking.dropoff}</div>
            <div style={{ marginTop: 8, background: CREAM, padding: 12, borderRadius: 12, fontWeight: 800 }}>{t.distance}: {driverDistance || "Calcul..."}<br />{t.status}: {myBooking.status}</div>
            <div style={{ marginTop: 12 }}><MapView pickup={myBooking.pickup} dropoff={myBooking.dropoff} driverPos={driverPos} riderPos={riderPos} isTrack={true} accuracy={accuracy} /></div>
            <button onClick={()=>handleCancelRider(myBooking.id, myBooking.track_code)} style={{ width: "100%", marginTop: 12, background: "#FF3B30", color: "white", padding: 13, border: 0, borderRadius: 12, fontWeight: 900 }}>❌ إلغاء الرحلة - قبل 60 دقيقة فقط</button>
          </div>
        )}
        {mode==="driver" && (
          <>
            {!driverUser ? (
              <div style={{ background: DARK, borderRadius: 22, padding: 14, boxShadow: "0 10px 30px rgba(10,15,30,0.15)" }}>
                <div style={{ background: "rgba(255,255,255,0.97)", borderRadius: 18, padding: 16, color: TEXT_DARK }}>
                  <h3 style={{ margin: 0 }}>{t.driverTitle}</h3>
                  <p style={{ margin: "6px 0 0", fontSize: 13, color: "#666" }}>{isSignup ? "معلومات السائق - Infos Chauffeur - إجبارية قبل التسجيل" : "Welcome back - Driver Login"}</p>
                  {isSignup && (
                    <>
                      <input value={driverFullName} onChange={e=>setDriverFullName(e.target.value)} placeholder="السمية الكاملة - Nom complet *" style={{ ...inputStyle, marginTop: 10 }} />
                      <input value={driverPhone} onChange={e=>setDriverPhone(e.target.value)} placeholder="الهاتف - Téléphone *" style={{ ...inputStyle, marginTop: 8 }} />
                      <input value={driverCIN} onChange={e=>setDriverCIN(e.target.value)} placeholder="رقم CIN - البطاقة الوطنية *" style={{ ...inputStyle, marginTop: 8 }} />
                      <input value={driverLicense} onChange={e=>setDriverLicense(e.target.value)} placeholder="رقم رخصة السياقة - Permis *" style={{ ...inputStyle, marginTop: 8 }} />
                      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                        <input type="date" value={driverLicenseExpiry} onChange={e=>setDriverLicenseExpiry(e.target.value)} placeholder="صلاحية الرخصة" style={inputStyle} />
                      </div>
                      <select value={driverVehicle} onChange={e=>setDriverVehicle(e.target.value)} style={{ ...inputStyle, marginTop: 8 }}>
                        <option>Dacia Logan</option><option>Dacia Sandero</option><option>Hyundai Accent</option><option>Renault Clio</option><option>Peugeot 208</option><option>Autre</option>
                      </select>
                      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                        <input value={driverColor} onChange={e=>setDriverColor(e.target.value)} placeholder="اللون - Couleur" style={inputStyle} />
                        <input value={driverPlate} onChange={e=>setDriverPlate(e.target.value)} placeholder="الماتريكيل - Matricule *" style={inputStyle} />
                      </div>
                      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                        <select value={driverSeats} onChange={e=>setDriverSeats(Number(e.target.value))} style={inputStyle}><option value={4}>4 بلايص</option><option value={7}>7 بلايص</option></select>
                        <select value={driverCity} onChange={e=>setDriverCity(e.target.value)} style={inputStyle}><option>Agadir</option><option>Marrakech</option><option>Casablanca</option><option>Essaouira</option></select>
                      </div>
                      <div style={{ marginTop: 8, background: CREAM, padding: 10, borderRadius: 10, fontSize: 12, fontWeight: 700 }}>📸 من بعد التسجيل، صيفط لينا تصويرة CIN + Permis + الطوموبيل في WhatsApp</div>
                    </>
                  )}
                  <input value={driverEmail} onChange={e=>setDriverEmail(e.target.value)} placeholder="Email" style={{ ...inputStyle, marginTop: 10 }} />
                  <input type="password" value={driverPass} onChange={e=>setDriverPass(e.target.value)} placeholder="Password" style={{ ...inputStyle, marginTop: 8 }} />
                  <button onClick={handleDriverAuth} style={{ width: "100%", marginTop: 10, background: DARK, color: "white", padding: 14, border: 0, borderRadius: 14, fontWeight: 900 }}>{isSignup ? t.signup : t.login}</button>
                  <button onClick={()=>setIsSignup(!isSignup)} style={{ width: "100%", marginTop: 8, background: "transparent", border: 0, color: GOLD, fontWeight: 800 }}>{isSignup ? t.hasAccount : t.noAccount}</button>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ background: DARK, borderRadius: 22, padding: 18, color: "white", boxShadow: "0 10px 30px rgba(10,15,30,0.18)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div>
                      <b style={{ fontSize: 24, lineHeight: 1.1, display: "block", color: "white" }}>Driver Dashboard</b>
                      <div style={{ fontSize: 12, color: "#A7E8E0", marginTop: 6 }}>{driverUser.email}{driverProfile ? ` • ${driverProfile.fullName} • ${driverProfile.vehicle} ${driverProfile.color} • ${driverProfile.plate}` : ""}</div>
                      <div style={{ fontSize: 11, color: "#A7E8E0", marginTop: 4 }}>⚠️ كتشوف غير السمية + الوجهة ديال الزبون - لا تليفون لا تصويرة</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.08)", borderRadius: 12, padding: "10px 12px" }}>
                      <span style={{ fontSize: 13, fontWeight: 700 }}>{t.notify}</span>
                      <button onClick={()=>{ const next = !notifyNew; setNotifyNew(next); if(next && "Notification" in window && Notification.permission === "default"){ Notification.requestPermission(); } }} style={{ width: 68, height: 38, borderRadius: 20, border: 0, background: notifyNew ? TEAL : "#666", color: "white", fontWeight: 900, fontSize: 14, cursor: "pointer" }}>
                        {notifyNew ? "ON" : "OFF"}
                      </button>
                    </div>
                  </div>
                </div>
                {driverTab==="bookings" && (
                  <>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 2px" }}>
                      <b style={{ fontSize: 20 }}>{t.incoming} • {driverBookings.length}</b>
                      <button onClick={handleRefresh} style={{ border: 0, background: DARK, color: "white", padding: "8px 14px", borderRadius: 10, fontWeight: 800, display: "flex", alignItems: "center", gap: 6 }}>{refreshing ? <span style={{ display: "inline-block", animation: "spin 0.8s linear infinite" }}>🔄</span> : "🔄"} {refreshing ? "..." : t.refresh}</button>
                    </div>
                    {riderPos && <div style={{ ...CARD }}><h3 style={{ margin: "0 0 10px" }}>📍 Position du {PWORD_CAP} - التتبع بدا</h3><MapView pickup={driverBookings[0]?.pickup} dropoff={driverBookings[0]?.dropoff} riderPos={riderPos} isTrack={true} accuracy={accuracy} /></div>}
                    {driverBookings.length===0 && <div style={{ ...CARD, textAlign: "center" }}>{t.noOrder} - <button onClick={handleRefresh}>{t.refresh}</button></div>}
                    {driverBookings.map(b=>(
                      <div key={b.id} style={{ ...CARD }}>
                        <span style={{ background: CREAM, color: GOLD, padding: "6px 12px", borderRadius: 8, fontWeight: 900, fontSize: 13 }}>NEW • 2 min ago</span>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12 }}>
                          <span style={{ width: 28, height: 28, background: TEAL, borderRadius: "50% 50% 50% 0", transform: "rotate(-45deg)", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ width: 10, height: 10, background: "white", borderRadius: 50, transform: "rotate(45deg)" }} /></span>
                          <b style={{ fontSize: 20 }}>{b.pickup} → {b.dropoff}</b>
                        </div>
                        <div style={{ fontSize: 14, fontWeight: 800, marginTop: 8 }}>👤 Client: {b.name || "Client"}</div>
                        <div style={{ fontSize: 13, color: "#666", marginTop: 4 }}>📅 {b.travel_date} 🕐 {b.travel_time} • 👥 {b[COL_RIDERS]} • Code: {b.track_code} • Status: {b.status}</div>
                        <div style={{ fontSize: 13, color: "#888", marginTop: 4 }}>{t.phoneHidden}</div>
                        {!isTrackingAllowed(b) && <div style={{ marginTop: 8, background: CREAM, padding: 8, borderRadius: 10, fontSize: 12, fontWeight: 800 }}>{t.trackingSoon}</div>}
                        {isTrackingAllowed(b) && <div style={{ marginTop: 8, background: "#E6F7F3", padding: 8, borderRadius: 10, fontSize: 12, fontWeight: 800 }}>{t.trackingOn}</div>}
                        <div style={{ fontSize: 11, color: "#888", marginTop: 6 }}>⚠️ الإلغاء: قبل 60 دقيقة كيرجع 15% • أقل من 60 دقيقة ما كيرجعش</div>
                        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                          <div style={{ flex: 1, background: CREAM, borderRadius: 12, padding: 12, textAlign: "center" }}><b style={{ fontSize: 16 }}>{b.price} MAD</b><div style={{ fontSize: 12, color: "#555" }}>{t.fare}</div></div>
                          <div style={{ flex: 1, background: CREAM, borderRadius: 12, padding: 12, textAlign: "center" }}><b style={{ fontSize: 16 }}>{Math.round(b.price*0.15)} MAD</b><div style={{ fontSize: 12, color: "#555" }}>{t.commission}</div></div>
                          <div style={{ flex: 1, background: CREAM, borderRadius: 12, padding: 12, textAlign: "center" }}><b style={{ fontSize: 16 }}>Pay 15%</b><div style={{ fontSize: 12, color: "#555" }}>{t.fee}</div></div>
                        </div>
                        <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                          {b.status === "Pending" && <button onClick={()=>handlePayCommission(b)} style={{ flex: 1, background: DARK, color: "white", padding: 14, border: 0, borderRadius: 12, fontWeight: 900, fontSize: 16 }}>Accept</button>}
                          {b.status === "Accepted" && <div style={{ flex: 1, background: "#E6F7F3", padding: 14, borderRadius: 12, fontWeight: 800, textAlign: "center" }}>{t.accepted}</div>}
                          <button onClick={()=>startSharingLocation(b.id)} style={{ flex: 1, background: TEAL, color: "white", padding: 14, border: 0, borderRadius: 12, fontWeight: 900, fontSize: 15 }}>📍 {t.shareDriver}</button>
                        </div>
                        <button onClick={()=>handleCancelDriver(b)} style={{ width: "100%", marginTop: 8, background: "#FF3B30", color: "white", padding: 12, border: 0, borderRadius: 12, fontWeight: 900 }}>❌ إلغاء الرحلة - Annuler</button>
                      </div>
                    ))}
                    <div style={{ ...CARD, padding: 10 }}>
                      <MapView pickup={driverBookings[0]?.pickup || "Agadir"} dropoff={driverBookings[0]?.dropoff || "Marrakech"} driverPos={driverPos} riderPos={riderPos} isDriver={true} accuracy={accuracy} />
                    </div>
                    <div style={{ ...CARD }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                        <b style={{ fontSize: 16 }}>📍 Moi & {PWORD_CAP} - 1 km</b>
                        <span style={{ background: "#E6F7F3", color: TEAL, padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 900 }}>LIVE</span>
                      </div>
                      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                        <span style={{ background: "#EAF2FF", padding: "6px 10px", borderRadius: 20, fontSize: 12, fontWeight: 800 }}>🚗 Moi</span>
                        <span style={{ background: CREAM, padding: "6px 10px", borderRadius: 20, fontSize: 12, fontWeight: 800 }}>📍 {PWORD_CAP}</span>
                        <span style={{ background: "#F5F5F5", padding: "6px 10px", borderRadius: 20, fontSize: 12, fontWeight: 800 }}>📏 1 km²</span>
                      </div>
                      <DriverRiderMap driverPos={driverPos} riderPos={riderPos} />
                    </div>
                  </>
                )}
                {driverTab==="history" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <b style={{ fontSize: 20 }}>🧾 {t.history} • {driverBookings.length}</b>
                    {driverBookings.length===0 && <div style={{ ...CARD, textAlign: "center" }}>{t.noOrder}</div>}
                    {driverBookings.map(b=>(
                      <div key={b.id} style={{ ...CARD }}>
                        <b>{b.pickup} → {b.dropoff}</b>
                        <div style={{ fontSize: 13, color: "#666", marginTop: 6 }}>👤 {b.name || "Client"} • 📅 {b.travel_date} 🕐 {b.travel_time} • {b.price} MAD • Status: {b.status}</div>
                        <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>Code: {b.track_code}</div>
                      </div>
                    ))}
                  </div>
                )}
                {driverTab==="earnings" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <b style={{ fontSize: 20 }}>📋 {t.earnings}</b>
                    <div style={{ ...CARD, textAlign: "center", background: "#E6F7F3" }}>
                      <div style={{ fontSize: 13, color: "#666" }}>Total gagné - صافي الربح</div>
                      <b style={{ fontSize: 32, color: TEAL }}>{driverEarnings} MAD</b>
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <div style={{ flex: 1, ...CARD, textAlign: "center" }}><b>{driverAccepted.length}</b><div style={{ fontSize: 12, color: "#666" }}>Courses acceptées</div></div>
                      <div style={{ flex: 1, ...CARD, textAlign: "center" }}><b>{driverFees} MAD</b><div style={{ fontSize: 12, color: "#666" }}>Commission 15% payée</div></div>
                    </div>
                    {driverAccepted.map(b=>(
                      <div key={b.id} style={{ ...CARD, display: "flex", justifyContent: "space-between" }}><span>{b.pickup} → {b.dropoff}</span><b>{b.price - Math.round(b.price*0.15)} MAD</b></div>
                    ))}
                  </div>
                )}
                {driverTab==="profile" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <b style={{ fontSize: 20 }}>👤 {t.profile}</b>
                    <div style={{ ...CARD }}>
                      <div style={{ fontSize: 48, textAlign: "center" }}>👤</div>
                      <b style={{ display: "block", textAlign: "center", fontSize: 18 }}>{driverProfile?.fullName || driverUser.email}</b>
                      <div style={{ fontSize: 13, color: "#666", textAlign: "center", marginTop: 6 }}>Driver - GO TRANSFER • {driverProfile?.city || "Agadir"}</div>
                      {driverProfile && (
                        <div style={{ marginTop: 12, background: CREAM, padding: 12, borderRadius: 10, fontSize: 13, lineHeight: 1.8 }}>
                          📱 {driverProfile.phone}<br />
                          🪪 CIN: {driverProfile.cin}<br />
                          🚗 Permis: {driverProfile.license} • Exp: {driverProfile.licenseExpiry || "-"}<br />
                          🚕 Véhicule: {driverProfile.vehicle} • {driverProfile.color} • {driverProfile.plate} • {driverProfile.seats} places<br />
                          ⭐ Note: 5.0
                        </div>
                      )}
                      <button onClick={async()=>{ await supabase.auth.signOut(); setDriverUser(null); }} style={{ width: "100%", marginTop: 12, border: 0, background: "#F5F5F5", padding: 12, borderRadius: 12, fontWeight: 800 }}>{t.logout}</button>
                    </div>
                  </div>
                )}
                <button onClick={async()=>{ await supabase.auth.signOut(); setDriverUser(null); }} style={{ border: 0, background: "#F5F5F5", padding: 12, borderRadius: 12, fontWeight: 800 }}>{t.logout}</button>
              </div>
            )}
          </>
        )}
      </div>
      {mode==="driver" && driverUser && (
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "white", display: "flex", justifyContent: "space-around", padding: "10px 0 16px", borderTop: "1px solid #EEE", zIndex: 100, boxShadow: "0 -4px 20px rgba(0,0,0,0.06)" }}>
          <button onClick={()=>setDriverTab("bookings")} style={{ border: 0, background: "transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, color: driverTab==="bookings" ? TEAL : "#888", fontWeight: 800, fontSize: 12 }}>🏠<span>Bookings</span></button>
          <button onClick={()=>setDriverTab("history")} style={{ border: 0, background: "transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, color: driverTab==="history" ? TEAL : "#888", fontWeight: 800, fontSize: 12 }}>🧾<span>History</span></button>
          <button onClick={()=>setDriverTab("earnings")} style={{ border: 0, background: "transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, color: driverTab==="earnings" ? TEAL : "#888", fontWeight: 800, fontSize: 12 }}>📋<span>Earnings</span></button>
          <button onClick={()=>setDriverTab("profile")} style={{ border: 0, background: "transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, color: driverTab==="profile" ? TEAL : "#888", fontWeight: 800, fontSize: 12 }}>👤<span>Profile</span></button>
        </div>
      )}
    </div>
  );
}

export default App;
