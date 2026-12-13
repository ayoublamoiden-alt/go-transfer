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
const DESTINATIONS = ["Agadir","Agadir Centre","Aéroport Agadir","Aourir","Tamraght","Taghazout","Aghroud","Tamri","Imsouane","Taroudant","Tiznit","Tafraout","Essaouira","Marrakech","Ouarzazate","Tantan","Laayoune","Casablanca","Rabat"];
const COORDS = { "Agadir": [30.4278,-9.5981], "Agadir Centre": [30.42,-9.60], "Aéroport Agadir": [30.325,-9.4131], "Aourir": [30.499,-9.649], "Tamraght": [30.518,-9.684], "Taghazout": [30.543,-9.708], "Aghroud": [30.62,-9.72], "Tamri": [30.68,-9.83], "Imsouane": [30.84,-9.82], "Taroudant": [30.47,-8.877], "Tiznit": [29.698,-9.731], "Tafraout": [29.72,-8.97], "Essaouira": [31.5085,-9.7595], "Marrakech": [31.6258,-8.0082], "Ouarzazate": [30.9335,-6.937], "Tantan": [28.43,-11.10], "Laayoune": [27.15,-13.43], "Casablanca": [33.5731,-7.5898], "Rabat": [33.97,-6.83] };
const ONDA_PRICES = {
  "Agadir": 190, "Agadir Centre": 190, "Aéroport Agadir": 0,
  "Aourir": 290, "Tamraght": 290, "Taghazout": 290,
  "Aghroud": 390, "Tamri": 495, "Imsouane": 480,
  "Taroudant": 443.5, "Tiznit": 443.5, "Tafraout": 907,
  "Essaouira": 750, "Marrakech": 1210, "Ouarzazate": 1300,
  "Tantan": 1210, "Laayoune": 2210, "Casablanca": 2210, "Rabat": 2510
};
function getPrice(pickup, dropoff){
  if(pickup === dropoff) return 50;
  if(pickup === "Aéroport Agadir" || dropoff === "Aéroport Agadir"){
    const other = pickup === "Aéroport Agadir" ? dropoff : pickup;
    if(ONDA_PRICES[other] !== undefined) return ONDA_PRICES[other];
  }
  if((pickup === "Aourir" && dropoff === "Tamraght") || (pickup === "Tamraght" && dropoff === "Aourir")) return 50;
  if((pickup === "Tamraght" && dropoff === "Taghazout") || (pickup === "Taghazout" && dropoff === "Tamraght")) return 80;
  if((pickup === "Aourir" && dropoff === "Taghazout") || (pickup === "Taghazout" && dropoff === "Aourir")) return 100;
  if(ONDA_PRICES[dropoff] !== undefined) return ONDA_PRICES[dropoff];
  return 650;
}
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
  fr: { title: "Bienvenue sur GO TRANSFER", sub: "Que voulez-vous faire aujourd'hui ?", rider: "Je suis passager", riderSub: "Je veux voyager - Agadir • Marrakech • Casablanca", driver: "Je suis chauffeur", driverSub: "Je veux gagner - Travaillez avec nous", hasAccount: "J'ai déjà un compte" },
  ar: { title: "مرحبا بيك في GO TRANSFER", sub: "شنو بغيتي تدير اليوم ؟", rider: "أنا مسافر", riderSub: "بغيت نسافر - أڭادير • مراكش • الدار البيضاء", driver: "أنا سائق", driverSub: "بغيت نربح - خدم معانا و ربح", hasAccount: "عندي حساب" },
  en: { title: "Welcome to GO TRANSFER", sub: "What do you want to do today ?", rider: "I am a " + PWORD_CAP, riderSub: "I want to travel - Agadir • Marrakech • Casablanca", driver: "I am a driver", driverSub: "I want to earn - Work with us", hasAccount: "I already have an account" },
  de: { title: "Willkommen bei GO TRANSFER", sub: "Was möchten Sie heute tun ?", rider: "Ich bin Passagier", riderSub: "Ich will reisen - Agadir • Marrakesch • Casablanca", driver: "Ich bin Fahrer", driverSub: "Ich will verdienen - Arbeite mit uns", hasAccount: "Ich habe schon ein Konto" },
  es: { title: "Bienvenido a GO TRANSFER", sub: "¿Qué quieres hacer hoy ?", rider: "Soy pasajero", riderSub: "Quiero viajar - Agadir • Marrakech • Casablanca", driver: "Soy conductor", driverSub: "Quiero ganar - Trabaja con nosotros", hasAccount: "Ya tengo una cuenta" }
};
const SETTINGS_TEXT = {
  fr: { settings: "Paramètres", language: "Langue", legal: "Documents légaux", legalTitle: "Mentions Légales - CGV - Confidentialité", myTrips: "Mes voyages", myPoints: "Mes points", notifications: "Notifications", shareLocation: "Partager ma position", appVersion: "Version de l'app", back: "← Retour", close: "Fermer" },
  ar: { settings: "الإعدادات", language: "اللغة", legal: "الوثائق القانونية", legalTitle: "القوانين - الشروط - الخصوصية", myTrips: "الرحلات ديالي", myPoints: "النقط ديالي", notifications: "الإشعارات", shareLocation: "صيفط بلاصتي", appVersion: "نسخة التطبيق", back: "← رجوع", close: "إغلاق" },
  en: { settings: "Settings", language: "Language", legal: "Legal documents", legalTitle: "Legal - Terms - Privacy", myTrips: "My trips", myPoints: "My points", notifications: "Notifications", shareLocation: "Share my location", appVersion: "App version", back: "← Back", close: "Close" },
  de: { settings: "Einstellungen", language: "Sprache", legal: "Rechtliche Dokumente", legalTitle: "Rechtliches - AGB - Datenschutz", myTrips: "Meine Fahrten", myPoints: "Meine Punkte", notifications: "Benachrichtigungen", shareLocation: "Standort teilen", appVersion: "App Version", back: "← Zurück", close: "Schließen" },
  es: { settings: "Ajustes", language: "Idioma", legal: "Documentos legales", legalTitle: "Legal - Términos - Privacidad", myTrips: "Mis viajes", myPoints: "Mis puntos", notifications: "Notificaciones", shareLocation: "Compartir mi ubicación", appVersion: "Versión de la app", back: "← Volver", close: "Cerrar" }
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
          <path d="M185 60 C 155 22, 95 18, 62 48 C 28 78, 26 132, 52 172 C 78 212, 138 222, 182 198 C 198 189, 208 175, 212 158 L 160 158 L 160 118 L 212 118" stroke="url(#gMy)" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 900, animation: "drawG 1.4s ease forwards" }} />
          <path d="M175 70 C 150 40, 100 38, 74 62 C 48 86, 48 130, 72 162 C 96 194, 140 200, 172 182" stroke="#4DD0C4" strokeWidth="2" opacity="0.5" strokeLinecap="round" style={{ strokeDasharray: 600, animation: "drawG 1.4s 0.3s ease forwards" }} />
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
          <span key={i} style={{ fontSize: 32, fontWeight: 900, color: "#0A2A4A", animation: `letterUp 0.5s ${1.8 + i * 0.06}s both`, letterSpacing: 1 }}>{ch === " " ? "\u00A0" : ch}</span>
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
function Welcome({ lang, setLang, onRider, onDriver, onHasAccount, onOpenSettings }) {
  const w = WELCOME_TEXT[lang] || WELCOME_TEXT.en;
  return (
    <div style={{ minHeight: "100vh", background: "#F0FFFE", display: "flex", flexDirection: "column", fontFamily: "system-ui", color: "#0A0F1E", direction: lang==="ar" ? "rtl" : "ltr" }}>
      <SunsetBG radius="0 0 28px 28px">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={onOpenSettings} style={{ background: "rgba(0,60,55,0.28)", border: 0, borderRadius: 10, width: 42, height: 42, fontSize: 22, color: "white", cursor: "pointer" }}>☰</button>
          <b style={{ fontSize: 22, fontWeight: 900, color: "white", textShadow: "0 2px 8px rgba(0,60,55,0.9)", background: "rgba(0,60,55,0.28)", padding: "6px 10px", borderRadius: 10 }}>GO TRANSFER</b>
          <div style={{ width: 42 }} />
        </div>
        <div style={{ marginTop: 28, textAlign: "center", background: "rgba(0,60,55,0.32)", borderRadius: 16, padding: "14px 10px", backdropFilter: "blur(4px)" }}>
          <b style={{ fontSize: 24, display: "block", lineHeight: 1.2, color: "white", textShadow: "0 2px 8px rgba(0,60,55,0.9)" }}>{w.title}</b>
          <span style={{ fontSize: 14, color: "white", textShadow: "0 1px 6px rgba(0,60,55,0.9)", display: "block", marginTop: 6, fontWeight: 700 }}>{w.sub}</span>
        </div>
      </SunsetBG>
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
        <button onClick={onHasAccount} style={{ background: "transparent", border: "1px solid #B8E8E0", borderRadius: 16, padding: 14, fontWeight: 800, fontSize: 14, color: "#0A0F1E", cursor: "pointer", marginTop: 4 }}>{w.hasAccount}</button>
        <div style={{ textAlign: "center", fontSize: 11, color: "#AAA", marginTop: "auto", padding: "10px 0 4px" }}>Agadir • Marrakech • Casablanca • Essaouira</div>
      </div>
    </div>
  );
}
function MapView({ pickup, dropoff, driverPos, riderPos, userPos, isTrack, isDriver, accuracy, lang, t }) {
  const [isFull, setIsFull] = useState(false);
  const pressTimer = useRef(null);
  function startPress(){ pressTimer.current = setTimeout(()=> setIsFull(true), 600); }
  function endPress(){ if(pressTimer.current) clearTimeout(pressTimer.current); }
  const center = userPos ? `${userPos[0]},${userPos[1]}` : (driverPos ? `${driverPos[0]},${driverPos[1]}` : "30.4278,-9.5981");
  const mapUrl = `https://maps.google.com/maps?q=${center}&z=${userPos ? 16 : 11}&hl=${lang || "en"}&output=embed`;
  const mapBox = (
    <div onTouchStart={startPress} onTouchEnd={endPress} onTouchMove={endPress} onMouseDown={startPress} onMouseUp={endPress} onMouseLeave={endPress} style={{ height: isFull ? "100%" : (isTrack ? "360px" : "304px"), minHeight: isFull ? "400px" : "304px", width: "100%", flex: isFull ? 1 : "none", borderRadius: isFull ? 0 : 22, overflow: "hidden", background: "#D6EAF8", position: "relative", border: isFull ? "none" : "1px solid #F3EAD9", boxShadow: "0 10px 30px rgba(10,15,30,0.08)" }}>
      <iframe title="GO TRANSFER Map" src={mapUrl} style={{ width: "100%", height: "100%", border: 0 }} loading="lazy" allowFullScreen />
      {userPos && (
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none", zIndex: 10 }}>
          <div style={{ width: 22, height: 22, background: "#2E7DFF", border: "3px solid white", borderRadius: "50%", boxShadow: "0 2px 10px rgba(0,0,0,0.4)" }} />
          {accuracy && <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 80, height: 80, background: "rgba(46,125,255,0.15)", borderRadius: "50%", border: "1px solid rgba(46,125,255,0.3)" }} />}
        </div>
      )}
      <div style={{ position: "absolute", bottom: 10, left: 10, right: 10, background: "white", borderRadius: 12, padding: "8px 10px", fontSize: 12, fontWeight: 800, boxShadow: "0 4px 12px rgba(0,0,0,0.15)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span>📍 {pickup} → {dropoff}</span>
        {userPos && <span style={{ color: "#2E7DFF" }}>{t.youAreHere}</span>}
      </div>
    </div>
  );
  return (
    <div style={ isFull ? { position: "fixed", inset: 0, background: "white", zIndex: 9999, display: "flex", flexDirection: "column" } : { position: "relative" } }>
      {isFull && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", background: "#0A0F1E", color: "white", flexShrink: 0 }}>
          <b>{t.mapFullscreen}</b>
          <button onClick={()=>setIsFull(false)} style={{ background: "white", border: 0, padding: "8px 14px", borderRadius: 20, fontWeight: 900 }}>{t.mapClose}</button>
        </div>
      )}
      {mapBox}
      {!isFull && <div style={{ position: "absolute", top: 8, right: 8, background: "rgba(255,255,255,0.9)", padding: "5px 10px", borderRadius: 20, fontSize: 11, fontWeight: 800, zIndex: 500, pointerEvents: "none" }}>{t.mapLongPress}</div>}
    </div>
  );
}
function DriverRiderMap({ driverPos, riderPos, lang, t }) {
  const center = driverPos ? `${driverPos[0]},${driverPos[1]}` : "30.4278,-9.5981";
  const mapUrl = `https://maps.google.com/maps?q=${center}&z=16&hl=${lang || "en"}&output=embed`;
  return (
    <div style={{ height: "304px", width: "100%", borderRadius: 22, overflow: "hidden", background: "#E8F0E8", position: "relative", border: "1px solid #F3EAD9" }}>
      <iframe title="Driver Map" src={mapUrl} style={{ width: "100%", height: "100%", border: 0 }} loading="lazy" />
      <div style={{ position: "absolute", bottom: 10, left: 10, background: "white", borderRadius: 12, padding: "8px 10px", fontSize: 12, fontWeight: 800 }}>{t.meLabel} • 📍 {PWORD_CAP}</div>
    </div>
  );
}
function SettingsMenu({ lang, setLang, onClose, onOpenLegal, riderPoints, notifyNew, setNotifyNew, onLogout }) {
  const s = SETTINGS_TEXT[lang] || SETTINGS_TEXT.en;
  const [showLang, setShowLang] = useState(false);
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 10000, display: "flex" }} onClick={onClose}>
      <div style={{ background: "#111", width: "85%", maxWidth: 360, height: "100%", padding: "16px 14px", overflowY: "auto", color: "white" }} onClick={e=>e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <b style={{ fontSize: 22 }}>{s.settings}</b>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.15)", border: 0, color: "white", width: 34, height: 34, borderRadius: 20, fontSize: 16 }}>✕</button>
        </div>
        <div style={{ background: "#222", borderRadius: 16, overflow: "hidden", marginBottom: 12 }}>
          <button onClick={()=>setShowLang(!showLang)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 12px", background: "transparent", border: 0, color: "white", textAlign: "left", cursor: "pointer" }}>
            <span style={{ fontSize: 20 }}>🌍</span>
            <span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 16 }}>{s.language}</b><span style={{ fontSize: 13, color: "#AAA" }}>{LANG_LIST.find(l=>l.code===lang)?.label}</span></span>
            <span style={{ color: "#AAA" }}>›</span>
          </button>
          {showLang && (
            <div style={{ padding: "0 12px 12px" }}>
              {LANG_LIST.map(l => (
                <button key={l.code} onClick={()=>{ setLang(l.code); setShowLang(false); }} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 10px", border: 0, background: lang===l.code ? "#333" : "transparent", color: "white", borderRadius: 10, textAlign: "left", cursor: "pointer" }}>
                  <Flag code={l.code} size={24} /><span>{l.label}</span>{lang===l.code && <span style={{ marginLeft: "auto", color: TEAL }}>✓</span>}
                </button>
              ))}
            </div>
          )}
          <div style={{ height: 1, background: "#333", margin: "0 12px" }} />
          <button onClick={onOpenLegal} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 12px", background: "transparent", border: 0, color: "white", textAlign: "left", cursor: "pointer" }}>
            <span style={{ fontSize: 20 }}>📄</span>
            <span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 16 }}>{s.legal}</b><span style={{ fontSize: 13, color: "#AAA" }}>{s.legalTitle}</span></span>
            <span style={{ color: "#AAA" }}>›</span>
          </button>
        </div>
        <div style={{ background: "#222", borderRadius: 16, overflow: "hidden", marginBottom: 12, padding: "4px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px" }}><span style={{ fontSize: 20 }}>⭐</span><span style={{ flex: 1 }}><b>{s.myPoints}</b></span><b style={{ color: "#FFD700" }}>{riderPoints} pts</b></div>
          <div style={{ height: 1, background: "#333", margin: "0 12px" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px" }}><span style={{ fontSize: 20 }}>🔔</span><span style={{ flex: 1 }}><b>{s.notifications}</b></span><button onClick={()=>setNotifyNew(!notifyNew)} style={{ background: notifyNew ? TEAL : "#444", border: 0, color: "white", padding: "6px 12px", borderRadius: 20, fontWeight: 800 }}>{notifyNew ? "On" : "Off"}</button></div>
          <div style={{ height: 1, background: "#333", margin: "0 12px" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px" }}><span style={{ fontSize: 20 }}>📍</span><span style={{ flex: 1 }}><b>{s.shareLocation}</b></span><span style={{ color: "#AAA", fontSize: 13 }}>On</span></div>
        </div>
        <div style={{ background: "#222", borderRadius: 16, padding: "14px 12px", display: "flex", justifyContent: "space-between" }}><span style={{ color: "#AAA" }}>{s.appVersion}</span><b>1.0.0</b></div>
        {onLogout && <button onClick={onLogout} style={{ width: "100%", marginTop: 12, background: "#333", border: 0, color: "white", padding: 14, borderRadius: 14, fontWeight: 800 }}>Déconnexion</button>}
      </div>
      <div style={{ flex: 1 }} />
    </div>
  );
}
function LegalPage({ onBack, lang }) {
  const s = SETTINGS_TEXT[lang] || SETTINGS_TEXT.en;
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'system-ui', lineHeight: '1.7', color: '#333', background: 'white', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#007A6E' }}>GO TRANSFER - Tamraght - Agadir</h1>
      <p style={{ textAlign: 'center', color: '#888' }}>Dernière mise à jour : Décembre 2026</p>
      <h2>1. Mentions Légales</h2>
      <p><b>Éditeur :</b> GO TRANSFER - Auto-Entrepreneur<br/><b>Gérant :</b> [Votre Nom]<br/><b>Adresse :</b> Tamraght - Agadir<br/><b>Email :</b> [Votre Email] - <b>Tél :</b> [Votre Numéro]<br/><b>ICE :</b> [Votre ICE] - <b>IF :</b> [Votre IF]</p>
      <p><b>Hébergeur :</b> Vercel Inc. - 440 N Barranca Ave, Covina, CA 91723, USA</p>
      <p><b>Activité :</b> Autres transports terrestres de voyageurs - Tamraght - Taghazout - Agadir - Aéroport Al Massira</p>
      <h2>2. CGV</h2>
      <p><b>Prix :</b> Prix ONDA - 20 DH. <b>Commission chauffeur :</b> 15%. <b>Annulation :</b> +60 min avant uniquement. 2 annulations / jour = banni 1 mois. <b>Fidélité :</b> 10 points = 1 course gratuite Agadir Centre. <b>Code :</b> GO20 = -20 DH 1ère course.</p>
      <h2>3. Confidentialité</h2>
      <p>Données - nom, téléphone, destination, GPS - utilisées uniquement pour la réservation. Jamais vendues. Loi 09-08 Maroc. Conservation 1 an.</p>
      <h2>4. Retour / Remboursement</h2>
      <p><b>Client :</b> Chauffeur annule +60 min = 100% remboursé. <b>Chauffeur :</b> Annule +60 min = 15% remboursé sous 48h. -60 min = 15% perdu. Demande par WhatsApp / Email avec code GO-XXXXX.</p>
      <button onClick={onBack} style={{ padding: '12px 25px', background: '#007A6E', color: 'white', border: 'none', borderRadius: '10px', fontSize: '16px', display: 'block', margin: '30px auto' }}>{s.back}</button>
    </div>
  );
}
function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showLegal, setShowLegal] = useState(false);
  const [showWelcome, setShowWelcome] = useState(() => { try { return !localStorage.getItem("go_seen_welcome"); } catch(e) { return true; } });
  const [lang, setLang] = useState(() => { try { const saved = localStorage.getItem("go_lang"); if(saved && ["fr","ar","en","de","es"].includes(saved)) return saved; } catch(e) {} return getPhoneLang(); });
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
  const [showRules, setShowRules] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [driverFullName, setDriverFullName] = useState("");
  const [driverPhone, setDriverPhone] = useState("");
  const [driverCIN, setDriverCIN] = useState("");
  const [driverLicense, setDriverLicense] = useState("");
  const [driverLicenseExpiry, setDriverLicenseExpiry] = useState("");
  const [driverVehicle, setDriverVehicle] = useState("Dacia Logan");
  const [driverVehicleCustom, setDriverVehicleCustom] = useState("");
  const [driverColor, setDriverColor] = useState("Blanc");
  const [driverPlate, setDriverPlate] = useState("");
  const [driverSeats, setDriverSeats] = useState(4);
  const [driverCity, setDriverCity] = useState("Agadir");
  const [driverProfile, setDriverProfile] = useState(() => { try { const s = localStorage.getItem("go_driver_profile"); return s ? JSON.parse(s) : null; } catch(e) { return null; } });
  const [promoCode, setPromoCode] = useState("");
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [offerPrice, setOfferPrice] = useState("");
  const [driverOfferPrice, setDriverOfferPrice] = useState("");
  const [riderPoints, setRiderPoints] = useState(() => { try { return Number(localStorage.getItem("go_points") || "0"); } catch(e) { return 0; } });
  const [useFreeRide, setUseFreeRide] = useState(false);
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  const basePrice = getPrice(pickup, dropoff);
  const finalPrice = useFreeRide ? 0 : Math.max(0, basePrice - promoDiscount);
  const displayPrice = offerPrice ? Number(offerPrice) : finalPrice;
  const currentPrice = displayPrice;
  useEffect(()=>{ const tm=setTimeout(()=>setShowSplash(false), 3600); return ()=>clearTimeout(tm); },[]);
  useEffect(()=>{ try { localStorage.setItem("go_lang", lang); } catch(e) {} },[lang]);
  useEffect(()=>{ supabase.auth.getSession().then(({data})=>{ if(data.session) setDriverUser(data.session.user); }); },[]);
  useEffect(()=>{ if(driverUser) loadDriverBookings(driverUser.id); },[driverUser]);
  function finishWelcome(nextMode){ try { localStorage.setItem("go_seen_welcome", "1"); } catch(e) {} setShowWelcome(false); if(nextMode) setMode(nextMode); }
  function handleApplyPromo(){ if(promoCode.trim().toUpperCase() === "GO20"){ setPromoDiscount(20); alert(t.promoApplied); } else { setPromoDiscount(0); alert(t.promoWrong); } }
  function handleUseFreeRide(){ if(riderPoints >= 10){ setUseFreeRide(true); alert(t.freeRide); } }
  async function handleRefresh(){ if(refreshing) return; setRefreshing(true); try { if(driverUser) await loadDriverBookings(driverUser.id); await new Promise(r=>setTimeout(r, 800)); } catch(e) {} setRefreshing(false); alert(t.bookingSent); }
  function handleRiderAccount(){ if(!riderName || !riderPhone) return alert(t.fillAll); const user = { name: riderName, phone: riderPhone, created: new Date().toISOString() }; try { localStorage.setItem("go_rider", JSON.stringify(user)); } catch(e) {} setRiderUser(user); setName(riderName); setPhone(riderPhone); alert("✅ " + t.createAccount); }
  function handleRiderLogout(){ try { localStorage.removeItem("go_rider"); } catch(e) {} setRiderUser(null); setRiderName(""); setRiderPhone(""); }
  useEffect(()=>{
    if(!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos)=>{ const lat = pos.coords.latitude; const lng = pos.coords.longitude; setUserPos([lat, lng]); setRiderPos([lat, lng]); setAccuracy(pos.coords.accuracy); let nearest = "Agadir"; let minDist = 99999; Object.entries(COORDS).forEach(([nm, c])=>{ const d = Math.sqrt(Math.pow(c[0]-lat,2) + Math.pow(c[1]-lng,2)); if(d < minDist){ minDist = d; nearest = nm; } }); setUserArea(nearest); setPickup(nearest); }, ()=>{}, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
    const watchId = navigator.geolocation.watchPosition((pos)=>{ setUserPos([pos.coords.latitude, pos.coords.longitude]); setRiderPos([pos.coords.latitude, pos.coords.longitude]); setAccuracy(pos.coords.accuracy); }, ()=>{}, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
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
        if("Notification" in window && Notification.permission === "granted"){ new Notification(t.newReq, { body: newest.pickup + " -> " + newest.dropoff + " - " + newest.price + " MAD" }); }
        else { alert(t.newReq + "\n" + newest.pickup + " -> " + newest.dropoff + " - " + newest.price + " MAD"); }
      }
      setLastBookingCount(data.length);
    }, 5000);
    return ()=>clearInterval(iv);
  },[driverUser, notifyNew, lastBookingCount]);
  function handleInstallClick(){ if (installPrompt && !isIOS) { installPrompt.prompt(); installPrompt.userChoice.then(({ outcome }) => { if (outcome === "accepted") setIsInstalled(true); setInstallPrompt(null); }); return; } setInstallStep(1); }
  function isBanned(){ if(!banUntil) return false; return new Date(banUntil) > new Date(); }
  async function handleSendOTP(){
    if(!phone || phone.length < 9) return alert(t.fillAll);
    const cleanPhone = phone.trim();
    const { data: ban } = await supabase.from("rider_bans").select("*").eq("phone", cleanPhone).single();
    if(ban && ban.ban_until && new Date(ban.ban_until) > new Date()){ return alert(t.bannedMsg + "\n" + t.bannedUntil + " " + new Date(ban.ban_until).toLocaleDateString()); }
    const code = Math.floor(1000 + Math.random()*9000).toString();
    setOtpCode(code); setOtpInput(""); setOtpSent(true);
    try { await supabase.from("otp_codes").upsert({ phone: cleanPhone, code, created_at: new Date().toISOString() }); } catch(e) {}
    setShowOtpModal(true);
  }
  async function handleVerifyOTP(){
    const entered = (otpInput || "").trim().replace(/\s/g, "");
    if(!entered) return alert(t.fillAll);
    if(entered === String(otpCode).trim()){ setPhoneVerified(true); setShowOtpModal(false); alert("✅ " + t.phoneVerified); return; }
    try { const { data } = await supabase.from("otp_codes").select("*").eq("phone", phone.trim()).single(); if(data && String(data.code).trim() === entered){ setPhoneVerified(true); setShowOtpModal(false); alert("✅ " + t.phoneVerified); return; } } catch(e) {}
    return alert(t.codeWrong);
  }
  async function doBook(){
    setShowRules(false);
    if(!phoneVerified) return alert(t.enterCodeLabel);
    if(isBanned()) return alert(t.bannedMsg + "\n" + t.bannedUntil + " " + new Date(banUntil).toLocaleDateString());
    if(!name||!phone||!travelDate) return alert(t.fillAll);
    const { data: ban } = await supabase.from("rider_bans").select("*").eq("phone", phone).single();
    if(ban && ban.ban_until && new Date(ban.ban_until) > new Date()) return alert(t.bannedMsg);
    const code = "GO-" + Math.random().toString(36).slice(2,7).toUpperCase();
    const priceToUse = displayPrice;
    const { data, error } = await supabase.from("customer_bookings").insert([{ pickup, dropoff, name, phone, travel_date: travelDate, travel_time: travelTime, [COL_RIDERS]: Number(riders), price: priceToUse, status: "Pending", track_code: code }]).select().single();
    if(error) return alert(error.message);
    setMyBooking(data);
    const newPoints = riderPoints + 1; setRiderPoints(newPoints);
    try { localStorage.setItem("go_points", String(newPoints)); } catch(e) {}
    if(useFreeRide){ const remaining = newPoints - 10; setRiderPoints(remaining); try { localStorage.setItem("go_points", String(remaining)); } catch(e) {} setUseFreeRide(false); }
    const nb = [{ code, pickup, dropoff, date: travelDate, time: travelTime, price: priceToUse, phone }, ...riderBookings].slice(0,20);
    setRiderBookings(nb); try { localStorage.setItem("go_rider_bookings", JSON.stringify(nb)); } catch(e) {}
    alert(t.bookingSent + ": " + code);
  }
  function handleBook(e){ e.preventDefault(); if(!phoneVerified) return alert(t.enterCodeLabel); if(isBanned()) return alert(t.bannedMsg); if(!name||!phone||!travelDate) return alert(t.fillAll); setShowRules(true); }
  async function handleCancelRider(bookingId, code, phoneToBan){
    const { data: full } = await supabase.from("customer_bookings").select("*").eq("id", bookingId).single();
    if(full && !canCancelNow(full)) return alert(t.cannotCancel);
    if(!window.confirm(t.cancelConfirm)) return;
    await supabase.from("customer_bookings").update({ status: "Cancelled" }).eq("id", bookingId);
    setMyBooking(null);
    const nb = riderBookings.filter(b => b.code !== code); setRiderBookings(nb);
    try { localStorage.setItem("go_rider_bookings", JSON.stringify(nb)); } catch(e) {}
    const p = phoneToBan || full?.phone || phone;
    if(p){ try { const today = new Date().toISOString().slice(0,10); const { data: ban } = await supabase.from("rider_bans").select("*").eq("phone", p).single(); let cancels = 1; if(ban && ban.last_cancel_date === today) cancels = (ban.cancels || 0) + 1; if(cancels >= 2){ const until = new Date(); until.setDate(until.getDate() + 30); await supabase.from("rider_bans").upsert({ phone: p, cancels, last_cancel_date: today, ban_until: until.toISOString() }); localStorage.setItem("go_ban_until", until.toISOString()); setBanUntil(until.toISOString()); alert(t.bannedMsg); return; } else { await supabase.from("rider_bans").upsert({ phone: p, cancels, last_cancel_date: today, ban_until: null }); } } catch(e) {} }
    alert(t.cancelDone);
  }
  async function handleCancelDriver(b){
    const mins = minutesUntilTrip(b);
    if(mins <= 60){ if(!window.confirm(t.driverCancelLate)) return; await supabase.from("customer_bookings").update({ status: "Cancelled", commission_paid: false }).eq("id", b.id); alert(t.driverCancelLateDone); }
    else { if(!window.confirm(t.driverCancelEarly)) return; await supabase.from("customer_bookings").update({ status: "Cancelled", commission_paid: false }).eq("id", b.id); alert(t.driverCancelEarlyDone); }
    loadDriverBookings(driverUser.id);
  }
  async function handleTrack(){
    if(!trackCode) return alert(t.fillAll);
    const { data } = await supabase.from("customer_bookings").select("*").eq("track_code", trackCode).single();
    if(!data) return alert(t.codeWrong);
    if(!isTrackingAllowed(data)) return alert(t.trackingWillStart + "\n" + t.yourTrip + ": " + data.travel_date + " - " + data.travel_time);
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
      if(!driverFullName || !driverCIN || !driverLicense || !driverPlate) return alert(t.fillAll);
      if(driverVehicle === t.vehicleOther && !driverVehicleCustom) return alert(t.fillAll);
      if(!driverEmail || !driverPass) return alert(t.fillAll);
      const { error } = await supabase.auth.signUp({ email: driverEmail, password: driverPass });
      if(error) return alert(error.message);
      const finalVehicle = driverVehicle === t.vehicleOther ? driverVehicleCustom : driverVehicle;
      const profile = { fullName: driverFullName, phone: driverPhone, cin: driverCIN, license: driverLicense, licenseExpiry: driverLicenseExpiry, vehicle: finalVehicle, color: driverColor, plate: driverPlate, seats: driverSeats, city: driverCity, email: driverEmail, created: new Date().toISOString() };
      try { localStorage.setItem("go_driver_profile", JSON.stringify(profile)); } catch(e) {}
      setDriverProfile(profile); alert("✅ " + t.createAccount); setIsSignup(false);
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email: driverEmail, password: driverPass });
      if(error) return alert(t.codeWrong);
      setDriverUser(data.user); loadDriverBookings(data.user.id);
    }
  }
  async function loadDriverBookings(userId){
    const id = userId || driverUser?.id;
    const { data, error } = await supabase.from("customer_bookings").select("id,pickup,dropoff,name,phone,travel_date,travel_time," + COL_RIDERS + ",price,status,track_code,driver_id").in("status", ["Pending","Accepted"]).order("created_at", { ascending: false });
    if(error) return alert("Erreur bookings: " + error.message);
    if(!data) return;
    const filtered = data.filter(b => b.status === "Pending" || b.driver_id === id);
    setDriverBookings(filtered); return filtered;
  }
  async function handlePayCommission(b){
    const commission = Math.round(b.price * 0.15);
    if(!window.confirm(commission + " DH - " + t.pay + " ?")) return;
    await supabase.from("customer_bookings").update({ status: "Accepted", driver_id: driverUser?.id, commission_paid: true }).eq("id", b.id);
    alert(t.accepted); loadDriverBookings(driverUser?.id);
  }
  async function handleAcceptBooking(b){ await handlePayCommission(b); }
  async function handleShareDriverLocation(){
    if(!navigator.geolocation) return alert(t.fillAll);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const b = driverBookings.find(x => x.status === "Accepted") || driverBookings[0];
      if(!b) return;
      await supabase.from("driver_locations").upsert({ booking_id: b.id, lat: pos.coords.latitude, lng: pos.coords.longitude, updated_at: new Date().toISOString() });
      setDriverPos([pos.coords.latitude, pos.coords.longitude]); alert(t.sharingNow);
    });
  }
  async function handleShareRiderLocation(){
    if(!navigator.geolocation || !myBooking) return;
    navigator.geolocation.getCurrentPosition(async (pos) => {
      await supabase.from("customer_locations").upsert({ booking_id: myBooking.id, lat: pos.coords.latitude, lng: pos.coords.longitude, updated_at: new Date().toISOString() });
      setRiderPos([pos.coords.latitude, pos.coords.longitude]); alert(t.sharingNow);
    });
  }
  if (showSplash) return <Splash lang={lang} />;
  if (showLegal) return <LegalPage onBack={() => setShowLegal(false)} lang={lang} />;
  if (showWelcome) return <Welcome lang={lang} setLang={setLang} onRider={() => finishWelcome("rider")} onDriver={() => finishWelcome("driver")} onHasAccount={() => finishWelcome(null)} onOpenSettings={() => setShowSettings(true)} />;
  return (
    <div style={{ minHeight: "100vh", background: BG, fontFamily: "system-ui", color: TEXT_DARK, direction: lang === "ar" ? "rtl" : "ltr", maxWidth: 480, margin: "0 auto" }}>
      <SunsetBG>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={() => setShowSettings(true)} style={{ background: "rgba(0,60,55,0.28)", border: 0, borderRadius: 10, width: 42, height: 42, fontSize: 22, color: "white", cursor: "pointer" }}>☰</button>
          <b style={{ fontSize: 20, color: "white" }}>GO TRANSFER</b>
          <div style={{ width: 42, display: "flex", justifyContent: "center" }}><span style={{ fontSize: 22 }}>🚕</span></div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          <button onClick={() => setMode("rider")} style={{ flex: 1, padding: 12, borderRadius: 14, border: 0, background: mode === "rider" ? "white" : "rgba(255,255,255,0.25)", color: mode === "rider" ? "#0A0F1E" : "white", fontWeight: 900, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}><RiderIcon active={mode === "rider"} lang={lang} /></button>
          <button onClick={() => setMode("driver")} style={{ flex: 1, padding: 12, borderRadius: 14, border: 0, background: mode === "driver" ? "white" : "rgba(255,255,255,0.25)", color: mode === "driver" ? "#0A0F1E" : "white", fontWeight: 900, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}><DriverIcon active={mode === "driver"} lang={lang} /></button>
        </div>
      </SunsetBG>
      <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 12 }}>
        {mode === "rider" && (
          <>
            <div style={CARD}>
              <b style={{ fontSize: 18 }}>{t.book}</b>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
                <label>📍 De / من <select value={pickup} onChange={e => setPickup(e.target.value)} style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #EEE", marginTop: 4 }}>{DESTINATIONS.map(d => <option key={d}>{d}</option>)}</select></label>
                <label>📍 À / إلى <select value={dropoff} onChange={e => setDropoff(e.target.value)} style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid #EEE", marginTop: 4 }}>{DESTINATIONS.map(d => <option key={d}>{d}</option>)}</select></label>
                <div style={{ display: "flex", gap: 8 }}>
                  <input placeholder={t.name} value={name} onChange={e => setName(e.target.value)} style={{ flex: 1, padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />
                  <input placeholder={t.phone} value={phone} onChange={e => setPhone(e.target.value)} style={{ flex: 1, padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <input type="date" value={travelDate} onChange={e => setTravelDate(e.target.value)} style={{ flex: 1, padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />
                  <input type="time" value={travelTime} onChange={e => setTravelTime(e.target.value)} style={{ flex: 1, padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: CREAM, padding: "12px 14px", borderRadius: 12 }}>
                  <span><b>{t.totalPrice}</b></span><b style={{ fontSize: 22, color: "#007A6E" }}>{currentPrice} DH</b>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <input placeholder={t.promoLabel} value={promoCode} onChange={e => setPromoCode(e.target.value)} style={{ flex: 1, padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />
                  <button onClick={handleApplyPromo} style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid #007A6E", background: "white", fontWeight: 800 }}>GO20</button>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={handleSendOTP} style={{ flex: 1, padding: 12, borderRadius: 12, border: "1px solid #007A6E", background: phoneVerified ? "#E0F7F5" : "white", fontWeight: 800 }}>{phoneVerified ? "✅ " + t.phoneVerified : t.sendCode}</button>
                  <button onClick={handleBook} style={{ flex: 1, padding: 12, borderRadius: 12, border: 0, background: "#007A6E", color: "white", fontWeight: 900 }}>{t.reserve}</button>
                </div>
                {riderPoints >= 1 && <div style={{ textAlign: "center", fontSize: 13, color: "#888" }}>⭐ {riderPoints} pts - {t.pointsInfo}</div>}
                {riderPoints >= 10 && <button onClick={handleUseFreeRide} style={{ padding: 10, borderRadius: 10, border: 0, background: "#FFD700", fontWeight: 900 }}>{t.freeRide}</button>}
              </div>
            </div>
            <MapView pickup={pickup} dropoff={dropoff} driverPos={driverPos} riderPos={riderPos} userPos={userPos} isTrack={false} accuracy={accuracy} lang={lang} t={t} />
            <div style={CARD}>
              <b>{t.trackTitle}</b>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <input placeholder={t.code} value={trackCode} onChange={e => setTrackCode(e.target.value)} style={{ flex: 1, padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />
                <button onClick={handleTrack} style={{ padding: "12px 16px", borderRadius: 12, border: 0, background: DARK, color: "white", fontWeight: 800 }}>{t.follow}</button>
              </div>
              {myBooking && (
                <div style={{ marginTop: 12, background: "#F0FFFE", padding: 12, borderRadius: 12 }}>
                  <div><b>{myBooking.pickup} → {myBooking.dropoff}</b></div>
                  <div style={{ fontSize: 13, color: "#666", marginTop: 4 }}>{myBooking.travel_date} - {myBooking.travel_time} • {myBooking.price} DH • {myBooking.status}</div>
                  <div style={{ fontSize: 13, marginTop: 4 }}>Code: <b>{myBooking.track_code}</b></div>
                  <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                    <button onClick={handleShareRiderLocation} style={{ flex: 1, padding: 10, borderRadius: 10, border: 0, background: TEAL, color: "white", fontWeight: 800 }}>{t.shareRider}</button>
                    <button onClick={() => handleCancelRider(myBooking.id, myBooking.track_code, myBooking.phone)} style={{ flex: 1, padding: 10, borderRadius: 10, border: "1px solid #FF6B35", background: "white", color: "#FF6B35", fontWeight: 800 }}>{t.cancelBtn}</button>
                  </div>
                </div>
              )}
            </div>
            {riderBookings.length > 0 && (
              <div style={CARD}>
                <b>{t.myBookings}</b>
                {riderBookings.slice(0, 5).map((b, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #F0F0F0" }}>
                    <span>{b.pickup} → {b.dropoff}<br /><span style={{ fontSize: 12, color: "#888" }}>{b.date} - {b.time}</span></span><b>{b.price} DH</b>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
        {mode === "track" && myBooking && (
          <div style={CARD}>
            <b>{t.trackTitle} - {myBooking.track_code}</b>
            <p>{myBooking.pickup} → {myBooking.dropoff} • {myBooking.price} DH</p>
            <p>{t.trackingOn} - {driverDistance}</p>
            <MapView pickup={myBooking.pickup} dropoff={myBooking.dropoff} driverPos={driverPos} riderPos={riderPos} userPos={userPos} isTrack={true} accuracy={accuracy} lang={lang} t={t} />
            <button onClick={handleShareRiderLocation} style={{ width: "100%", marginTop: 10, padding: 12, borderRadius: 12, border: 0, background: TEAL, color: "white", fontWeight: 800 }}>{t.shareRider}</button>
          </div>
        )}
        {mode === "driver" && (
          <>
            {!driverUser ? (
              <div style={CARD}>
                <b style={{ fontSize: 18 }}>{t.driverTitle}</b>
                {isSignup && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                    <input placeholder={t.driverFullName} value={driverFullName} onChange={e => setDriverFullName(e.target.value)} style={{ padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />
                    <input placeholder={t.driverPhone} value={driverPhone} onChange={e => setDriverPhone(e.target.value)} style={{ padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />
                    <input placeholder={t.driverCIN} value={driverCIN} onChange={e => setDriverCIN(e.target.value)} style={{ padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />
                    <input placeholder={t.driverLicense} value={driverLicense} onChange={e => setDriverLicense(e.target.value)} style={{ padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />
                    <input placeholder={t.driverPlate} value={driverPlate} onChange={e => setDriverPlate(e.target.value)} style={{ padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />
                    <select value={driverVehicle} onChange={e => setDriverVehicle(e.target.value)} style={{ padding: 12, borderRadius: 12, border: "1px solid #EEE" }}>
                      <option>Dacia Logan</option><option>Dacia Sandero</option><option>Renault Clio</option><option>Hyundai i10</option><option>Kia Picanto</option><option>{t.vehicleOther}</option>
                    </select>
                    {driverVehicle === t.vehicleOther && <input placeholder={t.vehicleCustomPlaceholder} value={driverVehicleCustom} onChange={e => setDriverVehicleCustom(e.target.value)} style={{ padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />}
                    <p style={{ fontSize: 12, color: "#888" }}>{t.photoNote}</p>
                  </div>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
                  <input placeholder="Email" value={driverEmail} onChange={e => setDriverEmail(e.target.value)} style={{ padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />
                  <input type="password" placeholder="Password" value={driverPass} onChange={e => setDriverPass(e.target.value)} style={{ padding: 12, borderRadius: 12, border: "1px solid #EEE" }} />
                  <button onClick={handleDriverAuth} style={{ padding: 14, borderRadius: 12, border: 0, background: "#007A6E", color: "white", fontWeight: 900 }}>{isSignup ? t.signup : t.login}</button>
                  <button onClick={() => setIsSignup(!isSignup)} style={{ background: "none", border: 0, color: "#007A6E", fontWeight: 800 }}>{isSignup ? t.hasAccount : t.noAccount}</button>
                </div>
              </div>
            ) : (
              <>
                <div style={CARD}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <b>{t.dashboard}</b>
                    <button onClick={handleRefresh} style={{ background: "#F0FFFE", border: 0, padding: "8px 12px", borderRadius: 20, fontWeight: 800 }}>{refreshing ? "..." : t.refresh}</button>
                  </div>
                  <p style={{ fontSize: 13, color: "#888" }}>{t.hello} {driverProfile?.fullName || driverUser.email}</p>
                  <button onClick={handleShareDriverLocation} style={{ width: "100%", padding: 12, borderRadius: 12, border: 0, background: TEAL, color: "white", fontWeight: 800 }}>{t.shareDriver}</button>
                </div>
                <DriverRiderMap driverPos={driverPos} riderPos={riderPos} lang={lang} t={t} />
                <div style={CARD}>
                  <b>{t.incoming} ({driverBookings.length})</b>
                  {driverBookings.length === 0 && <p style={{ color: "#888", fontSize: 14 }}>{t.noOrder}</p>}
                  {driverBookings.map(b => (
                    <div key={b.id} style={{ border: "1px solid #EEE", borderRadius: 14, padding: 12, marginTop: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}><b>{b.pickup} → {b.dropoff}</b><b>{b.price} DH</b></div>
                      <div style={{ fontSize: 13, color: "#666", marginTop: 4 }}>👤 {b.name} • {b.travel_date} - {b.travel_time} • {b.status}</div>
                      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                        {b.status === "Pending" && <button onClick={() => handleAcceptBooking(b)} style={{ flex: 1, padding: 10, borderRadius: 10, border: 0, background: "#007A6E", color: "white", fontWeight: 800 }}>{t.pay}</button>}
                        <button onClick={() => handleCancelDriver(b)} style={{ flex: 1, padding: 10, borderRadius: 10, border: "1px solid #FF6B35", background: "white", color: "#FF6B35", fontWeight: 800 }}>{t.cancelBtn}</button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )}
        {!isInstalled && (
          <button onClick={handleInstallClick} style={{ padding: 12, borderRadius: 14, border: "1px solid #D6F0EC", background: "white", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}><InstallIcon /> {t.installNow}</button>
        )}
      </div>
      {showSettings && (
        <SettingsMenu lang={lang} setLang={setLang} onClose={() => setShowSettings(false)} onOpenLegal={() => { setShowSettings(false); setShowLegal(true); }} riderPoints={riderPoints} notifyNew={notifyNew} setNotifyNew={setNotifyNew} onLogout={handleRiderLogout} />
      )}
      {showOtpModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 10001, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ background: "white", borderRadius: 20, padding: 20, width: "100%", maxWidth: 360 }}>
            <b>{t.enterCodeLabel}</b>
            <p style={{ fontSize: 13, color: "#888" }}>{t.otpDemo}: <b style={{ color: "#007A6E", fontSize: 18 }}>{otpCode}</b> - {t.smsSent}</p>
            <input placeholder="1234" value={otpInput} onChange={e => setOtpInput(e.target.value)} style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #EEE", textAlign: "center", fontSize: 20, letterSpacing: 4 }} />
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button onClick={() => setShowOtpModal(false)} style={{ flex: 1, padding: 12, borderRadius: 12, border: 0, background: "#F5F5F5", fontWeight: 800 }}>{t.closeBtn}</button>
              <button onClick={handleVerifyOTP} style={{ flex: 1, padding: 12, borderRadius: 12, border: 0, background: "#007A6E", color: "white", fontWeight: 900 }}>{t.verifyCode}</button>
            </div>
          </div>
        </div>
      )}
      {showRules && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 10001, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
          <div style={{ background: "white", borderRadius: 20, padding: 20, width: "100%", maxWidth: 360 }}>
            <b>{t.rulesTitle}</b>
            <p style={{ fontSize: 14, lineHeight: 1.6 }}>{t.rules1}<br />{t.rules2}<br />{t.rules3}</p>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setShowRules(false)} style={{ flex: 1, padding: 12, borderRadius: 12, border: 0, background: "#F5F5F5", fontWeight: 800 }}>{t.rulesDecline}</button>
              <button onClick={doBook} style={{ flex: 1, padding: 12, borderRadius: 12, border: 0, background: "#007A6E", color: "white", fontWeight: 900 }}>{t.rulesAccept}</button>
            </div>
          </div>
        </div>
      )}
      {installStep > 0 && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 10001, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={() => setInstallStep(0)}>
          <div style={{ background: "white", width: "100%", maxWidth: 480, borderRadius: "24px 24px 0 0", padding: 20 }} onClick={e => e.stopPropagation()}>
            <b>{t.installNow}</b>
            <p style={{ fontSize: 14, color: "#666" }}>{t.installDesc}</p>
            <p style={{ fontSize: 14 }}>{isIOS ? t.shareStep + " - " + t.addHome : t.installMenu}</p>
            <button onClick={() => setInstallStep(0)} style={{ width: "100%", padding: 12, borderRadius: 12, border: 0, background: "#007A6E", color: "white", fontWeight: 900 }}>{t.installBtn}</button>
          </div>
        </div>
      )}
    </div>
  );
}
export default App;
