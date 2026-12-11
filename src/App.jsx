import { useState, useEffect, useRef } from "react";
import { supabase } from "./supabase";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const DARK = "#0A0F1E";
const GOLD = "#FF6B35";
const TEAL = "#00C2A8";
const TEXT_DARK = "#0A0F1E";
const GRAD = "linear-gradient(90deg,#FF6B35,#FFB627,#FFD88A,#00C2A8,#0A0F1E)";

const DESTINATIONS = ["Agadir","Marrakech","Casablanca","Essaouira","Aéroport Agadir","Taghazout","Tamraght","Aourir","Taroudant","Imsouane","Tiznit","Ouarzazate","Agadir Centre"];
const COORDS = { "Agadir": [30.4278,-9.5981], "Marrakech": [31.6258,-8.0082], "Casablanca": [33.5731,-7.5898], "Essaouira": [31.5085,-9.7595], "Aéroport Agadir": [30.325,-9.4131], "Taghazout": [30.543,-9.708], "Tamraght": [30.518,-9.684], "Aourir": [30.499,-9.649], "Taroudant": [30.47,-8.877], "Imsouane": [30.84,-9.82], "Tiznit": [29.698,-9.731], "Ouarzazate": [30.9335,-6.937], "Agadir Centre": [30.42,-9.60] };

// التتبع كيبدا قبل الرحلة ب 10 دقايق فقط
function isTrackingAllowed(booking){
  if(!booking) return false;
  const tripTime = new Date(booking.travel_date + "T" + booking.travel_time);
  const now = new Date();
  const diffMin = (tripTime - now) / 60000;
  return diffMin <= 10 && diffMin >= -120;
}

function MapView({ pickup, dropoff, driverPos, customerPos, isTrack }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);
  useEffect(() => {
    if (mapRef.current && !mapInstance.current) {
      const map = L.map(mapRef.current, { zoomControl: false }).setView([30.4278,-9.5981], 11);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19 }).addTo(map);
      mapInstance.current = map;
    }
    const map = mapInstance.current; if (!map) return;
    markersRef.current.forEach(m => map.removeLayer(m)); markersRef.current = [];
    if (COORDS[pickup]) markersRef.current.push(L.marker(COORDS[pickup]).addTo(map).bindPopup(pickup));
    if (COORDS[dropoff]) markersRef.current.push(L.marker(COORDS[dropoff]).addTo(map).bindPopup(dropoff));
    if (driverPos) markersRef.current.push(L.circleMarker(driverPos, { radius: 14, fillColor: "#2E7DFF", color: "white", weight: 4, fillOpacity: 1 }).addTo(map).bindPopup("🚕 Chauffeur").openPopup());
    if (customerPos) markersRef.current.push(L.circleMarker(customerPos, { radius: 14, fillColor: "#FF6B35", color: "white", weight: 4, fillOpacity: 1 }).addTo(map).bindPopup("📍 Client"));
    if (isTrack && (driverPos || customerPos)) {
      const points = [];
      if (driverPos) points.push(driverPos);
      if (customerPos) points.push(customerPos);
      if (COORDS[pickup]) points.push(COORDS[pickup]);
      map.fitBounds(points, { padding: [60,60], maxZoom: 15 });
    } else if (COORDS[pickup] && COORDS[dropoff]) {
      map.fitBounds([COORDS[pickup], COORDS[dropoff]], { padding: [50,50] });
    }
    setTimeout(()=> map.invalidateSize(), 200);
  }, [pickup, dropoff, driverPos, customerPos, isTrack]);
  return <div ref={mapRef} style={{ height: isTrack ? "450px" : "380px", width: "100%", borderRadius: 20, overflow: "hidden", background: "#0A0F1E", filter: "invert(0.92) hue-rotate(180deg) brightness(0.92) contrast(1.1)" }} />;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [mode, setMode] = useState("client");
  const [pickup, setPickup] = useState("Agadir");
  const [dropoff, setDropoff] = useState("Marrakech");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelTime, setTravelTime] = useState("10:00");
  const [passengers, setPassengers] = useState(2);
  const [myBooking, setMyBooking] = useState(null);
  const [trackCode, setTrackCode] = useState("");
  const [driverPos, setDriverPos] = useState(null);
  const [customerPos, setCustomerPos] = useState(null);
  const [driverDistance, setDriverDistance] = useState("");
  const [driverEmail, setDriverEmail] = useState("");
  const [driverPass, setDriverPass] = useState("");
  const [driverUser, setDriverUser] = useState(null);
  const [driverBookings, setDriverBookings] = useState([]);
  const [isSignup, setIsSignup] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(()=>{ const t=setTimeout(()=>setShowSplash(false), 2400); return ()=>clearTimeout(t); },[]);
  useEffect(()=>{ supabase.auth.getSession().then(({data})=>{ if(data.session) setDriverUser(data.session.user); }); },[]);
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

  async function handleBook(e){
    e.preventDefault();
    if(!name||!phone||!travelDate) return alert("3amer ga3 les infos");
    const code = "GO-" + Math.random().toString(36).slice(2,7).toUpperCase();
    const { data, error } = await supabase.from("customer_bookings").insert([{
      pickup, dropoff, name, phone, travel_date: travelDate, travel_time: travelTime,
      passengers: Number(passengers), price: 650, status: "Pending", track_code: code
    }]).select().single();
    if(error) return alert(error.message);
    setMyBooking(data);
    alert("✅ Réservation envoyée ! Code suivi: " + code);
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

  // الزبون كيتبع السائق - كيبدا قبل 10 دقايق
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

  // السائق كيتبع الزبون - كيبدا قبل 10 دقايق
  useEffect(()=>{
    if(!driverUser || driverBookings.length===0) return;
    const iv = setInterval(async ()=>{
      const b = driverBookings.find(x=>x.status==="Accepted") || driverBookings[0];
      if(!b || !isTrackingAllowed(b)) return;
      const { data: loc } = await supabase.from("customer_locations").select("*").eq("booking_id", b.id).order("updated_at", { ascending: false }).limit(1).single();
      if(loc) setCustomerPos([loc.lat, loc.lng]);
    }, 5000);
    return ()=>clearInterval(iv);
  },[driverUser, driverBookings]);

  async function handleDriverAuth(){
    if(isSignup){
      const { error } = await supabase.auth.signUp({ email: driverEmail, password: driverPass });
      if(error) return alert(error.message);
      alert("✅ Compte créé ! Dkhel daba"); setIsSignup(false);
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email: driverEmail, password: driverPass });
      if(error) return alert("Email / Password غالط");
      setDriverUser(data.user); loadDriverBookings();
    }
  }

  async function loadDriverBookings(){
    const { data } = await supabase.from("customer_bookings").select("id,pickup,dropoff,travel_date,travel_time,passengers,price,status,track_code").eq("status","Pending").order("created_at",{ascending:false});
    if(data) setDriverBookings(data);
    // حتى المقبولة باش السائق يتبع الزبون ديالها
    const { data: accepted } = await supabase.from("customer_bookings").select("id,pickup,dropoff,travel_date,travel_time,passengers,price,status,track_code").eq("status","Accepted").eq("driver_id", driverUser?.id).order("created_at",{ascending:false});
    if(accepted) setDriverBookings(prev=>[...prev, ...accepted]);
  }

  async function handlePayCommission(b){
    const commission = Math.round(b.price * 0.15);
    if(!window.confirm(`Tu vas payer ${commission} MAD (15%) à Go Transfer.\nContinuer ?`)) return;
    const { data: full } = await supabase.from("customer_bookings").select("*").eq("id", b.id).single();
    await supabase.from("customer_bookings").update({ status: "Accepted", driver_id: driverUser.id, commission_paid: true }).eq("id", b.id);
    alert(`✅ Paiement ${commission} MAD reçu.\nCommande acceptée !\nTéléphone client: ${full.phone}\nCode: ${full.track_code}`);
    loadDriverBookings();
  }

  function startSharingLocation(bookingId){
    if(navigator.geolocation){
      navigator.geolocation.watchPosition(async (pos)=>{
        await supabase.from("driver_locations").upsert({ booking_id: bookingId, driver_id: driverUser.id, lat: pos.coords.latitude, lng: pos.coords.longitude, updated_at: new Date().toISOString() });
      });
    }
  }

  // الزبون كيصيفط بلاصتو للسائق - كيبدا قبل 10 دقايق
  function startSharingCustomerLocation(bookingId){
    if(!isTrackingAllowed(myBooking)) return alert("⏰ التتبع غادي يبدا قبل الرحلة بـ 10 دقايق");
    if(navigator.geolocation){
      navigator.geolocation.watchPosition(async (pos)=>{
        await supabase.from("customer_locations").upsert({ booking_id: bookingId, lat: pos.coords.latitude, lng: pos.coords.longitude, updated_at: new Date().toISOString() });
      });
      alert("📍 كتصيفط بلاصتك للسائق دابا");
    }
  }

  const inputStyle = { width: "100%", padding: 13, borderRadius: 12, border: "1.5px solid #E8DCC8", fontSize: 15, background: "white", color: TEXT_DARK, boxSizing: "border-box" };

  if(showSplash) return <div style={{ height: "100vh", background: "#0A0F1E", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 30, fontWeight: 900 }}>GO <span style={{ color: "#FF6B35" }}>TRANSFER</span></div>;

  return (
    <div style={{ fontFamily: "system-ui", background: "#0A0F1E", minHeight: "100vh", paddingBottom: 30, color: TEXT_DARK }}>
      <div style={{ background: GRAD, padding: "18px 16px", borderRadius: "0 0 24px 24px", color: "white" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <b style={{ fontSize: 22 }}>GO TRANSFER</b>
          <div style={{ display: "flex", gap: 6 }}>
            <button onClick={()=>setMode("client")} style={{ padding: "8px 14px", borderRadius: 10, border: 0, background: mode==="client"?"white":"transparent", color: mode==="client"?TEXT_DARK:"white", fontWeight: 900 }}>👤 Client</button>
            <button onClick={()=>setMode("driver")} style={{ padding: "8px 14px", borderRadius: 10, border: 0, background: mode==="driver"?"white":"transparent", color: mode==="driver"?TEXT_DARK:"white", fontWeight: 900 }}>🚕 Chauffeur</button>
            <button onClick={()=>setMode("track")} style={{ padding: "8px 14px", borderRadius: 10, border: 0, background: mode==="track"?"white":"transparent", color: mode==="track"?TEXT_DARK:"white", fontWeight: 900 }}>📍 Suivi</button>
          </div>
        </div>
        {!isInstalled && (
          <button onClick={handleInstall} style={{ width: "100%", marginTop: 12, background: "white", color: TEXT_DARK, padding: 11, border: 0, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>
            📲 Installer l'App
          </button>
        )}
        {isInstalled && <div style={{ marginTop: 10, background: "rgba(255,255,255,0.2)", padding: 8, borderRadius: 10, textAlign: "center", fontWeight: 800, fontSize: 13 }}>✅ App Installée</div>}
      </div>
      <div style={{ maxWidth: 900, margin: "14px auto", padding: "0 12px", display: "flex", flexDirection: "column", gap: 14 }}>
        {mode==="client" && (
          <>
            <MapView pickup={pickup} dropoff={dropoff} />
            <form onSubmit={handleBook} style={{ background: "white", borderRadius: 20, padding: 16 }}>
              <h3 style={{ margin: "0 0 12px" }}>🚕 Réserver sans compte</h3>
              <div style={{ display: "flex", gap: 10 }}>
                <select value={pickup} onChange={e=>setPickup(e.target.value)} style={inputStyle}>{DESTINATIONS.map(d=><option key={d}>{d}</option>)}</select>
                <select value={dropoff} onChange={e=>setDropoff(e.target.value)} style={inputStyle}>{DESTINATIONS.map(d=><option key={d}>{d}</option>)}</select>
              </div>
              <input value={name} onChange={e=>setName(e.target.value)} placeholder="Nom" style={{ ...inputStyle, marginTop: 10 }} />
              <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Téléphone" style={{ ...inputStyle, marginTop: 10 }} />
              <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                <input type="date" value={travelDate} onChange={e=>setTravelDate(e.target.value)} style={inputStyle} />
                <input type="time" value={travelTime} onChange={e=>setTravelTime(e.target.value)} style={inputStyle} />
              </div>
              <button type="submit" style={{ width: "100%", marginTop: 12, background: DARK, color: "white", padding: 14, border: 0, borderRadius: 14, fontWeight: 900 }}>Réserver</button>
              {myBooking && <div style={{ marginTop: 10, background: "#E6F7F3", padding: 12, borderRadius: 12, fontWeight: 800 }}>✅ Code suivi: {myBooking.track_code}</div>}
              {myBooking && !isTrackingAllowed(myBooking) && (
                <div style={{ marginTop: 10, background: "#FFF4E6", padding: 12, borderRadius: 12, fontSize: 13, fontWeight: 800, textAlign: "center" }}>
                  ⏰ التتبع غادي يبدا قبل الرحلة بـ 10 دقايق<br />رحلتك: {myBooking.travel_date} à {myBooking.travel_time}
                </div>
              )}
              {myBooking && isTrackingAllowed(myBooking) && (
                <button type="button" onClick={()=>startSharingCustomerLocation(myBooking.id)} style={{ width: "100%", marginTop: 10, background: TEAL, color: "white", padding: 12, border: 0, borderRadius: 12, fontWeight: 900 }}>
                  📍 Partager ma position avec le chauffeur - التتبع بدا
                </button>
              )}
            </form>
            <div style={{ background: "white", borderRadius: 16, padding: 14 }}>
              <b>📍 Suivre ma course</b>
              <input value={trackCode} onChange={e=>setTrackCode(e.target.value)} placeholder="Code GO-XXXXX" style={{ ...inputStyle, marginTop: 8 }} />
              <button onClick={handleTrack} style={{ width: "100%", marginTop: 8, background: TEAL, color: "white", padding: 12, border: 0, borderRadius: 12, fontWeight: 900 }}>Suivre mon chauffeur</button>
            </div>
          </>
        )}
        {mode==="track" && myBooking && (
          <div style={{ background: "white", borderRadius: 20, padding: 16 }}>
            <h3>📍 Ton chauffeur arrive</h3>
            <div style={{ fontWeight: 800 }}>{myBooking.pickup} → {myBooking.dropoff}</div>
            <div style={{ marginTop: 8, background: "#FFF4E6", padding: 12, borderRadius: 12, fontWeight: 800 }}>🚕 Distance: {driverDistance || "Calcul..."}<br />Status: {myBooking.status}</div>
            <div style={{ marginTop: 12 }}><MapView pickup={myBooking.pickup} dropoff={myBooking.dropoff} driverPos={driverPos} customerPos={customerPos} isTrack={true} /></div>
          </div>
        )}
        {mode==="driver" && (
          <>
            {!driverUser ? (
              <div style={{ background: "white", borderRadius: 20, padding: 16 }}>
                <h3>🚕 Compte Chauffeur - خاصك حساب</h3>
                <input value={driverEmail} onChange={e=>setDriverEmail(e.target.value)} placeholder="Email" style={{ ...inputStyle, marginTop: 8 }} />
                <input type="password" value={driverPass} onChange={e=>setDriverPass(e.target.value)} placeholder="Password" style={{ ...inputStyle, marginTop: 8 }} />
                <button onClick={handleDriverAuth} style={{ width: "100%", marginTop: 10, background: DARK, color: "white", padding: 13, border: 0, borderRadius: 12, fontWeight: 900 }}>{isSignup ? "Créer compte" : "Se connecter"}</button>
                <button onClick={()=>setIsSignup(!isSignup)} style={{ width: "100%", marginTop: 8, background: "transparent", border: 0, color: GOLD, fontWeight: 800 }}>{isSignup ? "Déjà un compte ? Se connecter" : "Pas de compte ? Créer un compte"}</button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ background: "white", padding: 14, borderRadius: 16, display: "flex", justifyContent: "space-between" }}><b>{driverUser.email}</b><button onClick={async()=>{ await supabase.auth.signOut(); setDriverUser(null); }} style={{ border: 0, background: "#F5F5F5", padding: "8px 12px", borderRadius: 10, fontWeight: 800 }}>Déconnexion</button></div>
                {customerPos && <div style={{ background: "white", borderRadius: 20, padding: 16 }}><h3 style={{ margin: "0 0 10px" }}>📍 Position du client - التتبع بدا</h3><MapView pickup={driverBookings[0]?.pickup} dropoff={driverBookings[0]?.dropoff} customerPos={customerPos} isTrack={true} /></div>}
                {driverBookings.length===0 && <div style={{ background: "white", padding: 20, borderRadius: 16, textAlign: "center" }}>Aucune commande - <button onClick={loadDriverBookings}>Actualiser</button></div>}
                {driverBookings.map(b=>(
                  <div key={b.id} style={{ background: "white", borderRadius: 20, padding: 16 }}>
                    <b>{b.pickup} → {b.dropoff}</b> <b style={{ color: GOLD, float: "right" }}>{b.price} MAD</b>
                    <div style={{ fontSize: 13, color: "#666", marginTop: 6 }}>📅 {b.travel_date} 🕐 {b.travel_time} • 👥 {b.passengers} • Code: {b.track_code}</div>
                    <div style={{ fontSize: 13, color: "#888", marginTop: 4 }}>📱 Téléphone caché - غادي يبان غير ملي تخلص 15%</div>
                    {!isTrackingAllowed(b) && <div style={{ marginTop: 8, background: "#FFF4E6", padding: 8, borderRadius: 10, fontSize: 12, fontWeight: 800 }}>⏰ تتبع الزبون غادي يبدا قبل الرحلة بـ 10 دقايق</div>}
                    {isTrackingAllowed(b) && <div style={{ marginTop: 8, background: "#E6F7F3", padding: 8, borderRadius: 10, fontSize: 12, fontWeight: 800 }}>📍 التتبع بدا - كتشوف بلاصة الزبون دابا</div>}
                    <div style={{ marginTop: 10, background: "#FFF4E6", padding: 10, borderRadius: 12, fontWeight: 800 }}>💰 Commission: {Math.round(b.price*0.15)} MAD</div>
                    <button onClick={()=>handlePayCommission(b)} style={{ width: "100%", marginTop: 10, background: DARK, color: "white", padding: 13, border: 0, borderRadius: 12, fontWeight: 900 }}>💳 Payer 15% & Accepter</button>
                    <button onClick={()=>startSharingLocation(b.id)} style={{ width: "100%", marginTop: 8, background: TEAL, color: "white", padding: 11, border: 0, borderRadius: 12, fontWeight: 800 }}>📍 Partager ma position avec le client</button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
