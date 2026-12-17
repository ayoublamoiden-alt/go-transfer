import { useState, useEffect, useRef } from "react";
import { supabase } from "./supabase";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const BG = "#D8D2C4";
const DARK = "#1F4A4A";
const TEAL = "#3A9AA8";
const GOLD = "#A8D5DE";
const MINT = "#A8D5DE";
const SKY = "#7AA0A8";
const RED = "#C84B31";
const GRADIENT_G = "linear-gradient(180deg,#1F4A4A 0%,#3A9AA8 40%,#A8D5DE 75%,#D8D2C4 100%)";
const GRADIENT_SOFT = "linear-gradient(135deg,#1F4A4A,#3A9AA8,#7AA0A8)";
const SUPPORT_EMAIL = "ayoublamoidensupport@gmail.com";
const SUPPORT_WHATSAPP = "https://wa.me/212695205007?text=Bonjour%20GO%20TRANSFER";
const CARD = { background: "#FFFFFF", borderRadius: 28, padding: 20, boxShadow: "0 8px 30px rgba(31,74,74,0.15)", border: "2px solid #A8D5DE" };
const INPUT_NEW = { width: "100%", padding: 18, borderRadius: 16, border: "1.5px solid #7AA0A8", fontSize: 19, background: "#D8D2C4", color: "#1F4A4A", boxSizing: "border-box", fontWeight: 600, outline: "none" };
const LABEL_NEW = { fontSize: 18, fontWeight: 800, color: "#1F4A4A", display: "block", marginBottom: 8 };
const BLACK_BTN = { width: "100%", background: GRADIENT_SOFT, color: "white", border: "none", padding: 18, borderRadius: 999, fontWeight: 900, fontSize: 19, cursor: "pointer" };
const BOTTOM_NAV = { position: "fixed", bottom: 14, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(90deg,#1F4A4A,#3A9AA8,#7AA0A8)", borderRadius: 999, display: "flex", gap: 4, padding: 6, boxShadow: "0 10px 30px rgba(31,74,74,0.35)", zIndex: 999, width: "calc(100% - 28px)", maxWidth: 420 };
const COUNTRIES = [{ flag: "🇲🇦", code: "+212", name: "Maroc" }, { flag: "🇫🇷", code: "+33", name: "France" }, { flag: "🇪🇸", code: "+34", name: "Espagne" }, { flag: "🇺🇸", code: "+1", name: "USA" }, { flag: "🇬🇧", code: "+44", name: "Angleterre" }, { flag: "🇩🇪", code: "+49", name: "Allemagne" }];
const DESTINATIONS = ["Aéroport Agadir", "Agadir Centre", "Aourir", "Tamraght", "Taghazout", "Imsouane", "Marrakech", "Crocoparc"];
const COORDS = { "Aéroport Agadir": [30.325, -9.4131], "Agadir Centre": [30.42, -9.60], "Aourir": [30.499, -9.649], "Tamraght": [30.518, -9.684], "Taghazout": [30.543, -9.708], "Imsouane": [30.84, -9.82], "Marrakech": [31.6258, -8.0082], "Crocoparc": [30.36, -9.52] };

function Hamburger() { return (<div style={{ width: 54, height: 54, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}><div style={{ width: 26, height: 3, background: DARK, borderRadius: 99 }} /><div style={{ width: 26, height: 3, background: DARK, borderRadius: 99 }} /><div style={{ width: 26, height: 3, background: TEAL, borderRadius: 99 }} /></div>); }
function GmailIcon({ size = 28 }) { return (<svg width={size} height={size} viewBox="0 0 24 24"><path fill="#EA4335" d="M12 11.5L2 6.5V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6.5L12 11.5z" /><path fill="#FBBC05" d="M12 11.5L22 6.5A2 2 0 0 0 20 4H4a2 2 0 0 0-2 2.5L12 11.5z" /></svg>); }
function WhatsAppIcon({ size = 28 }) { return (<svg width={size} height={size} viewBox="0 0 32 32" fill="white"><path d="M16 3C9.37 3 4 8.37 4 15c0 2.1.55 4.15 1.6 5.95L4 28l7.2-1.55A11 11 0 0 0 16 27c6.63 0 12-5.37 12-12S22.63 3 16 3zm5.1 13.3c-.28-.14-1.65-.81-1.9-.9-.26-.1-.44-.14-.63.14-.18.28-.72.9-.88 1.08-.16.18-.32.2-.6.07-.28-.14-1.18-.44-2.25-1.4-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.12.28-.32.42-.48.14-.16.18-.28.28-.46.1-.18.05-.34-.02-.48-.07-.14-.63-1.52-.86-2.08-.23-.55-.46-.48-.63-.49h-.54c-.18 0-.48.07-.73.34-.25.28-.96.94-.96 2.29 0 1.35.98 2.65 1.12 2.83.14.18 1.92 2.93 4.65 4.1 1.64.71 2.28.77 3.1.65.47-.07 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.5-.3z" /></svg>); }

function ZelligeStar({ size = 100 }) { return (<svg width={size} height={size} viewBox="0 0 100 100"><g fill="none" stroke={DARK} strokeWidth="2"><rect x="22" y="22" width="56" height="56" /><rect x="22" y="22" width="56" height="56" transform="rotate(45 50 50)" /></g><circle cx="50" cy="50" r="16" fill={TEAL} stroke="#fff" strokeWidth="1" /><circle cx="50" cy="50" r="8" fill="#D8D2C4" /><g fill={TEAL}><circle cx="50" cy="12" r="4" /><circle cx="50" cy="88" r="4" /><circle cx="12" cy="50" r="4" /><circle cx="88" cy="50" r="4" /></g></svg>); }

function ZelligeCorner({ position = "topRight" }) {
  const pos = position === "topRight" ? { top: 0, right: 0 } : position === "bottomLeft" ? { bottom: 0, left: 0, transform: "rotate(180deg)" } : position === "topLeft" ? { top: 0, left: 0, transform: "scaleX(-1)" } : { bottom: 0, right: 0, transform: "scaleY(-1)" };
  return (<div style={{ position: "absolute", ...pos, opacity: 1, pointerEvents: "none", zIndex: 0 }}><svg width="180" height="180" viewBox="0 0 180 180"><g><polygon points="180,0 140,0 180,40" fill="#7AA0A8" /><polygon points="140,0 110,0 130,30 160,20" fill="#A8D5DE" /><polygon points="110,0 80,0 110,30" fill="#7AA0A8" /><polygon points="180,40 180,80 150,60" fill="#A8D5DE" /><polygon points="180,80 180,120 140,90" fill="#7AA0A8" /><polygon points="140,90 110,70 140,50 170,70" fill="#D8D2C4" stroke="#7AA0A8" strokeWidth="1.5" /><polygon points="110,70 140,90 110,120 80,100" fill="#A8D5DE" /><polygon points="80,100 50,80 80,60 110,70" fill="#7AA0A8" /><polygon points="110,120 80,100 110,80 140,90" fill="#3A9AA8" opacity="0.35" /></g></svg></div>);
}

function ArtisticG({ size = 86 }) {
  return (<svg width={size} height={size} viewBox="0 0 100 100"><defs><linearGradient id="gGradArt" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#1F4A4A" /><stop offset="55%" stopColor="#3A9AA8" /><stop offset="100%" stopColor="#7AA0A8" /></linearGradient></defs><circle cx="78" cy="22" r="10" fill="#F2C94C" opacity="0.9" /><path d="M78 32 C 70 18, 52 10, 36 16 C 18 22, 10 40, 14 58 C 18 76, 34 88, 52 86 C 66 84, 76 74, 78 62 L 54 62 L 54 48 L 88 48 C 88 68, 76 86, 56 90 C 32 94, 10 78, 8 54 C 6 30, 24 10, 48 8 C 64 6, 80 14, 88 26 Z" fill="url(#gGradArt)" /><path d="M20 78 Q 35 70 50 78 T 80 78" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" /><circle cx="52" cy="55" r="6" fill="white" /></svg>);
}

function SvgCamel({ w = 58, h = 44 }) {
  return (<svg width={w} height={h} viewBox="0 0 60 44"><g fill="#8A6A3A" stroke="#5A431F" strokeWidth="1"><path d="M8 28 Q 10 18 18 18 Q 22 12 30 14 Q 38 12 42 18 Q 50 18 50 26 L 52 32 L 48 32 L 48 26 Q 42 30 36 28 Q 30 32 24 28 Q 18 32 14 28 Z" /><path d="M14 12 Q 12 4 18 4 Q 22 4 21 10 L 24 12 L 20 16 L 14 16 Z" /><circle cx="18" cy="8" r="1.2" fill="#1F4A4A" /></g><g stroke="#5A431F" strokeWidth="2" strokeLinecap="round"><line x1="16" y1="32" x2="15" y2="42" /><line x1="28" y1="32" x2="28" y2="42" /><line x1="40" y1="32" x2="41" y2="42" /><line x1="48" y1="32" x2="49" y2="42" /></g><rect x="22" y="16" width="14" height="7" rx="2" fill="#3A9AA8" stroke="white" strokeWidth="1" /></svg>);
}

function GLogo({ size = 120, showCamel = false }) {
  return (<div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1, position: "relative" }}><div style={{ position: "relative", width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ position: "absolute", inset: 0 }}><ZelligeStar size={size} /></div><div style={{ width: size * 0.62, height: size * 0.62, background: "#D8D2C4", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid #1F4A4A", zIndex: 2 }}><ArtisticG size={size * 0.52} /></div><div style={{ position: "absolute", bottom: size * 0.02, right: size * 0.02, zIndex: 3 }}>{showCamel ? <SvgCamel w={size * 0.42} h={size * 0.32} /> : <span style={{ fontSize: size * 0.22 }}>🚗</span>}</div></div><div style={{ fontSize: Math.round(size * 0.21), fontWeight: 900, letterSpacing: Math.round(size * 0.055), color: DARK, marginTop: 6, fontFamily: "system-ui" }}>GO TRANSFER</div></div>);
}
function GSmall({ size = 58 }) { return <GLogo size={size} showCamel={true} />; }

function SplashScreen() {
  return (
    <div style={{ minHeight: "100vh", minHeight: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", background: "linear-gradient(180deg,#D8D2C4 0%,#A8D5DE 35%,#3A9AA8 70%,#1F4A4A 100%)", padding: "20px 16px", boxSizing: "border-box" }}>
      <style>{`
        @keyframes fromTop { 0% { transform: translateY(-120px) rotate(-12deg); opacity: 0; } 70% { transform: translateY(6px) rotate(2deg); opacity: 1; } 100% { transform: translateY(0) rotate(0deg); opacity: 1; } }
        @keyframes fromLeft { 0% { transform: translateX(-140px) rotate(-10deg); opacity: 0; } 70% { transform: translateX(8px) rotate(1deg); opacity: 1; } 100% { transform: translateX(0) rotate(0deg); opacity: 1; } }
        @keyframes fromRight { 0% { transform: translateX(140px) rotate(10deg); opacity: 0; } 70% { transform: translateX(-8px) rotate(-1deg); opacity: 1; } 100% { transform: translateX(0) rotate(0deg); opacity: 1; } }
        @keyframes fromBottom { 0% { transform: translateY(120px) rotate(8deg); opacity: 0; } 70% { transform: translateY(-8px) rotate(-1deg); opacity: 1; } 100% { transform: translateY(0) rotate(0deg); opacity: 1; } }
        @keyframes carDrive { 0% { transform: translateX(-220px); } 70% { transform: translateX(0px); } 75% { transform: translateX(-6px); } 80% { transform: translateX(3px); } 100% { transform: translateX(0); } }
        @keyframes carBounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
        @keyframes wheelSpin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes bubble { 0% { transform: translateY(0) scale(1); opacity: 0; } 10% { opacity: 0.5; } 100% { transform: translateY(-500px) scale(1.3); opacity: 0; } }
        @keyframes sunGlow { 0%,100% { opacity: 0.7; transform: scale(1); } 50% { opacity: 1; transform: scale(1.1); } }
      `}</style>
      {[16, 70, 130, 210, 280, 330].map((left, i) => (
        <div key={i} style={{ position: "absolute", left: left, bottom: -20, width: 10 + i * 4, height: 10 + i * 4, background: "rgba(255,255,255,0.22)", borderRadius: "50%", animation: `bubble ${3 + i * 0.6}s linear infinite`, animationDelay: `${i * 0.5}s` }} />
      ))}
      <div style={{ position: "relative", width: 148, height: 148, display: "flex", alignItems: "center", justifyContent: "center", animation: "fromTop 0.8s ease-out both", flexShrink: 0 }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "conic-gradient(from 0deg,#D8D2C4,#A8D5DE,#3A9AA8,#1F4A4A,#A8D5DE,#D8D2C4)", padding: 4 }}>
          <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "white", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 18, right: 22, width: 22, height: 22, background: "#F2C94C", borderRadius: "50%", animation: "sunGlow 2s ease-in-out infinite" }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 38, background: "linear-gradient(180deg,#A8D5DE,#3A9AA8)", borderRadius: "0 0 100px 100px" }} />
            <div style={{ position: "relative", zIndex: 2 }}><ArtisticG size={86} /></div>
            <div style={{ position: "absolute", bottom: 6, left: 8, fontSize: 9, color: "white", fontWeight: 900, letterSpacing: 1, zIndex: 3 }}>AGADIR</div>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: -4, right: -14, zIndex: 4 }}><SvgCamel w={58} h={44} /></div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline", marginTop: 22, maxWidth: "92vw", gap: 0, lineHeight: 1 }}>
        <span style={{ fontSize: "clamp(36px, 11vw, 52px)", fontWeight: 900, color: "white", textShadow: "0 4px 14px rgba(0,0,0,0.25)", animation: "fromTop 0.6s 0.3s ease-out both" }}>G</span>
        <span style={{ fontSize: "clamp(36px, 11vw, 52px)", fontWeight: 900, color: "white", textShadow: "0 4px 14px rgba(0,0,0,0.25)", animation: "fromLeft 0.6s 0.4s ease-out both" }}>O</span>
        <span style={{ fontSize: "clamp(36px, 11vw, 52px)", fontWeight: 900, color: "white", textShadow: "0 4px 14px rgba(0,0,0,0.25)", animation: "fromRight 0.6s 0.5s ease-out both", marginLeft: 10 }}>T</span>
        <span style={{ fontSize: "clamp(36px, 11vw, 52px)", fontWeight: 900, color: "white", textShadow: "0 4px 14px rgba(0,0,0,0.25)", animation: "fromBottom 0.6s 0.6s ease-out both" }}>R</span>
        <span style={{ fontSize: "clamp(36px, 11vw, 52px)", fontWeight: 900, color: "white", textShadow: "0 4px 14px rgba(0,0,0,0.25)", animation: "fromTop 0.6s 0.7s ease-out both" }}>A</span>
        <span style={{ fontSize: "clamp(36px, 11vw, 52px)", fontWeight: 900, color: "white", textShadow: "0 4px 14px rgba(0,0,0,0.25)", animation: "fromLeft 0.6s 0.8s ease-out both" }}>N</span>
        <span style={{ fontSize: "clamp(36px, 11vw, 52px)", fontWeight: 900, color: "white", textShadow: "0 4px 14px rgba(0,0,0,0.25)", animation: "fromRight 0.6s 0.9s ease-out both" }}>S</span>
        <span style={{ fontSize: "clamp(36px, 11vw, 52px)", fontWeight: 900, color: "white", textShadow: "0 4px 14px rgba(0,0,0,0.25)", animation: "fromBottom 0.6s 1s ease-out both" }}>F</span>
        <span style={{ fontSize: "clamp(36px, 11vw, 52px)", fontWeight: 900, color: "white", textShadow: "0 4px 14px rgba(0,0,0,0.25)", animation: "fromTop 0.6s 1.1s ease-out both" }}>E</span>
        <span style={{ fontSize: "clamp(36px, 11vw, 52px)", fontWeight: 900, color: "white", textShadow: "0 4px 14px rgba(0,0,0,0.25)", animation: "fromLeft 0.6s 1.2s ease-out both" }}>R</span>
      </div>
      <div style={{ width: 160, height: 4, background: "rgba(255,255,255,0.85)", borderRadius: 99, marginTop: 12 }} />
      <div style={{ marginTop: 22, animation: "carDrive 1.6s 1.1s ease-out both", maxWidth: "92vw" }}>
        <div style={{ animation: "carBounce 0.6s ease-in-out infinite", position: "relative", width: 132, height: 62 }}>
          <svg width="132" height="62" viewBox="0 0 132 62"><defs><linearGradient id="carGradSplash" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#3A9AA8" /><stop offset="100%" stopColor="#1F4A4A" /></linearGradient></defs><path d="M14 38 Q 16 18 34 16 L 52 12 Q 60 10 70 12 L 96 16 Q 114 20 116 32 Q 118 40 108 42 L 20 42 Q 10 42 14 38 Z" fill="url(#carGradSplash)" stroke="white" strokeWidth="2.5" /><rect x="30" y="20" width="22" height="13" rx="3" fill="#A8D5DE" stroke="white" strokeWidth="1.5" /><rect x="58" y="20" width="22" height="13" rx="3" fill="#A8D5DE" stroke="white" strokeWidth="1.5" /><rect x="44" y="34" width="44" height="5" rx="2.5" fill="white" opacity="0.9" /><g><circle cx="34" cy="44" r="13" fill="#1F4A4A" stroke="white" strokeWidth="3" /><circle cx="34" cy="44" r="4" fill="white" style={{ transformOrigin: "34px 44px", animation: "wheelSpin 0.7s linear infinite" }} /><circle cx="96" cy="44" r="13" fill="#1F4A4A" stroke="white" strokeWidth="3" /><circle cx="96" cy="44" r="4" fill="white" style={{ transformOrigin: "96px 44px", animation: "wheelSpin 0.7s linear infinite" }} /></g><circle cx="120" cy="28" r="2.5" fill="#F2C94C" /></svg>
        </div>
        <div style={{ width: 150, height: 5, background: "rgba(0,0,0,0.15)", borderRadius: 99, margin: "2px auto 0 auto" }} />
      </div>
      <div style={{ display: "flex", gap: 7, marginTop: 18 }}>
        {[0,1,2].map(i => (
          <div key={i} style={{ width: 9, height: 9, borderRadius: 99, background: "white", opacity: 0.9, animation: `carBounce 0.8s ${i * 0.2}s ease-in-out infinite` }} />
        ))}
      </div>
    </div>
  );
}

function CarBot({ size = 68, animated = false }) {
  const anim = animated ? { animation: "carBotBounce 1.8s ease-in-out infinite" } : {};
  return (<div style={{ width: size, height: size, position: "relative", flexShrink: 0, ...anim }}><style>{`@keyframes carBotBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}} @keyframes carBotWheel{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}`}</style><div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "linear-gradient(180deg,#1F4A4A,#3A9AA8,#A8D5DE)", display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid white", boxShadow: "0 8px 20px rgba(0,0,0,0.3)", flexDirection: "column", position: "relative", overflow: "hidden" }}><div style={{ position: "relative", width: size * 0.75, height: size * 0.42, marginTop: 2 }}><div style={{ position: "absolute", top: 0, left: "18%", right: "18%", height: "55%", background: "#3A9AA8", borderRadius: "10px 10px 4px 4px", border: "2px solid white", display: "flex", alignItems: "center", justifyContent: "center", gap: 3 }}><div style={{ width: "30%", height: "60%", background: "#A8D5DE", borderRadius: 2 }} /><div style={{ width: "30%", height: "60%", background: "#A8D5DE", borderRadius: 2 }} /></div><div style={{ position: "absolute", bottom: 2, left: 0, right: 0, height: "45%", background: "#3A9AA8", borderRadius: 8, border: "2px solid white" }} /><div style={{ position: "absolute", bottom: -2, left: "14%", width: size * 0.18, height: size * 0.18, background: "#1F4A4A", borderRadius: "50%", border: "2px solid white", display: "flex", alignItems: "center", justifyContent: "center", animation: "carBotWheel 0.8s linear infinite" }}><div style={{ width: 4, height: 4, background: "white", borderRadius: "50%" }} /></div><div style={{ position: "absolute", bottom: -2, right: "14%", width: size * 0.18, height: size * 0.18, background: "#1F4A4A", borderRadius: "50%", border: "2px solid white", display: "flex", alignItems: "center", justifyContent: "center", animation: "carBotWheel 0.8s linear infinite" }}><div style={{ width: 4, height: 4, background: "white", borderRadius: "50%" }} /></div></div><div style={{ fontSize: 7, color: "white", fontWeight: 900, marginTop: 4, letterSpacing: 1 }}>GO BOT • CAR</div></div>{animated && <div style={{ position: "absolute", right: -2, top: 2, fontSize: size * 0.26 }}>👋</div>}</div>);
}

function getVehicleExtra(c) { if (c === "Confort - 4 places") return 20; if (c === "Van - 7 places") return 50; return 0; }
function getPrice(p, d) {
  if (p === d) return 120;
  const a = p.trim(), b = d.trim();
  const pair = (x, y) => (a === x && b === y) || (a === y && b === x);
  if (pair("Tamraght", "Taghazout")) return 120;
  if (pair("Tamraght", "Aourir")) return 120;
  if (pair("Taghazout", "Aourir")) return 120;
  if (pair("Tamraght", "Agadir Centre")) return 180;
  if (pair("Taghazout", "Agadir Centre")) return 200;
  if (pair("Aourir", "Agadir Centre")) return 150;
  if (pair("Tamraght", "Aéroport Agadir")) return 299;
  if (pair("Taghazout", "Aéroport Agadir")) return 299;
  if (pair("Aourir", "Aéroport Agadir")) return 299;
  if (pair("Agadir Centre", "Aéroport Agadir")) return 180;
  if (pair("Tamraght", "Imsouane")) return 350;
  if (pair("Taghazout", "Imsouane")) return 330;
  if (pair("Aourir", "Imsouane")) return 380;
  if (pair("Agadir Centre", "Imsouane")) return 400;
  if (pair("Aéroport Agadir", "Imsouane")) return 500;
  if (pair("Tamraght", "Marrakech")) return 950;
  if (pair("Taghazout", "Marrakech")) return 970;
  if (pair("Aourir", "Marrakech")) return 940;
  if (pair("Agadir Centre", "Marrakech")) return 900;
  if (pair("Aéroport Agadir", "Marrakech")) return 1000;
  if (pair("Imsouane", "Marrakech")) return 1100;
  if (pair("Tamraght", "Crocoparc")) return 280;
  if (pair("Taghazout", "Crocoparc")) return 300;
  if (pair("Aourir", "Crocoparc")) return 260;
  if (pair("Agadir Centre", "Crocoparc")) return 250;
  if (pair("Aéroport Agadir", "Crocoparc")) return 350;
  if (pair("Imsouane", "Crocoparc")) return 450;
  if (pair("Marrakech", "Crocoparc")) return 1000;
  return 120;
}
function getTripInfo(p, d) {
  if (p === d) return { dist: "0 km", dur: "0 min" };
  const a = p.trim(), b = d.trim();
  const pair = (x, y) => (a === x && b === y) || (a === y && b === x);
  if (pair("Tamraght", "Taghazout")) return { dist: "6 km", dur: "10 min" };
  if (pair("Agadir Centre", "Aéroport Agadir")) return { dist: "12.4 km", dur: "22 min" };
  if (pair("Agadir Centre", "Marrakech")) return { dist: "230 km", dur: "2h 50" };
  if (pair("Aéroport Agadir", "Marrakech")) return { dist: "235 km", dur: "3h 00" };
  return { dist: "12.4 km", dur: "22 min" };
}
function cleanPhone(cc, raw) { const cl = String(raw || "").replace(/^0+/, "").replace(/\s/g, "").replace(/^\+212/, "").replace(/^212/, "").replace(/^\+/, ""); return cc + cl; }
function applyCoupon(code, price) { if (!code) return price; const c = code.trim().toUpperCase(); if (c === "GO10") return Math.max(50, price - 10); if (c === "GO20") return Math.max(50, price - 20); if (c === "WELCOME") return Math.max(50, price - 30); return price; }
async function copyToClipboard(text, setCopied) { try { await navigator.clipboard.writeText(String(text || "")); if (setCopied) { setCopied(true); setTimeout(() => setCopied(false), 2000); } return true; } catch (e) { if (setCopied) { setCopied(true); setTimeout(() => setCopied(false), 2000); } return true; } }
function Flag({ code, size = 26 }) {
  const w = size, h = Math.round(size * 0.7);
  const b = { width: w, height: h, borderRadius: 4, overflow: "hidden", position: "relative", flexShrink: 0, border: "1px solid rgba(0,0,0,0.1)" };
  if (code === "fr") return <div style={{ ...b, display: "flex" }}><div style={{ flex: 1, background: "#0055A4" }} /><div style={{ flex: 1, background: "white" }} /><div style={{ flex: 1, background: "#EF4135" }} /></div>;
  if (code === "ar") return <div style={{ ...b, background: "#C1272D", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ fontSize: size * 0.55, color: "#006233" }}>✦</div></div>;
  if (code === "en") return <div style={{ ...b, background: "#012169" }}><div style={{ position: "absolute", inset: 0, background: "linear-gradient(25deg,transparent 46%,white 46%,white 54%,transparent 54%),linear-gradient(-25deg,transparent 46%,white 46%,white 54%,transparent 54%)" }} /><div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: h * 0.33, marginTop: -h * 0.165, background: "white" }} /><div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: w * 0.2, marginLeft: -w * 0.1, background: "white" }} /><div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: h * 0.2, marginTop: -h * 0.1, background: "#C8102E" }} /><div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: w * 0.12, marginLeft: -w * 0.06, background: "#C8102E" }} /></div>;
  if (code === "de") return <div style={{ ...b, display: "flex", flexDirection: "column" }}><div style={{ flex: 1, background: "#000" }} /><div style={{ flex: 1, background: "#DD0000" }} /><div style={{ flex: 1, background: "#FFCE00" }} /></div>;
  if (code === "es") return <div style={{ ...b, display: "flex", flexDirection: "column" }}><div style={{ flex: 1, background: "#AA151B" }} /><div style={{ flex: 2, background: "#F1BF00" }} /><div style={{ flex: 1, background: "#AA151B" }} /></div>;
  return null;
}
const LANG_LIST = [{ code: "fr", label: "French" }, { code: "ar", label: "Arabic" }, { code: "en", label: "English" }, { code: "de", label: "Deutsch" }, { code: "es", label: "Español" }];

const BOT_TEXT = {
  fr: { hello: "Salut Bienvenue Je suis GO BOT Tu veux aller ou aujourd hui", askFrom: "Salut Tu veux partir d ou Dis moi Tamraght ou Aourir ou Agadir", askTo: "D accord de FROM Ou tu vas Taghazout ou Agadir ou Aeroport", askDate: "D accord de FROM vers TO Quand tu veux partir Aujourd hui ou demain", askTime: "D accord le DATE A quelle heure Par exemple 10 00", askPassengers: "D accord a TIME Combien de personnes 1 ou 2 ou 4", askCar: "D accord PASS personnes Quelle voiture Standard PRICE DH ou Confort PRICEC DH ou Van PRICEV DH", askName: "D accord C est quoi ton prenom", askPhone: "Salut NAME C est quoi ton numero Par exemple 0612345678", summary: "Je confirme De FROM vers TO Le DATE A TIME PASS personnes CAR Prix PRICE DH Cash Dis oui", confirm: "C est bon NAME Reservation confirmee Code CODE De FROM vers TO Le DATE A TIME Prix PRICE DH On t appelle au PHONE Merci", fallback: "Desole je n ai pas compris Dis moi d ou et ou tu veux aller", thanks: "De rien Bienvenue NAME" },
  ar: { hello: "Salam Merhba bik Ana GO BOT Fin bghiti temchi lyoum", askFrom: "Salam Fin bghiti temchi mnin Goulia Tamraght wla Aourir wla Agadir", askTo: "Wakha mn FROM Fin ghadi Taghazout wla Agadir wla Aeroport", askDate: "Wakha mn FROM l TO Imta bghiti temchi Lyoum wla ghedda", askTime: "Wakha nhar DATE M3ach bghiti temchi Matalan 10 00", askPassengers: "Wakha m3a TIME Chhal mn wahed 1 wla 2 wla 4", askCar: "Wakha PASS nas Achmn tomobil Standard PRICE DH wla Confort PRICEC DH wla Van PRICEV DH", askName: "Wakha Smitk chno", askPhone: "Salam NAME Numra dyalek chhal Matalan 0612345678", summary: "N aked lik Mn FROM l TO Nhar DATE M3a TIME PASS nas CAR Taman PRICE DH Cash Goulia Iyah", confirm: "Safi NAME Hajz t aked Code CODE Mn FROM l TO Nhar DATE M3a TIME Taman PRICE DH Ghadi n3ayto lik f PHONE", fallback: "Samah liya ma fhemtekch Goulia mnin ou fin bghiti temchi", thanks: "Laafw Merhba bik NAME" },
  en: { hello: "Hey Welcome I am GO BOT Where do you wanna go today", askFrom: "Hey Where do you wanna go from Tell me Tamraght or Aourir or Agadir", askTo: "Okay from FROM Where to Taghazout or Agadir or Airport", askDate: "Okay from FROM to TO When do you wanna go Today or tomorrow", askTime: "Okay on DATE At what time For example 10 00", askPassengers: "Okay at TIME How many people 1 or 2 or 4", askCar: "Okay PASS people Which car Standard PRICE DH or Comfort PRICEC DH or Van PRICEV DH", askName: "Okay What is your first name", askPhone: "Hey NAME What is your number For example 0612345678", summary: "I confirm From FROM to TO On DATE At TIME PASS people CAR Price PRICE DH Cash Say yes", confirm: "Done NAME Booking confirmed Code CODE From FROM to TO On DATE At TIME Price PRICE DH We will call you at PHONE", fallback: "Sorry I did not understand Tell me from and to", thanks: "You are welcome NAME" },
  de: { hello: "Hey Willkommen Ich bin GO BOT Wohin willst du heute", askFrom: "Hey Woher willst du fahren Sag mir Tamraght oder Aourir oder Agadir", askTo: "Okay von FROM Wohin Taghazout oder Agadir oder Flughafen", askDate: "Okay von FROM nach TO Wann willst du fahren Heute oder morgen", askTime: "Okay am DATE Um wie viel Uhr Zum Beispiel 10 00", askPassengers: "Okay um TIME Wie viele Personen 1 oder 2 oder 4", askCar: "Okay PASS Personen Welches Auto Standard PRICE DH oder Komfort PRICEC DH oder Van PRICEV DH", askName: "Okay Wie heisst du", askPhone: "Hey NAME Wie ist deine Nummer Zum Beispiel 0612345678", summary: "Ich bestatige Von FROM nach TO Am DATE Um TIME PASS Personen CAR Preis PRICE DH Sag ja", confirm: "Fertig NAME Buchung bestatigt Code CODE Von FROM nach TO Am DATE Um TIME Preis PRICE DH Wir rufen dich an unter PHONE", fallback: "Entschuldigung ich habe nicht verstanden Sag mir von und nach", thanks: "Bitte gern NAME" },
  es: { hello: "Hola Bienvenido Soy GO BOT A donde quieres ir hoy", askFrom: "Hola Desde donde quieres salir Dime Tamraght o Aourir o Agadir", askTo: "Vale desde FROM A donde Taghazout o Agadir o Aeropuerto", askDate: "Vale desde FROM a TO Cuando quieres ir Hoy o manana", askTime: "Vale el DATE A que hora Por ejemplo 10 00", askPassengers: "Vale a las TIME Cuantas personas 1 o 2 o 4", askCar: "Vale PASS personas Que coche Standard PRICE DH o Confort PRICEC DH o Van PRICEV DH", askName: "Vale Como te llamas", askPhone: "Hola NAME Cual es tu numero Por ejemplo 0612345678", summary: "Confirmo Desde FROM a TO El DATE A las TIME PASS personas CAR Precio PRICE DH Di si", confirm: "Listo NAME Reserva confirmada Codigo CODE Desde FROM a TO El DATE A las TIME Precio PRICE DH Te llamamos al PHONE", fallback: "Perdon no entendi Dime desde y hasta", thanks: "De nada Bienvenido NAME" }
};

function findCity(text) {
  const low = String(text || "").toLowerCase();
  const list = ["Tamraght", "Taghazout", "Aourir", "Agadir Centre", "Aéroport Agadir", "Imsouane", "Marrakech", "Crocoparc"];
  for (const c of list) { if (low.includes(c.toLowerCase())) return c; }
  if (low.includes("aeroport") || low.includes("airport")) return "Aéroport Agadir";
  if (low.includes("agadir")) return "Agadir Centre";
  return "";
}
function parseDateSmart(text) {
  const low = String(text || "").toLowerCase();
  const today = new Date();
  const fmt = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  if (low.includes("lyoum") || low.includes("aujourd") || low.includes("today") || low.includes("heute") || low.includes("hoy")) return fmt(today);
  if (low.includes("ghedda") || low.includes("demain") || low.includes("tomorrow") || low.includes("morgen") || low.includes("manana")) { const d = new Date(today); d.setDate(d.getDate() + 1); return fmt(d); }
  const m = text.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return m[0];
  return "";
}
function parseTimeSmart(text) {
  const m = String(text || "").match(/(\d{1,2})\s*[:hH]\s*(\d{0,2})/);
  if (m) { const h = parseInt(m[1]); const min = m[2] ? parseInt(m[2]) : 0; if (h >= 1 && h <= 23) return String(h).padStart(2, "0") + ":" + String(min).padStart(2, "0"); }
  const m2 = String(text || "").match(/\b(\d{1,2})\b/);
  if (m2) { const h = parseInt(m2[1]); if (h >= 1 && h <= 23) return String(h).padStart(2, "0") + ":00"; }
  return "";
}

function BotChat({ open, onClose, lang, setLang, onBookVoice }) {
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState("");
  const [langLocal, setLangLocal] = useState(lang || "fr");
  const [mem, setMem] = useState({ from: "", to: "", date: "", time: "", passengers: 0, car: "", name: "", phone: "", code: "" });
  const [step, setStep] = useState("from");
  const scrollRef = useRef(null);
  const getT = (l) => BOT_TEXT[l] || BOT_TEXT.fr;
  const fill = (txt, m) => {
    let s = txt || "";
    const price = (m.from && m.to) ? getPrice(m.from, m.to) : 120;
    s = s.split("FROM").join(m.from || "");
    s = s.split("TO").join(m.to || "");
    s = s.split("DATE").join(m.date || "");
    s = s.split("TIME").join(m.time || "");
    s = s.split("PASS").join(String(m.passengers || 1));
    s = s.split("CAR").join(m.car || "");
    s = s.split("NAME").join(m.name || "");
    s = s.split("PHONE").join(m.phone || "");
    s = s.split("PRICE").join(String(price));
    s = s.split("PRICEC").join(String(price + 20));
    s = s.split("PRICEV").join(String(price + 50));
    s = s.split("CODE").join(m.code || "");
    return s;
  };
  const pushBot = (text) => setMsgs((prev) => [...prev, { who: "bot", text }]);
  const pushUser = (text) => setMsgs((prev) => [...prev, { who: "user", text }]);
  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [msgs, open]);
  useEffect(() => { if (open && msgs.length === 0) pushBot(getT(langLocal).hello); }, [open]);
  useEffect(() => { setLangLocal(lang); }, [lang]);
  const handleUserText = (raw) => {
    const text = String(raw || "").trim();
    if (!text) return;
    const T = getT(langLocal);
    pushUser(text);
    const low = text.toLowerCase();
    if (low.includes("merci") || low.includes("shukran") || low.includes("thank") || low.includes("danke") || low.includes("gracias")) { setTimeout(() => pushBot(fill(T.thanks, mem)), 300); return; }
    if (step === "from") {
      const city = findCity(text);
      if (city) { const nm = { ...mem, from: city }; setMem(nm); setStep("to"); setTimeout(() => pushBot(fill(T.askTo, nm)), 300); return; }
      setTimeout(() => pushBot(fill(T.askFrom, mem)), 300); return;
    }
    if (step === "to") {
      const city = findCity(text);
      if (city && city !== mem.from) { const nm = { ...mem, to: city }; setMem(nm); setStep("date"); setTimeout(() => pushBot(fill(T.askDate, nm)), 300); return; }
      setTimeout(() => pushBot(fill(T.askTo, mem)), 300); return;
    }
    if (step === "date") {
      const d = parseDateSmart(text);
      if (d) { const nm = { ...mem, date: d }; setMem(nm); setStep("time"); setTimeout(() => pushBot(fill(T.askTime, nm)), 300); return; }
      setTimeout(() => pushBot(fill(T.askDate, mem)), 300); return;
    }
    if (step === "time") {
      const tm = parseTimeSmart(text);
      if (tm) { const nm = { ...mem, time: tm }; setMem(nm); setStep("passengers"); setTimeout(() => pushBot(fill(T.askPassengers, nm)), 300); return; }
      setTimeout(() => pushBot(fill(T.askTime, mem)), 300); return;
    }
    if (step === "passengers") {
      const n = parseInt(text.replace(/\D/g, "")) || 0;
      if (n >= 1 && n <= 8) { const nm = { ...mem, passengers: n }; setMem(nm); setStep("car"); setTimeout(() => pushBot(fill(T.askCar, nm)), 300); return; }
      setTimeout(() => pushBot(fill(T.askPassengers, mem)), 300); return;
    }
    if (step === "car") {
      const cl = low;
      let car = "";
      if (cl.includes("van")) car = "Van - 7 places";
      else if (cl.includes("confort") || cl.includes("comfort") || cl.includes("komfort")) car = "Confort - 4 places";
      else if (cl.includes("standard")) car = "Standard - 4 places";
      if (car) { const nm = { ...mem, car }; setMem(nm); setStep("name"); setTimeout(() => pushBot(fill(T.askName, nm)), 300); return; }
      setTimeout(() => pushBot(fill(T.askCar, mem)), 300); return;
    }
    if (step === "name") {
      if (text.length >= 2) { const nm = { ...mem, name: text }; setMem(nm); setStep("phone"); setTimeout(() => pushBot(fill(T.askPhone, nm)), 300); return; }
      setTimeout(() => pushBot(fill(T.askName, mem)), 300); return;
    }
    if (step === "phone") {
      const digits = text.replace(/\D/g, "");
      if (digits.length >= 9) { const nm = { ...mem, phone: digits.slice(-9) }; setMem(nm); setStep("confirm"); setTimeout(() => pushBot(fill(T.summary, nm)), 300); return; }
      setTimeout(() => pushBot(fill(T.askPhone, mem)), 300); return;
    }
    if (step === "confirm") {
      if (low.includes("oui") || low.includes("yes") || low.includes("ok") || low.includes("iyah") || low.includes("wakha") || low.includes("safi") || low.includes("ja") || low.includes("si") || low.includes("vale")) {
        const code = "GO-" + Math.random().toString(36).slice(2, 7).toUpperCase();
        const nm = { ...mem, code };
        setMem(nm);
        window._lastBotMem = nm;
        setTimeout(() => { pushBot(fill(T.confirm, nm)); setTimeout(() => { if (onBookVoice) onBookVoice(nm.from, nm.to, nm); }, 3000); }, 300);
        return;
      }
      setTimeout(() => pushBot(fill(T.summary, mem)), 300); return;
    }
    setTimeout(() => pushBot(fill(T.fallback, mem)), 300);
  };
  const handleSend = () => { const t = input; setInput(""); handleUserText(t); };
  if (!open) return null;
  return (<div style={{ position: "fixed", bottom: 90, left: 12, right: 12, zIndex: 9999, maxWidth: 480, margin: "0 auto" }}><div style={{ background: "white", borderRadius: 24, overflow: "hidden", boxShadow: "0 12px 40px rgba(0,0,0,0.3)", border: "2px solid #3A9AA8" }}><div style={{ background: GRADIENT_G, padding: "14px 16px", display: "flex", alignItems: "center", gap: 10 }}><CarBot size={46} animated={true} /><div style={{ flex: 1 }}><div style={{ color: "white", fontWeight: 900, fontSize: 17 }}>GO BOT 🚗</div><div style={{ color: "#D8D2C4", fontSize: 12 }}>Online - Voiture Turquoise</div></div><div style={{ display: "flex", gap: 4 }}>{LANG_LIST.map((l) => <button key={l.code} onClick={() => { setLangLocal(l.code); if (setLang) setLang(l.code); pushBot(getT(l.code).hello); }} style={{ background: langLocal === l.code ? "white" : "rgba(255,255,255,0.3)", border: "none", borderRadius: 99, padding: "6px 8px", cursor: "pointer" }}><Flag code={l.code} size={18} /></button>)}</div><button onClick={onClose} style={{ background: "rgba(255,255,255,0.9)", color: DARK, border: "none", width: 32, height: 32, borderRadius: 99, fontWeight: 900 }}>X</button></div><div ref={scrollRef} style={{ height: 340, overflowY: "auto", padding: 14, background: "#D8D2C4", display: "flex", flexDirection: "column", gap: 8 }}>{msgs.map((m, i) => (<div key={i} style={{ alignSelf: m.who === "user" ? "flex-end" : "flex-start", background: m.who === "user" ? GRADIENT_SOFT : "#fff", color: m.who === "user" ? "white" : DARK, padding: "10px 14px", borderRadius: 16, maxWidth: "85%", fontSize: 15, lineHeight: 1.4 }}>{m.text}</div>))}</div><div style={{ display: "flex", gap: 8, padding: 12, background: "white", borderTop: "1px solid #A8D5DE" }}><input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") handleSend(); }} placeholder="Ecris ici..." style={{ flex: 1, padding: 14, borderRadius: 99, border: "1.5px solid #A8D5DE", fontSize: 15, outline: "none" }} /><button onClick={handleSend} style={{ width: 48, height: 48, borderRadius: 99, border: "none", background: GRADIENT_SOFT, color: "white", fontSize: 20, fontWeight: 900 }}>➤</button></div></div></div>);
}

function DriverMapPage({ bookings, drivers }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const [search, setSearch] = useState("");
  const filtered = bookings.filter((b) => String(b.pickup || "").toLowerCase().includes(search.toLowerCase()) || String(b.dropoff || "").toLowerCase().includes(search.toLowerCase()));
  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;
    const m = L.map(mapRef.current).setView([30.5, -9.66], 12);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(m);
    mapInstance.current = m;
    setTimeout(() => { try { m.invalidateSize(); } catch (e) { } }, 300);
  }, []);
  useEffect(() => {
    const m = mapInstance.current;
    if (!m) return;
    m.eachLayer((l) => { if (l instanceof L.Marker) m.removeLayer(l); });
    filtered.forEach((b) => {
      const c = COORDS[b.pickup] || COORDS[b.dropoff] || [30.5, -9.66];
      const marker = L.marker(c).addTo(m);
      marker.bindPopup("<b>" + (b.pickup || "") + " -> " + (b.dropoff || "") + "</b><br/>" + (b.price || "") + " DH<br/>" + (b.travel_date || "") + " " + (b.travel_time || ""));
    });
  }, [filtered]);
  return (<div style={{ padding: 16, background: BG, minHeight: "100vh", paddingBottom: 110, position: "relative", overflow: "hidden" }}><ZelligeCorner position="topRight" /><h2 style={{ color: DARK, position: "relative", zIndex: 1 }}>Carte Live - Chauffeurs</h2><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher..." style={{ width: "100%", padding: 14, borderRadius: 14, border: "1px solid #A8D5DE", marginBottom: 12, position: "relative", zIndex: 1 }} /><div ref={mapRef} style={{ height: 320, borderRadius: 20, overflow: "hidden", border: "2px solid #3A9AA8", position: "relative", zIndex: 1 }} /><div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10, position: "relative", zIndex: 1 }}>{filtered.map((b) => (<div key={b.id} style={{ background: "white", borderRadius: 16, padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}><div><b>{b.pickup} → {b.dropoff}</b><div style={{ color: "#666", fontSize: 13 }}>{b.travel_date} {b.travel_time} - {b.price} DH - {b.status}</div></div><div style={{ fontWeight: 900, color: DARK }}>{b.price} DH</div></div>))}{drivers.map((d) => (<div key={d.id} style={{ background: "white", borderRadius: 16, padding: 14 }}><b>{d.name}</b> - {d.vehicle} - {d.is_online ? "🟢 Online" : "🔴 Offline"}</div>))}</div></div>);
}

function DriverRegister({ onBack, onSaved }) {
  const [form, setForm] = useState({ name: "", phone: "", plate: "", vehicle: "Standard - 4 places" });
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");
  const handleSave = async () => {
    if (!form.name || !form.plate) { setErr("Remplis nom et plaque"); return; }
    setSaving(true);
    const { data, error } = await supabase.from("drivers").insert([{ name: form.name, phone: cleanPhone("+212", form.phone), vehicle: form.vehicle, plate: form.plate, status: "pending", is_online: false, rating: 5 }]).select().single();
    setSaving(false);
    if (error) { setErr(error.message); return; }
    if (onSaved) onSaved(data);
  };
  return (<div style={{ padding: 16, background: BG, minHeight: "100vh", paddingBottom: 110 }}><button onClick={onBack} style={{ background: GRADIENT_SOFT, color: "white", border: "none", padding: "10px 18px", borderRadius: 99, fontWeight: 800 }}>Retour</button><h2 style={{ color: DARK, marginTop: 16 }}>Inscription Chauffeur</h2><div style={{ background: "white", borderRadius: 20, padding: 18, display: "flex", flexDirection: "column", gap: 12 }}><input placeholder="Nom complet" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={INPUT_NEW} /><input placeholder="Telephone 06..." value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={INPUT_NEW} /><input placeholder="Plaque - Ex 12345 A 6" value={form.plate} onChange={(e) => setForm({ ...form, plate: e.target.value })} style={INPUT_NEW} /><select value={form.vehicle} onChange={(e) => setForm({ ...form, vehicle: e.target.value })} style={INPUT_NEW}><option>Standard - 4 places</option><option>Confort - 4 places</option><option>Van - 7 places</option></select>{err && <div style={{ color: "#EF4444", textAlign: "center" }}>{err}</div>}<button onClick={handleSave} disabled={saving} style={BLACK_BTN}>{saving ? "Enregistrement..." : "Terminer Inscription"}</button></div></div>);
}

function ChatBox({ booking, lang, me, onBack, clientName, driverName }) {
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loc, setLoc] = useState(null);
  const scrollRef = useRef(null);
  const fileRef = useRef(null);
  const fetchMsgs = async () => {
    if (!booking) return;
    const { data } = await supabase.from("messages").select("*").eq("booking_id", booking.id).order("created_at", { ascending: true });
    if (data) setMsgs(data);
  };
  useEffect(() => {
    fetchMsgs();
    const ch = supabase.channel("msgs-" + booking?.id).on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: "booking_id=eq." + booking?.id }, () => fetchMsgs()).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [booking?.id]);
  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [msgs]);
  const send = async () => {
    if (!text.trim() && !imageFile && !loc) return;
    let msgText = text;
    let type = "text";
    let meta = null;
    if (imageFile) {
      const fn = booking.id + "/" + Date.now() + ".jpg";
      const { error } = await supabase.storage.from("chat-images").upload(fn, imageFile);
      if (!error) { const url = supabase.storage.from("chat-images").getPublicUrl(fn).data.publicUrl; msgText = url; type = "image"; }
    }
    if (loc) { msgText = "https://maps.google.com/?q=" + loc.lat + "," + loc.lng; type = "location"; meta = loc; }
    const { error } = await supabase.from("messages").insert([{ booking_id: booking.id, sender: me, text: msgText, type: type, meta: meta }]);
    if (error) alert(error.message);
    setText(""); setImageFile(null); setLoc(null);
  };
  const sendLocation = () => {
    if (!navigator.geolocation) return alert("GPS non supporte");
    navigator.geolocation.getCurrentPosition((pos) => { setLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude }); alert("Position prete - Appuie sur Envoyer"); }, () => alert("GPS refuse"));
  };
  if (!booking) return (<div style={{ padding: 20 }}>Aucune reservation</div>);
  return (<div style={{ padding: 16, background: BG, minHeight: "100vh", paddingBottom: 120, display: "flex", flexDirection: "column" }}><div style={{ display: "flex", alignItems: "center", gap: 10 }}><button onClick={onBack} style={{ background: GRADIENT_SOFT, color: "white", border: "none", padding: "10px 16px", borderRadius: 99, fontWeight: 800 }}>Retour</button><div><b style={{ color: DARK }}>{me === "client" ? "Chat avec " + (driverName || "Chauffeur") : "Chat avec " + (clientName || "Client")}</b><div style={{ fontSize: 12, color: "#666" }}>{booking.pickup} → {booking.dropoff} - {booking.track_code}</div></div></div><div ref={scrollRef} style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8, marginTop: 12, maxHeight: 420 }}>{msgs.map((m) => (<div key={m.id} style={{ alignSelf: m.sender === me ? "flex-end" : "flex-start", background: m.sender === me ? GRADIENT_SOFT : "white", color: m.sender === me ? "white" : DARK, padding: "10px 14px", borderRadius: 16, maxWidth: "85%", fontSize: 15, lineHeight: 1.4 }}>{m.type === "image" ? <img src={m.text} alt="photo" style={{ maxWidth: "100%", borderRadius: 12 }} /> : m.type === "location" ? <a href={m.text} target="_blank" rel="noreferrer" style={{ color: m.sender === me ? "white" : DARK }}>📍 Voir ma position</a> : m.text}<div style={{ fontSize: 10, opacity: 0.6, marginTop: 4 }}>{new Date(m.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div></div>))}</div><div style={{ display: "flex", gap: 8, marginTop: 12, alignItems: "center" }}><button onClick={() => fileRef.current?.click()} style={{ width: 48, height: 48, borderRadius: 99, border: "none", background: "white", fontSize: 20 }}>📷</button><input type="file" ref={fileRef} accept="image/*" style={{ display: "none" }} onChange={(e) => setImageFile(e.target.files[0])} /><button onClick={sendLocation} style={{ width: 48, height: 48, borderRadius: 99, border: "none", background: "white", fontSize: 20 }}>📍</button><input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") send(); }} placeholder="Ecris..." style={{ flex: 1, padding: 14, borderRadius: 99, border: "1.5px solid #A8D5DE", outline: "none" }} /><button onClick={send} style={{ width: 48, height: 48, borderRadius: 99, border: "none", background: GRADIENT_SOFT, color: "white", fontSize: 20 }}>➤</button></div>{imageFile && <div style={{ marginTop: 8, fontSize: 13 }}>Photo selectionnee - Appuie sur Envoyer</div>}{loc && <div style={{ marginTop: 8, fontSize: 13 }}>Position prete - Appuie sur Envoyer</div>}</div>);
}

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [mode, setMode] = useState("client");
  const [lang, setLang] = useState("fr");
  const t = LANGS[lang] || LANGS.fr;
  const [screen, setScreen] = useState("home");
  const [pickup, setPickup] = useState("Tamraght");
  const [dropoff, setDropoff] = useState("Taghazout");
  const [selectedCar, setSelectedCar] = useState("Standard - 4 places");
  const [passengers, setPassengers] = useState(2);
  const [travelDate, setTravelDate] = useState(new Date().toISOString().slice(0, 10));
  const [travelTime, setTravelTime] = useState("10:00");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [showCountry, setShowCountry] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [bookingStep, setBookingStep] = useState(1);
  const [showMenu, setShowMenu] = useState(false);
  const [showBot, setShowBot] = useState(false);
  const [showPolicyModal, setShowPolicyModal] = useState(false);
  const [pendingPrice, setPendingPrice] = useState(0);
  const [myBooking, setMyBooking] = useState(null);
  const [trackCode, setTrackCode] = useState("");
  const [trackResult, setTrackResult] = useState(null);
  const [driverBookings, setDriverBookings] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [driverProfile, setDriverProfile] = useState(null);
  const [showDriverRegister, setShowDriverRegister] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatBooking, setChatBooking] = useState(null);
  const [chatMe, setChatMe] = useState("client");
  const [rating, setRating] = useState(5);
  const [ratingComment, setRatingComment] = useState("");
  const [points, setPoints] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelBooking, setCancelBooking] = useState(null);
  const [cancelReason, setCancelReason] = useState("");
  const [showPriceDetail, setShowPriceDetail] = useState(false);
  const [driverStatus, setDriverStatus] = useState("offline");
  const [showBotTip, setShowBotTip] = useState(true);
  const [showLegal, setShowLegal] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [inviteLink, setInviteLink] = useState("");
  const [showSupport, setShowSupport] = useState(false);
  const basePrice = getPrice(pickup, dropoff);
  const extra = getVehicleExtra(selectedCar);
  const priceBeforeCoupon = basePrice + extra;
  const currentPrice = applyCoupon(coupon, priceBeforeCoupon);
  const tripInfo = getTripInfo(pickup, dropoff);
  useEffect(() => { const tt = setTimeout(() => setShowSplash(false), 3000); return () => clearTimeout(tt); }, []);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("go_my_booking") || "null");
      if (saved) setMyBooking(saved);
      const savedPhone = localStorage.getItem("go_my_phone");
      if (savedPhone) setPhone(savedPhone.replace("+212", ""));
      const savedName = localStorage.getItem("go_my_name");
      if (savedName) setName(savedName);
      const savedDriver = JSON.parse(localStorage.getItem("go_driver_profile") || "null");
      if (savedDriver) setDriverProfile(savedDriver);
    } catch (e) { }
  }, []);
  useEffect(() => { if (myBooking) localStorage.setItem("go_my_booking", JSON.stringify(myBooking)); }, [myBooking]);
  useEffect(() => {
    const fetchDrivers = async () => { const { data } = await supabase.from("drivers").select("*").order("created_at", { ascending: false }); if (data) setDrivers(data); };
    fetchDrivers();
  }, []);
  useEffect(() => {
    const fetchBookings = async () => { const { data } = await supabase.from("customer_bookings").select("*").order("created_at", { ascending: false }); if (data) setDriverBookings(data); };
    fetchBookings();
    const ch = supabase.channel("bookings-all")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "customer_bookings" }, (payload) => {
        const nb = payload.new;
        setDriverBookings((prev) => [nb, ...prev]);
        try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) { }
      })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "customer_bookings" }, (payload) => {
        const ub = payload.new;
        setDriverBookings((prev) => prev.map((b) => b.id === ub.id ? ub : b));
        if (myBooking && myBooking.id === ub.id) setMyBooking(ub);
      })
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [myBooking?.id]);
  const handleBotBook = (from, to, mem) => {
    if (from) setPickup(from);
    if (to) setDropoff(to);
    if (mem?.date) setTravelDate(mem.date);
    if (mem?.time) setTravelTime(mem.time);
    if (mem?.passengers) setPassengers(mem.passengers);
    if (mem?.car) setSelectedCar(mem.car);
    if (mem?.name) setName(mem.name);
    if (mem?.phone) setPhone(mem.phone);
    if (mem?.code) setTrackCode(mem.code);
    setBookingStep(2); setShowBot(false); setMode("client");
    setTimeout(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, 400);
  };
  const handleReserve = () => {
    if (!name.trim()) return alert(t.enterName);
    if (!phone.trim() || phone.replace(/\D/g, "").length < 9) return alert(t.enterPhone);
    if (pickup === dropoff) return alert(t.sameCity);
    setPendingPrice(currentPrice);
    setShowPolicyModal(true);
  };
  const confirmBookAfterPolicy = async () => {
    setShowPolicyModal(false);
    const code = "GO-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    const fp = cleanPhone(country.code, phone);
    const { data, error } = await supabase.from("customer_bookings").insert([{ pickup, dropoff, name, phone: fp, vehicle: selectedCar, travel_date: travelDate, travel_time: travelTime, passengers: Number(Math.min(8, passengers)), price: currentPrice, status: "Pending", track_code: code, pay_method: "cash", address: window._lastBotMem?.address || "", flight: window._lastBotMem?.flight || "", luggage: window._lastBotMem?.luggage || 0, note: window._lastBotMem?.note || "", return_type: "Aller", return_date: null }]).select().single();
    if (error) return alert(error.message);
    await supabase.from("messages").insert([{ booking_id: data.id, sender: "bot", text: "GO TRANSFER - Votre reservation est confirmee - Code : " + code + " - De " + pickup + " vers " + dropoff + " - Le " + travelDate + " a " + travelTime + " - Prix " + currentPrice + " DH", type: "text" }]);
    setMyBooking(data);
    setTrackCode(code);
    setTrackResult(data);
    setPoints((p) => p + 10);
    localStorage.setItem("go_my_phone", fp);
    localStorage.setItem("go_my_name", name);
    alert(t.booked + " - Code : " + code);
    setBookingStep(3);
    setScreen("track");
  };
  const handleTrack = async () => {
    const code = trackCode.trim().toUpperCase();
    if (!code) return alert(t.enterCode);
    const { data, error } = await supabase.from("customer_bookings").select("*").eq("track_code", code).order("created_at", { ascending: false }).limit(1).single();
    if (error || !data) return alert(t.notFound);
    setTrackResult(data);
    setMyBooking(data);
  };
  const handleCancel = async () => {
    if (!cancelBooking) return;
    const { error } = await supabase.from("customer_bookings").update({ status: "Cancelled", cancel_reason: cancelReason }).eq("id", cancelBooking.id);
    if (error) return alert(error.message);
    setShowCancelModal(false);
    setCancelBooking(null);
    setCancelReason("");
    alert("Reservation annulee");
  };
  const handleAccept = async (b) => {
    if (!driverProfile) return alert("Inscris toi comme chauffeur d abord");
    const { error } = await supabase.from("customer_bookings").update({ status: "Accepted", driver_id: driverProfile.id, driver_name: driverProfile.name, driver_phone: driverProfile.phone }).eq("id", b.id);
    if (error) return alert(error.message);
    setMyBooking((prev) => prev && prev.id === b.id ? { ...prev, status: "Accepted", driver_id: driverProfile.id, driver_name: driverProfile.name, driver_phone: driverProfile.phone } : prev);
  };
  const handleDriverOnline = async () => {
    if (!driverProfile) return;
    const newStatus = driverStatus === "online" ? "offline" : "online";
    setDriverStatus(newStatus);
    await supabase.from("drivers").update({ is_online: newStatus === "online" }).eq("id", driverProfile.id);
    setDriverProfile((prev) => ({ ...prev, is_online: newStatus === "online" }));
    localStorage.setItem("go_driver_profile", JSON.stringify({ ...driverProfile, is_online: newStatus === "online" }));
  };
  const handleRate = async () => {
    if (!myBooking) return;
    await supabase.from("customer_bookings").update({ rating: rating, rating_comment: ratingComment }).eq("id", myBooking.id);
    alert("Merci pour votre avis");
  };
  const handleInvite = () => {
    const link = window.location.origin + "/?ref=" + encodeURIComponent(name || "GO");
    setInviteLink(link);
    setShowInvite(true);
  };
  const openChat = (booking, me) => { setChatBooking(booking); setChatMe(me); setShowChat(true); };
  const renderStars = () => { return (<div style={{ display: "flex", gap: 4 }}>{[1, 2, 3, 4, 5].map((i) => (<button key={i} onClick={() => setRating(i)} style={{ background: "none", border: "none", fontSize: 28, cursor: "pointer" }}>{i <= rating ? "⭐" : "☆"}</button>))}</div>); };
  if (showSplash) return <SplashScreen />;
  if (showLegal) return (<div style={{ maxWidth: 760, margin: "0 auto", padding: 20, lineHeight: 1.8, background: BG, minHeight: "100vh", color: DARK, fontSize: 16 }}><button onClick={() => setShowLegal(false)} style={{ background: GRADIENT_SOFT, color: "white", border: "none", padding: "12px 20px", borderRadius: 99, fontWeight: 800 }}>Retour</button><div style={{ margin: "20px 0", display: "flex", alignItems: "center", gap: 14 }}><GSmall size={64} /><div><h1 style={{ margin: 0, fontSize: 28, color: DARK }}>GO TRANSFER</h1><div style={{ color: "#888", fontSize: 14 }}>Votre Voyage Notre Priorite - Agadir</div></div></div><div style={{ background: "#fff", borderRadius: 20, padding: 20, border: "1px solid #A8D5DE" }}><h2 style={{ color: DARK, borderBottom: "2px solid #3A9AA8", paddingBottom: 8 }}>Mentions Legales</h2><p><b>Editeur :</b> GO TRANSFER<br /><b>Responsable :</b> Ayoub Lamoiden<br /><b>Adresse :</b> Agadir 80000 Maroc<br /><b>Email :</b> ayoublamoidensupport@gmail.com<br /><b>Telephone / WhatsApp :</b> +212 695 205007<br /><b>Zone :</b> Agadir - Aourir - Tamraght - Taghazout - Imsouane - Marrakech - Aeroport Agadir</p></div><p style={{ color: "#888", fontSize: 13, textAlign: "center", marginTop: 16 }}>© 2026 GO TRANSFER - Tous droits reserves.</p></div>);
  if (showDriverRegister) return <DriverRegister onBack={() => setShowDriverRegister(false)} onSaved={(d) => { setDriverProfile(d); localStorage.setItem("go_driver_profile", JSON.stringify(d)); setShowDriverRegister(false); alert("Inscription envoyee - En attente validation"); }} />;
  if (showChat && chatBooking) return <ChatBox booking={chatBooking} lang={lang} me={chatMe} onBack={() => setShowChat(false)} clientName={chatBooking.name} driverName={chatBooking.driver_name} />;
  return (<div style={{ background: "#D8D2C4", minHeight: "100vh", paddingBottom: 120, fontFamily: "system-ui", position: "relative", overflow: "hidden" }}>
    <div style={{ background: "linear-gradient(180deg,#1F4A4A,#3A9AA8)", height: 190, borderBottomLeftRadius: 36, borderBottomRightRadius: 36, position: "absolute", top: 0, left: 0, right: 0, zIndex: 0 }} />
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", position: "relative", zIndex: 1 }}>
      <button onClick={() => setShowMenu(true)} style={{ background: "rgba(255,255,255,0.9)", border: "none", borderRadius: 99, width: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center" }}><Hamburger /></button>
      <div style={{ background: "rgba(255,255,255,0.9)", borderRadius: 999, padding: "6px 10px", display: "flex", alignItems: "center", gap: 6 }}><GLogo size={42} showCamel={true} /></div>
      <div style={{ width: 52, height: 52 }} />
    </div>
    {screen === "home" && mode === "client" && (<div style={{ padding: "0 16px", position: "relative", zIndex: 1 }}>
      <div style={{ background: "white", borderRadius: 28, padding: 4, border: "3px solid #A8D5DE", position: "relative", overflow: "hidden" }}>
        <div style={{ background: "linear-gradient(135deg,#A8D5DE22,#3A9AA822)", borderRadius: 24, padding: 16, textAlign: "center" }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: DARK }}>{t.title}</div>
          <div style={{ color: "#666", fontSize: 14, marginTop: 4 }}>{t.subtitle}</div>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}><button onClick={() => { setBookingStep(1); setScreen("home"); }} style={{ flex: 1, background: GRADIENT_SOFT, color: "white", border: "none", padding: 12, borderRadius: 999, fontWeight: 800 }}>{t.bookNow}</button><button onClick={() => setScreen("track")} style={{ flex: 1, background: "white", border: "1.5px solid #3A9AA8", color: DARK, padding: 12, borderRadius: 999, fontWeight: 800 }}>{t.track}</button></div>
        </div>
      </div>
      {bookingStep === 1 && (<div style={CARD}>
        <div style={{ fontWeight: 900, fontSize: 20, color: DARK, marginBottom: 12 }}>1 - {t.from} → {t.to}</div>
        <label style={LABEL_NEW}>{t.from}</label>
        <select value={pickup} onChange={(e) => setPickup(e.target.value)} style={INPUT_NEW}>{DESTINATIONS.map((d) => <option key={d}>{d}</option>)}</select>
        <div style={{ textAlign: "center", margin: "10px 0" }}><button onClick={() => { const a = pickup; setPickup(dropoff); setDropoff(a); }} style={{ background: "white", border: "1.5px solid #3A9AA8", width: 44, height: 44, borderRadius: 99, fontSize: 20 }}>⇅</button></div>
        <label style={LABEL_NEW}>{t.to}</label>
        <select value={dropoff} onChange={(e) => setDropoff(e.target.value)} style={INPUT_NEW}>{DESTINATIONS.map((d) => <option key={d}>{d}</option>)}</select>
        <div style={{ display: "flex", gap: 10, marginTop: 14 }}><div style={{ flex: 1 }}><label style={LABEL_NEW}>{t.date}</label><input type="date" value={travelDate} onChange={(e) => setTravelDate(e.target.value)} style={INPUT_NEW} /></div><div style={{ flex: 1 }}><label style={LABEL_NEW}>{t.time}</label><input type="time" value={travelTime} onChange={(e) => setTravelTime(e.target.value)} style={INPUT_NEW} /></div></div>
        <div style={{ display: "flex", gap: 10, marginTop: 14 }}><div style={{ flex: 1 }}><label style={LABEL_NEW}>{t.passengers}</label><div style={{ display: "flex", alignItems: "center", gap: 10 }}><button onClick={() => setPassengers(Math.max(1, passengers - 1))} style={{ width: 44, height: 44, borderRadius: 99, border: "1px solid #A8D5DE", background: "white", fontSize: 22 }}>-</button><b style={{ fontSize: 20 }}>{passengers}</b><button onClick={() => setPassengers(Math.min(8, passengers + 1))} style={{ width: 44, height: 44, borderRadius: 99, border: "1px solid #A8D5DE", background: "white", fontSize: 22 }}>+</button></div></div><div style={{ flex: 1 }}><label style={LABEL_NEW}>{t.vehicle}</label><select value={selectedCar} onChange={(e) => setSelectedCar(e.target.value)} style={INPUT_NEW}><option>Standard - 4 places</option><option>Confort - 4 places</option><option>Van - 7 places</option></select></div></div>
        <div style={{ background: "#D8D2C4", borderRadius: 16, padding: 14, marginTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}><div><div style={{ fontSize: 13, color: "#666" }}>{tripInfo.dist} - {tripInfo.dur}</div><div style={{ fontWeight: 900, fontSize: 22, color: DARK }}>{currentPrice} DH</div></div><button onClick={() => setShowPriceDetail(!showPriceDetail)} style={{ background: "white", border: "1px solid #3A9AA8", padding: "8px 12px", borderRadius: 99, fontSize: 12, fontWeight: 800 }}>{showPriceDetail ? "Masquer" : "Detail prix"}</button></div>
        {showPriceDetail && (<div style={{ background: "white", borderRadius: 14, padding: 12, marginTop: 8, fontSize: 13, color: "#666" }}>Base {basePrice} DH + Vehicule {extra} DH = <b style={{ color: DARK }}>{currentPrice} DH</b><br />Attente 30 min gratuite - Apres 50 DH / 30 min</div>)}
        <input placeholder="Coupon - Ex GO10" value={coupon} onChange={(e) => setCoupon(e.target.value)} style={{ ...INPUT_NEW, marginTop: 12 }} />
        <button onClick={() => setBookingStep(2)} style={{ ...BLACK_BTN, marginTop: 14 }}>{t.continue}</button>
      </div>)}
      {bookingStep === 2 && (<div style={CARD}>
        <div style={{ fontWeight: 900, fontSize: 20, color: DARK, marginBottom: 4 }}>2 - {t.details}</div>
        <div style={{ color: "#666", fontSize: 14, marginBottom: 14 }}>{pickup} → {dropoff} - {travelDate} {travelTime} - {currentPrice} DH</div>
        <label style={LABEL_NEW}>{t.name}</label><input placeholder="Ayoub" value={name} onChange={(e) => setName(e.target.value)} style={INPUT_NEW} />
        <label style={{ ...LABEL_NEW, marginTop: 12 }}>{t.phone}</label>
        <div style={{ display: "flex", gap: 8 }}><button onClick={() => setShowCountry(!showCountry)} style={{ ...INPUT_NEW, width: 110, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>{country.flag} {country.code} ▾</button><input placeholder="0612345678" value={phone} onChange={(e) => setPhone(e.target.value)} style={INPUT_NEW} /></div>
        {showCountry && (<div style={{ background: "white", border: "1px solid #A8D5DE", borderRadius: 14, marginTop: 8, overflow: "hidden" }}>{COUNTRIES.map((c) => (<button key={c.code} onClick={() => { setCountry(c); setShowCountry(false); }} style={{ display: "block", width: "100%", padding: 12, background: "transparent", border: "none", textAlign: "left", fontSize: 16 }}>{c.flag} {c.name} {c.code}</button>))}</div>)}
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}><button onClick={() => setBookingStep(1)} style={{ flex: 1, background: "white", border: "1.5px solid #A8D5DE", padding: 16, borderRadius: 16, fontWeight: 800 }}>{t.back}</button><button onClick={handleReserve} style={{ flex: 2, ...BLACK_BTN }}>{t.reserve} - {currentPrice} DH</button></div>
        <div style={{ textAlign: "center", fontSize: 12, color: "#888", marginTop: 10 }}>Paiement Cash a bord - Annulation gratuite jusqu a 60 min avant</div>
      </div>)}
      {bookingStep === 3 && myBooking && (<div style={{ ...CARD, textAlign: "center" }}>
        <div style={{ fontSize: 48 }}>✅</div><div style={{ fontWeight: 900, fontSize: 22, color: DARK }}>{t.booked}</div>
        <div style={{ background: "#D8D2C4", borderRadius: 16, padding: 16, marginTop: 12 }}><div style={{ fontSize: 13, color: "#666" }}>Code de suivi</div><div style={{ fontSize: 32, fontWeight: 900, letterSpacing: 2, color: DARK }}>{myBooking.track_code}</div><div style={{ fontSize: 14, marginTop: 6 }}>{myBooking.pickup} → {myBooking.dropoff}</div><div style={{ fontSize: 13, color: "#666" }}>{myBooking.travel_date} {myBooking.travel_time} - {myBooking.price} DH</div></div>
        <button onClick={() => copyToClipboard(myBooking.track_code, setCopied)} style={{ ...BLACK_BTN, marginTop: 12 }}>{copied ? "Copie !" : "Copier le code"}</button>
        <button onClick={() => { setScreen("track"); setTrackCode(myBooking.track_code); setTrackResult(myBooking); }} style={{ width: "100%", background: "white", border: "1.5px solid #3A9AA8", padding: 16, borderRadius: 16, fontWeight: 800, marginTop: 10 }}>{t.track}</button>
        <button onClick={() => openChat(myBooking, "client")} style={{ width: "100%", background: "white", border: "1.5px solid #3A9AA8", padding: 16, borderRadius: 16, fontWeight: 800, marginTop: 10 }}>Chat avec chauffeur</button>
      </div>)}
    </div>)}
    {screen === "track" && (<div style={{ padding: "0 16px", position: "relative", zIndex: 1 }}>
      <div style={CARD}>
        <div style={{ fontWeight: 900, fontSize: 20, color: DARK }}>{t.track}</div>
        <input placeholder="GO-XXXXX" value={trackCode} onChange={(e) => setTrackCode(e.target.value)} style={{ ...INPUT_NEW, marginTop: 12, textTransform: "uppercase" }} />
        <button onClick={handleTrack} style={{ ...BLACK_BTN, marginTop: 12 }}>{t.search}</button>
        {trackResult && (<div style={{ marginTop: 16, background: "#D8D2C4", borderRadius: 16, padding: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}><b>{trackResult.pickup} → {trackResult.dropoff}</b><b style={{ color: DARK }}>{trackResult.price} DH</b></div>
          <div style={{ fontSize: 13, color: "#666", marginTop: 6 }}>{trackResult.travel_date} {trackResult.travel_time} - {trackResult.passengers} pers - {trackResult.vehicle}</div>
          <div style={{ marginTop: 10, padding: "8px 12px", borderRadius: 99, background: trackResult.status === "Accepted" ? "#D1FAE5" : trackResult.status === "Pending" ? "#FEF3C7" : "#FEE2E2", display: "inline-block", fontWeight: 800, fontSize: 13 }}>{trackResult.status}</div>
          {trackResult.driver_name && (<div style={{ marginTop: 10 }}><b>Chauffeur : {trackResult.driver_name}</b><div style={{ fontSize: 13, color: "#666" }}>{trackResult.driver_phone}</div></div>)}
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}><button onClick={() => openChat(trackResult, "client")} style={{ flex: 1, background: GRADIENT_SOFT, color: "white", border: "none", padding: 12, borderRadius: 99, fontWeight: 800 }}>Chat</button><button onClick={() => { setCancelBooking(trackResult); setShowCancelModal(true); }} style={{ flex: 1, background: "white", border: "1px solid #EF4444", color: "#EF4444", padding: 12, borderRadius: 99, fontWeight: 800 }}>Annuler</button></div>
          <div style={{ marginTop: 16 }}><div style={{ fontWeight: 800, marginBottom: 8 }}>Laisser un avis</div>{renderStars()}<input placeholder="Commentaire..." value={ratingComment} onChange={(e) => setRatingComment(e.target.value)} style={{ ...INPUT_NEW, marginTop: 8 }} /><button onClick={handleRate} style={{ ...BLACK_BTN, marginTop: 10 }}>Envoyer avis</button></div>
        </div>)}
      </div>
    </div>)}
    {screen === "driver" && (<div style={{ padding: "0 16px", position: "relative", zIndex: 1 }}>
      {!driverProfile ? (<div style={CARD}><h2 style={{ color: DARK, margin: 0 }}>Espace Chauffeur</h2><p style={{ color: "#666" }}>Rejoins GO TRANSFER - Gagne avec chaque course - Commission 15%</p><button onClick={() => setShowDriverRegister(true)} style={BLACK_BTN}>S inscrire comme chauffeur</button><button onClick={() => setScreen("driverMap")} style={{ width: "100%", background: "white", border: "1.5px solid #3A9AA8", padding: 16, borderRadius: 16, fontWeight: 800, marginTop: 10 }}>Voir la carte</button></div>) : (<div style={CARD}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><div><b style={{ fontSize: 20 }}>{driverProfile.name}</b><div style={{ color: "#666", fontSize: 13 }}>{driverProfile.vehicle} - {driverProfile.plate}</div></div><button onClick={handleDriverOnline} style={{ background: driverStatus === "online" ? "#22C55E" : "#EF4444", color: "white", border: "none", padding: "10px 18px", borderRadius: 99, fontWeight: 800 }}>{driverStatus === "online" ? "Online" : "Offline"}</button></div><button onClick={() => setScreen("driverMap")} style={{ ...BLACK_BTN, marginTop: 14 }}>Carte Live</button></div>)}
      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>{driverBookings.filter((b) => b.status === "Pending" || b.driver_id === driverProfile?.id).map((b) => (<div key={b.id} style={CARD}><div style={{ display: "flex", justifyContent: "space-between" }}><b>{b.pickup} → {b.dropoff}</b><b style={{ color: DARK }}>{b.price} DH</b></div><div style={{ fontSize: 13, color: "#666", marginTop: 6 }}>{b.travel_date} {b.travel_time} - {b.name} - {b.phone} - Code {b.track_code}</div><div style={{ fontSize: 12, color: "#888" }}>Net chauffeur : {Math.round(b.price * 0.85)} DH - Commission {Math.round(b.price * 0.15)} DH</div>{b.status === "Pending" && driverProfile && (<button onClick={() => handleAccept(b)} style={{ ...BLACK_BTN, marginTop: 12 }}>Accepter - {Math.round(b.price * 0.85)} DH Net</button>)} {b.status !== "Pending" && (<div style={{ display: "flex", gap: 8, marginTop: 12 }}><button onClick={() => openChat(b, "driver")} style={{ flex: 1, background: GRADIENT_SOFT, color: "white", border: "none", padding: 12, borderRadius: 99, fontWeight: 800 }}>Chat Client</button><a href={"tel:" + b.phone} style={{ flex: 1, background: "white", border: "1.5px solid #3A9AA8", padding: 12, borderRadius: 99, fontWeight: 800, textAlign: "center", textDecoration: "none", color: DARK }}>Appeler</a></div>)}</div>))}</div>
    </div>)}
    {screen === "driverMap" && <DriverMapPage bookings={driverBookings} drivers={drivers} />}
    <div style={{ padding: "16px", display: "flex", gap: 12, position: "relative", zIndex: 1 }}>
      <a href={"mailto:" + SUPPORT_EMAIL + "?subject=GO TRANSFER - Support"} style={{ flex: 1, background: "white", borderRadius: 20, padding: 18, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 20px rgba(0,0,0,0.12)", textDecoration: "none" }}><GmailIcon size={42} /></a>
      <a href={SUPPORT_WHATSAPP} target="_blank" rel="noreferrer" style={{ flex: 1, background: "#25D366", borderRadius: 20, padding: 18, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 20px rgba(37,211,102,0.35)", textDecoration: "none" }}><WhatsAppIcon size={42} /></a>
    </div>
    <button onClick={() => setShowBot(!showBot)} style={{ position: "fixed", bottom: 88, right: 14, zIndex: 9990, background: "transparent", border: "none", padding: 0, cursor: "pointer" }}>
      <CarBot size={68} animated={true} />
      {showBotTip && (<div style={{ position: "absolute", bottom: 72, right: 0, background: "white", color: DARK, padding: "8px 12px", borderRadius: 14, fontSize: 12, fontWeight: 800, whiteSpace: "nowrap", boxShadow: "0 6px 20px rgba(0,0,0,0.2)" }}>Besoin d aide ? Parle a GO BOT 🚗<button onClick={(e) => { e.stopPropagation(); setShowBotTip(false); }} style={{ background: "none", border: "none", marginLeft: 6, fontWeight: 900 }}>X</button></div>)}
    </button>
    <div style={BOTTOM_NAV}>
      <button onClick={() => { setMode("client"); setScreen("home"); }} style={{ flex: 1, background: mode === "client" && screen === "home" ? "white" : "transparent", border: "none", padding: 12, borderRadius: 99, fontWeight: 800, color: mode === "client" && screen === "home" ? DARK : "white" }}>🏠 Accueil</button>
      <button onClick={() => { setMode("client"); setScreen("track"); }} style={{ flex: 1, background: mode === "client" && screen === "track" ? "white" : "transparent", border: "none", padding: 12, borderRadius: 99, fontWeight: 800, color: mode === "client" && screen === "track" ? DARK : "white" }}>🔍 Suivre</button>
      <button onClick={() => { setMode("driver"); setScreen("driver"); }} style={{ flex: 1, background: mode === "driver" ? "white" : "transparent", border: "none", padding: 12, borderRadius: 99, fontWeight: 800, color: mode === "driver" ? DARK : "white" }}>🚖 Driver</button>
    </div>
    {showMenu && (<div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 10000 }} onClick={() => setShowMenu(false)}><div style={{ background: GRADIENT_G, width: "85%", maxWidth: 360, height: "100%", padding: 20, color: "white", overflowY: "auto" }} onClick={(e) => e.stopPropagation()}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><GLogo size={48} showCamel={true} /><button onClick={() => setShowMenu(false)} style={{ background: "rgba(255,255,255,0.85)", color: DARK, border: "none", width: 36, height: 36, borderRadius: 99, fontWeight: 900 }}>X</button></div><div style={{ background: "rgba(255,255,255,0.85)", borderRadius: 20, padding: 16, marginTop: 18, color: DARK }}><div style={{ fontWeight: 700, marginBottom: 10 }}>{t.settingsMode}: {mode === "client" ? t.client : t.driver}</div><button onClick={() => { setMode(mode === "client" ? "driver" : "client"); setScreen(mode === "client" ? "driver" : "home"); setShowMenu(false); }} style={{ width: "100%", padding: 14, borderRadius: 14, border: "none", background: "white", color: DARK, fontWeight: 800 }}>{mode === "client" ? t.settingsDriver : t.settingsClient}</button><div style={{ fontWeight: 700, marginTop: 16, marginBottom: 10 }}>{t.settingsLang}</div>{LANG_LIST.map((l) => <button key={l.code} onClick={() => setLang(l.code)} style={{ display: "flex", width: "100%", alignItems: "center", gap: 10, padding: "12px 6px", background: "transparent", border: "none", color: DARK, fontSize: 18 }}><Flag code={l.code} />{l.label}{lang === l.code && <span style={{ marginLeft: "auto" }}>✓</span>}</button>)}<button onClick={() => { setShowMenu(false); setShowLegal(true); }} style={{ display: "flex", width: "100%", padding: "12px 6px", background: "transparent", border: "none", color: DARK, fontSize: 18 }}>{t.settingsLegal}</button></div><div style={{ background: "rgba(255,255,255,0.85)", borderRadius: 20, padding: 16, marginTop: 12, color: DARK }}>{t.settingsPoints} : <b>{points} pts</b></div><div style={{ background: "rgba(255,255,255,0.85)", borderRadius: 20, padding: 16, marginTop: 12, display: "flex", flexDirection: "column" }}><button onClick={() => { setShowMenu(false); setShowSupport(true); }} style={{ padding: "12px 6px", background: "transparent", border: "none", color: DARK, fontSize: 18, textAlign: "left", display: "flex", alignItems: "center", gap: 10 }}><WhatsAppIcon size={24} /></button><button onClick={() => { setShowMenu(false); handleInvite(); }} style={{ padding: "12px 6px", background: "transparent", border: "none", color: DARK, fontSize: 18, textAlign: "left" }}>{t.settingsInvite}</button><button onClick={() => { if (window.confirm(t.settingsDelete + " ?")) { localStorage.clear(); setMyBooking(null); setShowMenu(false); alert("Compte supprime"); } }} style={{ padding: "12px 6px", background: "transparent", border: "none", color: "#9D4A6B", fontSize: 18, textAlign: "left" }}>{t.settingsDelete}</button></div></div></div>)}
    {showBot && <BotChat open={showBot} onClose={() => setShowBot(false)} lang={lang} setLang={setLang} onBookVoice={handleBotBook} />}
    {showPolicyModal && (<div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 10000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}><div style={{ background: "white", borderRadius: 24, padding: 20, width: "100%", maxWidth: 380 }}><h3 style={{ color: DARK, margin: 0 }}>Conditions</h3><p style={{ color: "#666", fontSize: 14, lineHeight: 1.6 }}>Prix fixe {pendingPrice} DH - Cash a bord<br />Annulation gratuite jusqu a 60 min avant<br />Attente 30 min gratuite - Apres 50 DH / 30 min<br />Chat reste visible jusqu a la fin du voyage</p><div style={{ display: "flex", gap: 8 }}><button onClick={() => setShowPolicyModal(false)} style={{ flex: 1, background: "white", border: "1px solid #A8D5DE", padding: 14, borderRadius: 14, fontWeight: 800 }}>Annuler</button><button onClick={confirmBookAfterPolicy} style={{ flex: 1, ...BLACK_BTN }}>J accepte - Reserver</button></div></div></div>)}
    {showSupport && (<div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 10000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={() => setShowSupport(false)}><div style={{ background: "white", borderRadius: 24, padding: 20, width: "100%", maxWidth: 340, display: "flex", flexDirection: "column", gap: 12 }} onClick={(e) => e.stopPropagation()}><a href={"mailto:" + SUPPORT_EMAIL} style={{ background: "#EA4335", color: "white", padding: 16, borderRadius: 16, fontWeight: 800, textAlign: "center", textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}><GmailIcon size={28} /> Gmail</a><a href={SUPPORT_WHATSAPP} target="_blank" rel="noreferrer" style={{ background: "#25D366", color: "white", padding: 16, borderRadius: 16, fontWeight: 800, textAlign: "center", textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}><WhatsAppIcon size={28} /> WhatsApp</a><button onClick={() => setShowSupport(false)} style={{ background: "white", border: "1px solid #A8D5DE", padding: 14, borderRadius: 16, fontWeight: 800 }}>Fermer</button></div></div>)}
    {showInvite && (<div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 10000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}><div style={{ background: "white", borderRadius: 24, padding: 20, width: "100%", maxWidth: 340 }}><h3 style={{ color: DARK }}>Inviter un ami</h3><div style={{ background: "#D8D2C4", padding: 12, borderRadius: 12, wordBreak: "break-all", fontSize: 13 }}>{inviteLink}</div><button onClick={() => copyToClipboard(inviteLink, setCopied)} style={{ ...BLACK_BTN, marginTop: 12 }}>{copied ? "Copie !" : "Copier le lien"}</button><button onClick={() => setShowInvite(false)} style={{ width: "100%", background: "white", border: "1px solid #A8D5DE", padding: 14, borderRadius: 16, fontWeight: 800, marginTop: 10 }}>Fermer</button></div></div>)}
    {showCancelModal && (<div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 10000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}><div style={{ background: "white", borderRadius: 24, padding: 20, width: "100%", maxWidth: 340 }}><h3 style={{ color: DARK }}>Annuler la reservation</h3><input placeholder="Raison..." value={cancelReason} onChange={(e) => setCancelReason(e.target.value)} style={INPUT_NEW} /><div style={{ display: "flex", gap: 8, marginTop: 12 }}><button onClick={() => setShowCancelModal(false)} style={{ flex: 1, background: "white", border: "1px solid #A8D5DE", padding: 14, borderRadius: 14, fontWeight: 800 }}>Non</button><button onClick={handleCancel} style={{ flex: 1, background: "#EF4444", color: "white", border: "none", padding: 14, borderRadius: 14, fontWeight: 800 }}>Oui Annuler</button></div></div></div>)}
  </div>);
}

const LANGS = {
  fr: { title: "GO TRANSFER", subtitle: "Votre Voyage Notre Priorite - Agadir", bookNow: "Reserver", track: "Suivre", from: "Depart", to: "Destination", date: "Date", time: "Heure", passengers: "Passagers", vehicle: "Vehicule", continue: "Continuer", details: "Details", name: "Nom", phone: "Telephone", back: "Retour", reserve: "Reserver", booked: "Reservation Confirmee", search: "Rechercher", enterName: "Entre ton nom", enterPhone: "Entre ton numero", sameCity: "Depart et destination identiques", noOrder: "Aucune commande", enterCode: "Entre ton code", notFound: "Reservation introuvable", client: "Client", driver: "Chauffeur", settingsMode: "Mode", settingsDriver: "Passer Chauffeur", settingsClient: "Passer Client", settingsLang: "Langue", settingsLegal: "Mentions Legales", settingsPoints: "Points", settingsNotif: "Notifications", settingsInstall: "Installer l App", settingsInvite: "Inviter un ami", settingsDelete: "Supprimer mon compte" },
  ar: { title: "GO TRANSFER", subtitle: "رحلتك أولويتنا - أكادير", bookNow: "احجز", track: "تتبع", from: "منين", to: "فين", date: "النهار", time: "الوقت", passengers: "الناس", vehicle: "الطوموبيل", continue: "كمل", details: "المعلومات", name: "السمية", phone: "النمرة", back: "رجع", reserve: "احجز", booked: "الحجز تأكد", search: "قلب", enterName: "كتب سميتك", enterPhone: "كتب نمرتك", sameCity: "نفس المدينة", noOrder: "ماكاين والو", enterCode: "كتب الكود", notFound: "ماكاين حجز", client: "زبون", driver: "سائق", settingsMode: "الوضع", settingsDriver: "ولي سائق", settingsClient: "ولي زبون", settingsLang: "اللغة", settingsLegal: "القانون", settingsPoints: "النقط", settingsNotif: "الاشعارات", settingsInstall: "نزل التطبيق", settingsInvite: "عرض صاحبك", settingsDelete: "مسح الحساب" },
  en: { title: "GO TRANSFER", subtitle: "Your Trip Our Priority - Agadir", bookNow: "Book Now", track: "Track", from: "From", to: "To", date: "Date", time: "Time", passengers: "Passengers", vehicle: "Vehicle", continue: "Continue", details: "Details", name: "Name", phone: "Phone", back: "Back", reserve: "Reserve", booked: "Booking Confirmed", search: "Search", enterName: "Enter your name", enterPhone: "Enter your number", sameCity: "Same city", noOrder: "No order", enterCode: "Enter your code", notFound: "Booking not found", client: "Client", driver: "Driver", settingsMode: "Mode", settingsDriver: "Switch Driver", settingsClient: "Switch Client", settingsLang: "Language", settingsLegal: "Legal", settingsPoints: "Points", settingsNotif: "Notifications", settingsInstall: "Install App", settingsInvite: "Invite a friend", settingsDelete: "Delete my account" },
  de: { title: "GO TRANSFER", subtitle: "Deine Fahrt Unsere Prioritat - Agadir", bookNow: "Buchen", track: "Verfolgen", from: "Von", to: "Nach", date: "Datum", time: "Uhrzeit", passengers: "Personen", vehicle: "Fahrzeug", continue: "Weiter", details: "Details", name: "Name", phone: "Telefon", back: "Zuruck", reserve: "Buchen", booked: "Buchung Bestatigt", search: "Suchen", enterName: "Gib deinen Namen ein", enterPhone: "Gib deine Nummer ein", sameCity: "Gleiche Stadt", noOrder: "Keine Bestellung", enterCode: "Gib deinen Code ein", notFound: "Buchung nicht gefunden", client: "Kunde", driver: "Fahrer", settingsMode: "Modus", settingsDriver: "Zu Fahrer", settingsClient: "Zu Kunde", settingsLang: "Sprache", settingsLegal: "Rechtliches", settingsPoints: "Punkte", settingsNotif: "Benachrichtigungen", settingsInstall: "App Installieren", settingsInvite: "Freund einladen", settingsDelete: "Konto loschen" },
  es: { title: "GO TRANSFER", subtitle: "Tu Viaje Nuestra Prioridad - Agadir", bookNow: "Reservar", track: "Seguir", from: "Desde", to: "Hasta", date: "Fecha", time: "Hora", passengers: "Pasajeros", vehicle: "Vehiculo", continue: "Continuar", details: "Detalles", name: "Nombre", phone: "Telefono", back: "Volver", reserve: "Reservar", booked: "Reserva Confirmada", search: "Buscar", enterName: "Escribe tu nombre", enterPhone: "Escribe tu numero", sameCity: "Misma ciudad", noOrder: "Sin pedido", enterCode: "Escribe tu codigo", notFound: "Reserva no encontrada", client: "Cliente", driver: "Conductor", settingsMode: "Modo", settingsDriver: "Cambiar Conductor", settingsClient: "Cambiar Cliente", settingsLang: "Idioma", settingsLegal: "Legal", settingsPoints: "Puntos", settingsNotif: "Notificaciones", settingsInstall: "Instalar App", settingsInvite: "Invitar amigo", settingsDelete: "Eliminar cuenta" }
};

export default App;
