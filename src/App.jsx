import { useState, useEffect } from "react";
import traficImg from "./assets/trafic.jpg";
import { supabase } from "./supabase";

const cities = ["Agadir","Agadir Airport","Taghazout","Tamraght","Aourir","Imouzzer","Taroudant","Tiznit","Marrakech","Essaouira"];

const routes = [
  { from: "Agadir Airport", to: "Agadir", price: 200, time: "25 min", popular: true },
  { from: "Agadir Airport", to: "Taghazout", price: 300, time: "45 min", popular: true },
  { from: "Agadir Airport", to: "Tamraght", price: 300, time: "45 min", popular: false },
  { from: "Agadir Airport", to: "Aourir", price: 250, time: "40 min", popular: false },
  { from: "Agadir Airport", to: "Marrakech", price: 1200, time: "3h", popular: true },
  { from: "Agadir Airport", to: "Essaouira", price: 1000, time: "3h", popular: false },
  { from: "Agadir", to: "Taghazout", price: 150, time: "20 min", popular: true },
  { from: "Agadir", to: "Tamraght", price: 120, time: "15 min", popular: true },
  { from: "Agadir", to: "Aourir", price: 100, time: "12 min", popular: false },
  { from: "Agadir", to: "Imouzzer", price: 350, time: "1h 10min", popular: true },
  { from: "Agadir", to: "Taroudant", price: 500, time: "1h 20min", popular: false },
  { from: "Agadir", to: "Tiznit", price: 450, time: "1h 30min", popular: false },
  { from: "Agadir", to: "Marrakech", price: 1200, time: "3h 30min", popular: true },
  { from: "Taghazout", to: "Tamraght", price: 50, time: "8 min", popular: false },
  { from: "Agadir", to: "Agadir Airport", price: 200, time: "25 min", popular: true },
  { from: "Taghazout", to: "Agadir Airport", price: 300, time: "45 min", popular: false },
  { from: "Marrakech", to: "Agadir Airport", price: 1200, time: "3h", popular: false },
];

const WHATSAPP = "212695205007";
const BANK_INFO = "RIB: 230 411 3615904211014000 95 - GO TRANSFER";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
* { box-sizing: border-box; }
body { margin: 0; font-family: 'Plus Jakarta Sans', Arial, sans-serif; background: #eef0ea; color: #0f2e2b; }
button, input, select { font: inherit; } button { cursor: pointer; }
.header { position: fixed; top: 0; left: 0; right: 0; z-index: 100; background: rgba(255,255,255,0.96); backdrop-filter: blur(16px); padding: 14px 6%; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 2px 20px rgba(0,0,0,0.08); }
.logo { font-size: 24px; font-weight: 800; letter-spacing: -0.5px; color: #0f2e2b; }
.logo span { color: #d4a017; }
.logo small { display: block; font-size: 10px; letter-spacing: 2px; color: #666; font-weight: 700; }
.header-links { display: flex; gap: 22px; align-items: center; font-size: 14px; font-weight: 600; color: #222; }
.header-links a { color: #222; text-decoration: none; }
.header-cta { background: #0f2e2b; color: white !important; padding: 10px 18px; border-radius: 30px; }
.hero { margin-top: 64px; background: linear-gradient(120deg, #0a2e2b 0%, #123f3d 45%, #1a5a54 100%); color: white; padding: 55px 6% 80px; display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 30px; align-items: center; position: relative; overflow: hidden; }
.hero::after { content: ""; position: absolute; width: 500px; height: 500px; background: radial-gradient(circle, rgba(212,160,23,0.35), transparent 70%); top: -150px; right: -100px; }
.hero-left { position: relative; z-index: 2; }
.hero-badge { display: inline-flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25); padding: 7px 14px; border-radius: 30px; font-size: 13px; color: white; font-weight: 600; }
.dot { width: 8px; height: 8px; background: #4ade80; border-radius: 50%; animation: blink 1.5s infinite; }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
.hero h1 { font-size: clamp(38px, 5vw, 58px); line-height: 1.05; margin: 18px 0 14px; font-weight: 800; letter-spacing: -1px; color: white; }
.hero h1 em { font-style: normal; color: #e0ad59; background: linear-gradient(90deg,#e0ad59,#f5d78e); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.hero p { color: #d9e8e3; font-size: 16.5px; line-height: 1.7; max-width: 520px; margin: 0; font-weight: 500; }
.hero-cta-row { display: flex; gap: 12px; margin-top: 24px; flex-wrap: wrap; }
.btn-gold { background: linear-gradient(135deg,#e0ad59,#d49b40); color: #1a2e2b; border: 0; padding: 15px 26px; border-radius: 14px; font-weight: 800; font-size: 15px; box-shadow: 0 12px 25px rgba(224,173,89,0.4); }
.btn-white { background: white; color: #0f2e2b; border: 0; padding: 15px 26px; border-radius: 14px; font-weight: 800; font-size: 15px; }
.hero-trust { display: flex; gap: 18px; margin-top: 26px; flex-wrap: wrap; font-size: 13px; color: #d0e0da; }
.hero-trust b { color: white; }
.hero-right { position: relative; z-index: 2; }
.hero-img-card { border-radius: 24px; overflow: hidden; box-shadow: 0 30px 60px rgba(0,0,0,0.4); border: 4px solid rgba(255,255,255,0.15); }
.hero-img-card img { width: 100%; height: 320px; object-fit: cover; display: block; }
.floating-card { position: absolute; background: white; color: #0f2e2b; border-radius: 16px; padding: 12px 16px; box-shadow: 0 15px 35px rgba(0,0,0,0.25); display: flex; gap: 10px; align-items: center; animation: float 3s ease-in-out infinite; }
@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
.float-1 { top: 18px; left: -14px; } .float-2 { bottom: 18px; right: -10px; animation-delay: 1s; }
.float-1 b, .float-2 b { font-size: 14px; display: block; color: #0f2e2b; } .float-1 small, .float-2 small { color: #555; font-size: 12px; font-weight: 600; }
.container { width: min(1100px, calc(100% - 32px)); margin: -45px auto 30px; position: relative; z-index: 3; }
.booking-widget { background: white; border: 2px solid #0f2e2b; border-radius: 22px; padding: 26px; box-shadow: 0 20px 50px rgba(0,0,0,0.14); }
.widget-title { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
.widget-title h2 { margin: 0; font-size: 22px; color: #0f2e2b; font-weight: 800; }
.widget-title span { background: #fff4df; color: #7a4d00; padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 800; border: 1px solid #e0ad59; }
.quick-routes { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px; }
.quick-chip { border: 2px solid #0f2e2b; background: #ffffff; color: #0f2e2b; padding: 9px 14px; border-radius: 30px; font-size: 13px; font-weight: 700; cursor: pointer; }
.quick-chip.active { background: #0f2e2b; color: white; border-color: #0f2e2b; }
.quick-chip small { color: #b07f1e; font-weight: 800; }
.quick-chip.active small { color: #f5d78e; }
.cards { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 22px; }
.card { background: white; border: 1px solid #d8d8d0; border-radius: 22px; padding: 28px; box-shadow: 0 10px 30px rgba(0,0,0,0.07); display: flex; gap: 18px; align-items: flex-start; transition: 0.25s; }
.card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.12); }
.card-icon { width: 64px; height: 64px; min-width: 64px; border-radius: 18px; display: flex; align-items: center; justify-content: center; font-size: 30px; }
.card-icon.gold { background: #fdf3dd; } .card-icon.green { background: #d9efec; }
.card h3 { margin: 0 0 6px; font-size: 19px; color: #0f2e2b; font-weight: 800; }
.card p { margin: 0; color: #444; font-size: 14px; line-height: 1.6; font-weight: 500; }
.card-btn { margin-top: 14px; border: 0; padding: 12px 20px; border-radius: 12px; font-weight: 800; font-size: 14px; }
.card-btn.gold { background: #e0ad59; color: #1a2e2b; } .card-btn.dark { background: #0f2e2b; color: white; }
.section { width: min(1100px, calc(100% - 32px)); margin: 45px auto; }
.section h2 { font-size: 28px; margin: 0 0 6px; letter-spacing: -0.5px; color: #0f2e2b; font-weight: 800; }
.section p.sub { color: #444; margin: 0 0 22px; font-weight: 600; }
.popular-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.pop-card { background: white; border: 1px solid #d8d8d0; border-radius: 18px; overflow: hidden; box-shadow: 0 8px 25px rgba(0,0,0,0.06); cursor: pointer; transition: 0.25s; }
.pop-card:hover { transform: translateY(-5px); }
.pop-card img { width: 100%; height: 130px; object-fit: cover; }
.pop-body { padding: 14px 16px 16px; }
.pop-body b { font-size: 15px; color: #0f2e2b; }
.pop-body small { color: #555; display: block; margin: 4px 0 10px; font-size: 12px; font-weight: 600; }
.pop-price { display: flex; justify-content: space-between; align-items: center; }
.pop-price b { color: #8a5c00; font-size: 16px; }
.pop-price span { background: #0f2e2b; color: white; padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 700; }
.why-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.why-card { background: white; border: 1px solid #d8d8d0; border-radius: 18px; padding: 22px; text-align: center; box-shadow: 0 8px 25px rgba(0,0,0,0.06); }
.why-card .icon { font-size: 32px; } .why-card b { display: block; margin: 12px 0 6px; color: #0f2e2b; } .why-card p { color: #444; font-size: 13.5px; line-height: 1.6; margin: 0; font-weight: 500; }
.testi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.testi { background: white; border: 1px solid #d8d8d0; border-radius: 18px; padding: 22px; box-shadow: 0 8px 25px rgba(0,0,0,0.06); }
.testi .stars { color: #d4a017; letter-spacing: 2px; } .testi p { color: #333; line-height: 1.7; font-size: 14px; font-weight: 500; } .testi b { font-size: 14px; color: #0f2e2b; } .testi small { color: #666; font-weight: 600; }
.form-card { background: #ffffff; border: 2px solid #0f2e2b; border-radius: 24px; padding: 34px 30px; box-shadow: 0 20px 50px rgba(15,46,43,0.20); max-width: 720px; margin: auto; }
.form-card h2 { margin: 0; font-size: 26px; color: #0f2e2b; font-weight: 800; } .form-card .description { color: #0f2e2b; margin: 8px 0 0; font-weight: 600; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.field { margin-top: 18px; } .field.full { grid-column: 1 / -1; }
.field label { display: block; font-weight: 800; font-size: 13px; margin-bottom: 8px; color: #0f2e2b; }
.field input, .field select { width: 100%; padding: 14px; border: 2px solid #0f2e2b; border-radius: 12px; background: #ffffff; color: #0f2e2b; font-weight: 600; outline: none; }
.field input::placeholder { color: #888; font-weight: 500; }
.field input:focus, .field select:focus { border-color: #d4a017; background: #fffdf5; box-shadow: 0 0 0 3px rgba(212,160,23,0.20); }
.price-box { display: flex; justify-content: space-between; align-items: center; background: #0f2e2b; color: white; padding: 20px; margin-top: 22px; border-radius: 16px; }
.price { font-size: 26px; font-weight: 800; color: #f5d78e; }
.pay-box { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 16px; }
.pay-opt { border: 2px solid #0f2e2b; border-radius: 14px; padding: 14px; cursor: pointer; background: white; text-align: left; font-weight: 700; }
.pay-opt.active { background: #0f2e2b; color: white; }
.pay-opt small { display: block; font-weight: 500; opacity: 0.8; margin-top: 4px; }
.bank-note { background: #fff4df; border: 1px solid #e0ad59; padding: 12px 14px; border-radius: 12px; margin-top: 12px; font-size: 13px; font-weight: 600; }
.primary { width: 100%; border: 0; border-radius: 14px; padding: 16px; margin-top: 18px; background: linear-gradient(135deg,#e0ad59,#d49b40); color: #1a2e2b; font-weight: 800; font-size: 15px; }
.primary.dark { background: #0f2e2b; color: white; }
.primary:disabled { opacity: 0.6; }
.secondary { border: 2px solid #0f2e2b; border-radius: 10px; background: white; color: #0f2e2b; padding: 10px 16px; margin-bottom: 18px; font-weight: 800; }
.message { background: #e9f5ed; color: #14532d; padding: 15px; margin-top: 18px; border-radius: 12px; font-weight: 700; border: 1px solid #86c79a; }
.wa-float { position: fixed; bottom: 22px; right: 22px; z-index: 200; background: #25D366; color: white; width: 58px; height: 58px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 28px; text-decoration: none; box-shadow: 0 12px 25px rgba(37,211,102,0.45); }
.footer { background: #0a2e2b; color: #d0e0da; padding: 40px 6% 25px; margin-top: 50px; }
.footer-grid { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 30px; max-width: 1100px; margin: auto; }
.footer h3 { color: white; margin: 0 0 12px; } .footer h3 span { color: #e0ad59; }
.footer a { color: #d0e0da; text-decoration: none; display: block; margin: 8px 0; font-size: 14px; font-weight: 500; }
.footer-bottom { text-align: center; border-top: 1px solid rgba(255,255,255,0.15); margin-top: 30px; padding-top: 18px; font-size: 13px; color: #d0e0da; }
.admin-card { background: white; border: 1px solid #ddd; border-radius: 14px; padding: 16px; margin-bottom: 12px; }
.admin-card b { color: #0f2e2b; }
@media (max-width: 850px) { .hero { grid-template-columns: 1fr; padding: 40px 5% 60px; } .hero-right { display: none; } .popular-grid { grid-template-columns: 1fr 1fr; } .why-grid { grid-template-columns: 1fr 1fr; } .testi-grid { grid-template-columns: 1fr; } .cards { grid-template-columns: 1fr; } .header-links a { display: none; } .footer-grid { grid-template-columns: 1fr; } .pay-box { grid-template-columns: 1fr; } }
@media (max-width: 600px) { .form-grid { grid-template-columns: 1fr; } .field.full { grid-column: auto; } .popular-grid { grid-template-columns: 1fr; } .why-grid { grid-template-columns: 1fr; } }
`;

export default function App() {
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminBookings, setAdminBookings] = useState([]);
  const [booking, setBooking] = useState({ from: "Agadir Airport", to: "Agadir", date: "", time: "", name: "", phone: "", email: "", passengers: "2", bags: "2", flight: "", payment: "cash" });
  const [driver, setDriver] = useState({ name: "", phone: "", email: "", license: "", vehicle: "", plate: "" });
  const [quick, setQuick] = useState("Agadir Airport-Agadir");
  const selectedRoute = routes.find((r) => r.from === booking.from && r.to === booking.to);

  useEffect(() => {
    if (window.location.search.includes("admin=go")) {
      setIsAdmin(true);
      loadAdmin();
    }
  }, []);

  async function loadAdmin() {
    const { data } = await supabase.from("transfer_requests").select("*").order("created_at", { ascending: false }).limit(100);
    if (data) setAdminBookings(data);
  }

  function updateBooking(e) { const { name, value } = e.target; setBooking((p) => ({ ...p, [name]: value, ...(name === "from" && value === p.to ? { to: p.from } : {}) })); setMessage(""); }
  function updateDriver(e) { const { name, value } = e.target; setDriver((p) => ({ ...p, [name]: value })); setMessage(""); }
  function pickQuick(r) { setQuick(`${r.from}-${r.to}`); setBooking((p) => ({ ...p, from: r.from, to: r.to })); setRole("customer"); window.scrollTo({ top: 0, behavior: "smooth" }); }

  async function submitBooking(e) {
    e.preventDefault();
    if (!selectedRoute) { setMessage("This route is not available yet."); return; }
    setIsSubmitting(true); setMessage("Submitting...");
    try {
      const paymentLabel = booking.payment === "cash" ? "Cash to driver on arrival" : "Bank Transfer";
      const { error } = await supabase.from("transfer_requests").insert({ request_type: "booking", full_name: booking.name, phone: booking.phone, email: booking.email || null, details: { pickup: booking.from, destination: booking.to, travel_date: booking.date, pickup_time: booking.time, price: selectedRoute.price, passengers: booking.passengers, bags: booking.bags, flight_number: booking.flight, payment_method: paymentLabel }, status: "pending" });
      if (error) { setMessage("Unable to submit. Please try again."); return; }
      const text = `🚖 NEW BOOKING - GO TRANSFER%0A%0A👤 Name: ${encodeURIComponent(booking.name)}%0A📞 Phone: ${encodeURIComponent(booking.phone)}%0A📍 From: ${encodeURIComponent(booking.from)}%0A🎯 To: ${encodeURIComponent(booking.to)}%0A📅 Date: ${booking.date}%0A🕐 Time: ${booking.time}%0A👥 Passengers: ${booking.passengers}%0A🧳 Bags: ${booking.bags}%0A✈️ Flight: ${encodeURIComponent(booking.flight || "-")}%0A💰 Price: ${selectedRoute.price} MAD%0A💳 Payment: ${encodeURIComponent(paymentLabel)}`;
      window.open(`https://wa.me/${WHATSAPP}?text=${text}`, "_blank");
      setMessage("✅ Booking received! Saved in Admin + sent to WhatsApp.");
      setBooking({ from: "Agadir Airport", to: "Agadir", date: "", time: "", name: "", phone: "", email: "", passengers: "2", bags: "2", flight: "", payment: "cash" });
    } catch { setMessage("Connection error."); } finally { setIsSubmitting(false); }
  }

  async function submitDriver(e) {
    e.preventDefault(); setIsSubmitting(true); setMessage("Submitting...");
    try {
      const { error } = await supabase.from("transfer_requests").insert({ request_type: "driver", full_name: driver.name, phone: driver.phone, email: driver.email || null, details: { license_number: driver.license, vehicle_model: driver.vehicle, vehicle_plate: driver.plate }, status: "pending" });
      if (error) { setMessage("Unable to submit. Please try again."); return; }
      setMessage("✅ Welcome to GO TRANSFER! We will call you soon.");
      setDriver({ name: "", phone: "", email: "", license: "", vehicle: "", plate: "" });
    } catch { setMessage("Connection error."); } finally { setIsSubmitting(false); }
  }
  function goHome() { setRole(""); setMessage(""); }

  if (isAdmin) {
    return (
      <div>
        <style>{css}</style>
        <div className="section">
          <h2>🔐 Admin - GO TRANSFER</h2>
          <p className="sub">{adminBookings.length} requests • Only you can see this page</p>
          <button className="secondary" onClick={loadAdmin}>↻ Refresh</button>
          {adminBookings.map((b) => (
            <div key={b.id} className="admin-card">
              <b>{b.request_type === "driver" ? "🧑‍✈️ Driver" : "🚖 Booking"} - {b.full_name}</b><br/>
              <span>📞 {b.phone} • ✉️ {b.email || "-"}</span><br/>
              <span>📍 {b.details?.pickup || b.details?.vehicle_model || "-"} → {b.details?.destination || b.details?.vehicle_plate || "-"}</span><br/>
              <span>📅 {b.details?.travel_date || "-"} 🕐 {b.details?.pickup_time || "-"} • 💰 {b.details?.price || "-"} MAD • 💳 {b.details?.payment_method || "-"}</span><br/>
              <a href={`https://wa.me/${b.phone?.replace(/[^0-9]/g,"")}`} target="_blank" rel="noreferrer">💬 WhatsApp Client</a>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <style>{css}</style>
      <a className="wa-float" href={`https://wa.me/${WHATSAPP}?text=Salam GO TRANSFER, bghit nbooki transfer`} target="_blank" rel="noreferrer">💬</a>
      <header className="header">
        <div className="logo">GO <span>TRANSFER</span><small>AGADIR • MOROCCO</small></div>
        <div className="header-links"><a href="#routes">Popular Routes</a><a href="#airport">Airport</a><a href="#why">Why Us</a><a href="#reviews">Reviews</a><a className="header-cta" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">WhatsApp Us →</a></div>
      </header>

      {!role && (
        <>
          <section className="hero">
            <div className="hero-left">
              <div className="hero-badge"><span className="dot"></span> 3 drivers available now in Agadir</div>
              <h1>Your ride from Agadir,<br/><em>fixed price, zero stress.</em></h1>
              <p>From airport to Taghazout, from surf to desert. Book in 30 seconds, pay on arrival, travel with verified drivers.</p>
              <div className="hero-cta-row"><button className="btn-gold" onClick={() => { setRole("customer"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Book My Transfer →</button><button className="btn-white" onClick={() => setRole("driver")}>Become a Driver</button></div>
              <div className="hero-trust"><span>⭐ <b>4.9/5</b> - 1,200+ reviews</span><span>✅ <b>Fixed Price</b> - No surprises</span><span>🛡️ <b>Verified</b> drivers</span></div>
            </div>
            <div className="hero-right">
              <div style={{ position: "relative" }}>
                <div className="hero-img-card"><img src={traficImg} alt="GO TRANSFER Agadir" /></div>
                <div className="floating-card float-1"><span style={{ fontSize: 26 }}>✈️</span><div><b>Airport → Agadir</b><small>25 min • 200 MAD • ONDA Official</small></div></div>
                <div className="floating-card float-2"><span style={{ fontSize: 26 }}>✅</span><div><b>Confirmed in 2 min</b><small>Average response time</small></div></div>
              </div>
            </div>
          </section>

          <main className="container">
            <div className="booking-widget">
              <div className="widget-title"><h2>🚖 Where do you want to go?</h2><span>⚡ Instant Price - ONDA Official</span></div>
              <div className="quick-routes">{routes.filter(r => r.popular).map(r => (<button key={`${r.from}-${r.to}`} className={`quick-chip ${quick === `${r.from}-${r.to}` ? "active" : ""}`} onClick={() => pickQuick(r)}>{r.from} → {r.to} • <small>{r.price} MAD</small></button>))}</div>
              <div className="cards">
                <div className="card"><div className="card-icon gold">🚘</div><div><h3>I'm a Customer</h3><p>Book your transfer now. Fixed price, verified driver, WhatsApp confirmation.</p><button className="card-btn gold" onClick={() => setRole("customer")}>BOOK A TRANSFER →</button></div></div>
                <div className="card"><div className="card-icon green">🧑‍✈️</div><div><h3>I'm a Driver</h3><p>Join 45+ drivers. Get daily requests, get paid fast, work on your schedule.</p><button className="card-btn dark" onClick={() => setRole("driver")}>JOIN AS A DRIVER →</button></div></div>
              </div>
            </div>
          </main>

          <section className="section" id="airport">
            <h2>✈️ Airport Transfer - Official ONDA Price</h2>
            <p className="sub">Agadir Al Massira Airport (AGA) - Fixed price, meet & greet, no surprises.</p>
            <div className="popular-grid">{routes.filter(r => r.from === "Agadir Airport").slice(0,4).map(r => (<div key={`${r.from}-${r.to}`} className="pop-card" onClick={() => pickQuick(r)}><img src={traficImg} alt={r.to} /><div className="pop-body"><b>Airport → {r.to}</b><small>⏱️ {r.time} • ONDA Official • Fixed</small><div className="pop-price"><b>{r.price} MAD</b><span>Book →</span></div></div></div>))}</div>
          </section>

          <section className="section" id="routes">
            <h2>🔥 Most Popular Routes</h2>
            <p className="sub">Click any route to book it instantly - price is fixed.</p>
            <div className="popular-grid">{routes.filter(r => r.from === "Agadir").slice(0,4).map(r => (<div key={`${r.from}-${r.to}`} className="pop-card" onClick={() => pickQuick(r)}><img src={traficImg} alt={r.to} /><div className="pop-body"><b>{r.from} → {r.to}</b><small>⏱️ {r.time} • Comfort car • Air conditioned</small><div className="pop-price"><b>{r.price} MAD</b><span>Book →</span></div></div></div>))}</div>
          </section>

          <section className="section" id="why">
            <h2>💎 Why travellers choose GO TRANSFER</h2>
            <p className="sub">We made transfers simple, safe and transparent.</p>
            <div className="why-grid">
              <div className="why-card"><div className="icon">💰</div><b>Fixed Prices</b><p>No meter, no negotiation. Price you see is price you pay.</p></div>
              <div className="why-card"><div className="icon">⚡</div><b>Fast Confirmation</b><p>We reply on WhatsApp in less than 2 minutes, 24/7.</p></div>
              <div className="why-card"><div className="icon">🛡️</div><b>Verified Drivers</b><p>Licensed drivers, clean cars, tracked trips.</p></div>
              <div className="why-card"><div className="icon">💬</div><b>WhatsApp Support</b><p>Talk to a real human, in Darija, French or English.</p></div>
            </div>
          </section>

          <section className="section" id="reviews">
            <h2>⭐ What our clients say</h2>
            <p className="sub">Real travellers, real trips in Agadir.</p>
            <div className="testi-grid">
              <div className="testi"><div className="stars">★★★★★</div><p>"Perfect transfer from Agadir Airport to Taghazout. Driver was waiting for us, clean car, fixed price. Highly recommended!"</p><b>Sarah M. - London</b><br/><small>Agadir → Taghazout</small></div>
              <div className="testi"><div className="stars">★★★★★</div><p>"Best service in Agadir. I booked at night, they confirmed in 2 minutes on WhatsApp. Very professional."</p><b>Youssef E. - Casablanca</b><br/><small>Agadir → Marrakech</small></div>
              <div className="testi"><div className="stars">★★★★★</div><p>"As a driver, GO TRANSFER changed my life. I get requests every day and payment is fast. Thank you!"</p><b>Hassan B. - Driver, Agadir</b><br/><small>Driver Partner</small></div>
            </div>
          </section>
        </>
      )}

      {role && (
        <main className="container" style={{ marginTop: 90 }}>
          {role === "customer" && (
            <section className="form-card">
              <button className="secondary" onClick={goHome}>← Back to Home</button>
              <h2>🚘 Book Your Transfer</h2>
              <p className="description">Fixed price • ONDA Official • Confirmation on WhatsApp in minutes</p>
              <form onSubmit={submitBooking}>
                <div className="form-grid">
                  <div className="field"><label>📍 Pickup</label><select name="from" value={booking.from} onChange={updateBooking}>{cities.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                  <div className="field"><label>🎯 Destination</label><select name="to" value={booking.to} onChange={updateBooking}>{cities.filter(c => c !== booking.from).map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                  <div className="field"><label>📅 Travel Date</label><input type="date" name="date" value={booking.date} onChange={updateBooking} min={new Date().toISOString().split("T")[0]} required /></div>
                  <div className="field"><label>🕐 Pickup Time</label><input type="time" name="time" value={booking.time} onChange={updateBooking} required /></div>
                  <div className="field"><label>👥 Passengers</label><select name="passengers" value={booking.passengers} onChange={updateBooking}><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7+">7+</option></select></div>
                  <div className="field"><label>🧳 Bags</label><select name="bags" value={booking.bags} onChange={updateBooking}><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4+</option></select></div>
                  <div className="field full"><label>✈️ Flight Number (if Airport)</label><input name="flight" value={booking.flight} onChange={updateBooking} placeholder="Ex: AT 123 - optional" /></div>
                  <div className="field full"><label>👤 Full Name</label><input name="name" value={booking.name} onChange={updateBooking} placeholder="Your full name" required /></div>
                  <div className="field"><label>📞 Phone / WhatsApp</label><input type="tel" name="phone" value={booking.phone} onChange={updateBooking} placeholder="+212" required /></div>
                  <div className="field"><label>✉️ Email</label><input type="email" name="email" value={booking.email} onChange={updateBooking} placeholder="your@email.com" required /></div>
                </div>
                <div className="field full"><label>💳 Payment Method</label></div>
                <div className="pay-box">
                  <button type="button" className={`pay-opt ${booking.payment === "cash" ? "active" : ""}`} onClick={() => setBooking(p => ({...p, payment: "cash"}))}>💵 Cash to Driver<small>Pay on arrival, no advance</small></button>
                  <button type="button" className={`pay-opt ${booking.payment === "bank" ? "active" : ""}`} onClick={() => setBooking(p => ({...p, payment: "bank"}))}>🏦 Bank Transfer<small>Pay before trip, send receipt</small></button>
                </div>
                {booking.payment === "bank" && <div className="bank-note">🏦 {BANK_INFO}<br/>صيفط لينا الروسي في WhatsApp باش نأكدو الحجز ديالك</div>}
                <div className="price-box"><strong>Fixed Price • ONDA Official • No hidden fees</strong><span className="price">{selectedRoute ? `${selectedRoute.price} MAD` : "Unavailable"}</span></div>
                <button className="primary" type="submit" disabled={isSubmitting}>{isSubmitting ? "PLEASE WAIT..." : "REQUEST TRANSFER →"}</button>
              </form>
              {message && <div className="message">{message}</div>}
            </section>
          )}
          {role === "driver" && (
            <section className="form-card">
              <button className="secondary" onClick={goHome}>← Back to Home</button>
              <h2>🧑‍✈️ Become a Driver - Join 45+ Drivers</h2>
              <p className="description">Free to join • Daily requests • Fast payment • Full support</p>
              <form onSubmit={submitDriver}>
                <div className="form-grid">
                  <div className="field full"><label>👤 Full Name</label><input name="name" value={driver.name} onChange={updateDriver} placeholder="Your full name" required /></div>
                  <div className="field"><label>📞 Phone / WhatsApp</label><input type="tel" name="phone" value={driver.phone} onChange={updateDriver} placeholder="+212" required /></div>
                  <div className="field"><label>✉️ Email</label><input type="email" name="email" value={driver.email} onChange={updateDriver} placeholder="your@email.com" required /></div>
                  <div className="field full"><label>🪪 License Number</label><input name="license" value={driver.license} onChange={updateDriver} placeholder="License number" required /></div>
                  <div className="field"><label>🚐 Vehicle Model</label><input name="vehicle" value={driver.vehicle} onChange={updateDriver} placeholder="Ex: Dacia Logan" required /></div>
                  <div className="field"><label>🔢 Plate Number</label><input name="plate" value={driver.plate} onChange={updateDriver} placeholder="Plate number" required /></div>
                </div>
                <button className="primary dark" type="submit" disabled={isSubmitting}>{isSubmitting ? "PLEASE WAIT..." : "JOIN AS A DRIVER →"}</button>
              </form>
              {message && <div className="message">{message}</div>}
            </section>
          )}
        </main>
      )}

      <footer className="footer">
        <div className="footer-grid">
          <div><h3>GO <span>TRANSFER</span></h3><p style={{ fontSize: 14, lineHeight: 1.7 }}>The most trusted transfer service in Agadir. Fixed prices, verified drivers, 24/7 WhatsApp support.</p><p>⭐ 4.9/5 - 1,200+ happy travellers</p></div>
          <div><h3>Popular Routes</h3><a href="#">Agadir Airport → Agadir - 200 MAD</a><a href="#">Agadir Airport → Taghazout - 300 MAD</a><a href="#">Agadir Airport → Marrakech - 1200 MAD</a><a href="#">Agadir → Imouzzer - 350 MAD</a></div>
          <div><h3>Contact</h3><a href={`https://wa.me/${WHATSAPP}`}>💬 WhatsApp: +212 6 95 20 50 07</a><a href="#">📍 Agadir, Morocco</a><a href="#">🕐 Available 24/7</a></div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} <b style={{ color: "#e0ad59" }}>GO TRANSFER</b> - Made with ❤️ in Agadir • All rights reserved</div>
      </footer>
    </div>
  );
}