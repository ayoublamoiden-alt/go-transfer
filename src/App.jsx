import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, Switch } from 'react-native';

// ===== البيانات =====
const COUNTRIES = [
  { flag: '🇲🇦', code: '+212', name: 'Maroc' },
  { flag: '🇫🇷', code: '+33', name: 'France' },
  { flag: '🇪🇸', code: '+34', name: 'Espagne' },
  { flag: '🇧🇪', code: '+32', name: 'Belgique' },
  { flag: '🇳🇱', code: '+31', name: 'Hollande' },
  { flag: '🇩🇪', code: '+49', name: 'Allemagne' },
  { flag: '🇬🇧', code: '+44', name: 'Angleterre' },
];
const CARS = [
  { id: 'logan', name: 'Dacia Logan', seats: 4, bags: 3, price_extra: 0 },
  { id: 'duster', name: 'Dacia Duster', seats: 4, bags: 3, price_extra: 30 },
  { id: 'trafic', name: 'Renault Trafic Tourisme', seats: 8, bags: 8, price_extra: 0 },
  { id: 'vito', name: '【entity-Mercedes¦canonical_name=Mercedes】 Vito', seats: 7, bags: 7, price_extra: 50 },
];
const ROUTES = [
  { from: "Tamraght", to: "Aéroport Agadir", price: 299, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Taghazout", to: "Aéroport Agadir", price: 299, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir Centre", to: "Aéroport Agadir", price: 190, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Taghazout", price: 200, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Tamraght", price: 200, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Ait Melloul", price: 150, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Inezgane", price: 150, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Crocoparc", price: 250, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Paradise Valley", price: 450, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Imsouane", price: 450, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Tiznit", price: 500, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Taroudant", price: 600, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Legzira / Mirleft", price: 800, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Tafraout", price: 900, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Sidi Ifni", price: 950, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Essaouira", price: 1000, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Marrakech", price: 1400, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Ouarzazate", price: 1800, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Casablanca", price: 2500, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Rabat", price: 2900, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Fès", price: 3200, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Merzouga", price: 3500, car: "Renault Trafic Tourisme", seats: 8 },
  { from: "Agadir", to: "Tanger", price: 3800, car: "Renault Trafic Tourisme", seats: 8 },
];
const MAX_PERSONS = 8;

export default function App() {
  const [screen, setScreen] = useState('splash');
  const [role, setRole] = useState('client');
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [showCountries, setShowCountries] = useState(false);
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState('');
  const [sentOtp, setSentOtp] = useState('');
  const [persons, setPersons] = useState(1);
  const [bags, setBags] = useState(2);
  const [date, setDate] = useState('2026-12-15');
  const [time, setTime] = useState('10:00');
  const [selectedCar, setSelectedCar] = useState(CARS[2]);
  const [selectedRoute, setSelectedRoute] = useState(ROUTES[0]);
  const [payment, setPayment] = useState('cash');
  const [isOnline, setIsOnline] = useState(true);
  const [bookings, setBookings] = useState([
    { id: 1, from: 'Taghazout', to: 'Aéroport Agadir', price: 299, status: 'Terminé', date: '2026-12-10' },
    { id: 2, from: 'Agadir', to: 'Marrakech', price: 1400, status: 'En cours', date: '2026-12-14' },
  ]);
  const [notifications] = useState([
    '✅ حجزك تأكد - Taghazout → Aéroport - 299 DH',
    '🚗 الشيفور جاي ليك - 10 دقايق',
    '⭐ قيم الرحلة ديالك',
  ]);

  const sendWhatsAppOTP = () => {
    if (phone.length < 9) { Alert.alert('GO TRANSFER', 'دخل النمرة صحيحة'); return; }
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setSentOtp(code);
    Alert.alert('WhatsApp', `الكود تصيفط لـ ${country.code}${phone}\nDemo: ${code}`);
  };
  const verifyOTP = () => { if (otp === sentOtp) setScreen('home'); else Alert.alert('GO TRANSFER', 'الكود غالط'); };

  const confirmBooking = () => {
    const total = selectedRoute.price + selectedCar.price_extra;
    const newBooking = { id: bookings.length + 1, from: selectedRoute.from, to: selectedRoute.to, price: total, status: 'En cours', date: date };
    setBookings([newBooking, ...bookings]);
    Alert.alert('GO TRANSFER', `✅ حجزك تأكد!\n${selectedRoute.from} → ${selectedRoute.to}\n${selectedCar.name} - ${persons} أشخاص - ${bags} شنط\n${date} ${time}\nPaiement: ${payment}\nTotal: ${total} DH`);
    setScreen('history');
  };

  // ===== SPLASH =====
  if (screen === 'splash') {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.bigLogo}>GO TRANSFER</Text>
        <Text style={styles.slogan}>✨ Votre Voyage, Notre Priorité</Text>
        <TouchableOpacity style={styles.goldBtn} onPress={() => setScreen('role')}><Text style={styles.btnText}>ابدأ - Commencer</Text></TouchableOpacity>
      </View>
    );
  }

  // ===== ROLE =====
  if (screen === 'role') {
    return (
      <View style={styles.container}>
        <Text style={styles.logo}>GO TRANSFER</Text><Text style={styles.slogan}>✨ Votre Voyage, Notre Priorité</Text>
        <Text style={styles.label}>شكون نتا؟</Text>
        <TouchableOpacity style={[styles.roleCard, role === 'client' && styles.selected]} onPress={() => setRole('client')}><Text style={styles.carName}>👤 Client</Text><Text style={styles.carInfo}>بغيت نمشي - نحجز Transfer</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.roleCard, role === 'chauffeur' && styles.selected]} onPress={() => setRole('chauffeur')}><Text style={styles.carName}>🚗 Chauffeur</Text><Text style={styles.carInfo}>بغيت نخدم - نقبل الطلبات - Renault Trafic</Text></TouchableOpacity>
        <TouchableOpacity style={styles.goldBtn} onPress={() => setScreen('login')}><Text style={styles.btnText}>كمل - {role === 'client' ? 'Client' : 'Chauffeur'}</Text></TouchableOpacity>
      </View>
    );
  }

  // ===== LOGIN =====
  if (screen === 'login') {
    return (
      <View style={styles.container}>
        <Text style={styles.logo}>GO TRANSFER</Text><Text style={styles.slogan}>✨ Votre Voyage, Notre Priorité</Text>
        <Text style={styles.label}>الاسم الكامل</Text>
        <TextInput style={styles.input} placeholder="مثلا: Ayoub Lamoid" value={name} onChangeText={setName} />
        <Text style={styles.label}>رقم الهاتف - {role} - الزبون يختار البلد</Text>
        <View style={styles.phoneRow}>
          <TouchableOpacity style={styles.countryBtn} onPress={() => setShowCountries(!showCountries)}><Text style={styles.countryText}>{country.flag} {country.code} ▼</Text></TouchableOpacity>
          <TextInput style={styles.phoneInput} placeholder="612345678" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
        </View>
        {showCountries && <View style={styles.countryList}>{COUNTRIES.map((c) => (<TouchableOpacity key={c.code} style={styles.countryItem} onPress={() => { setCountry(c); setShowCountries(false); }}><Text style={styles.countryText}>{c.flag} {c.name} {c.code}</Text></TouchableOpacity>))}</View>}
        <TouchableOpacity style={styles.goldBtn} onPress={sendWhatsAppOTP}><Text style={styles.btnText}>صيفط الكود في WhatsApp</Text></TouchableOpacity>
        <TextInput style={styles.input} placeholder="الكود من WhatsApp - 6 أرقام" keyboardType="number-pad" value={otp} onChangeText={setOtp} />
        <TouchableOpacity style={styles.blackBtn} onPress={verifyOTP}><Text style={styles.btnText}>دخول</Text></TouchableOpacity>
      </View>
    );
  }

  // ===== DASHBOARD CHAUFFEUR =====
  if (screen === 'driver') {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.logo}>GO TRANSFER - Chauffeur</Text><Text style={styles.slogan}>✨ Votre Voyage, Notre Priorité</Text>
        <View style={styles.card}><Text style={styles.carName}>أنت {isOnline ? 'En ligne 🟢' : 'Hors ligne 🔴'}</Text><Switch value={isOnline} onValueChange={setIsOnline} thumbColor="#D4AF37" /></View>
        <Text style={styles.label}>طلبات جديدة</Text>
        {bookings.map((b) => (
          <View key={b.id} style={styles.card}>
            <Text style={styles.carName}>{b.from} → {b.to}</Text><Text style={styles.carInfo}>{b.date} - {b.price} DH - {b.status}</Text>
            <View style={styles.row}><TouchableOpacity style={styles.goldBtnSmall} onPress={() => Alert.alert('GO TRANSFER', 'قبلتي الطلب ✅')}><Text style={styles.btnTextSmall}>Accepter ✅</Text></TouchableOpacity><TouchableOpacity style={styles.blackBtnSmall} onPress={() => Alert.alert('GO TRANSFER', 'رفضتي الطلب')}><Text style={styles.btnTextWhite}>Refuser ❌</Text></TouchableOpacity></View>
          </View>
        ))}
        <TouchableOpacity style={styles.goldBtn} onPress={() => setScreen('home')}><Text style={styles.btnText}>رجع للحجز</Text></TouchableOpacity>
        <BottomNav screen={screen} setScreen={setScreen} role={role} />
      </ScrollView>
    );
  }

  // ===== HOME / BOOKING =====
  if (screen === 'home') {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.logo}>GO TRANSFER</Text><Text style={styles.slogan}>✨ Votre Voyage, Notre Priorité - {name || 'Client'}</Text>
        <Text style={styles.label}>🗺️ Map - منين لفين</Text>
        <View style={styles.mapBox}><Text style={styles.mapText}>🗺️ Agadir - Taghazout - Tamraght - Aéroport{'\n'}الخريطة هنا - GPS</Text></View>
        <Text style={styles.label}>ختار الوجهة - ONDA + 299 DH</Text>
        {ROUTES.map((r, i) => (
          <TouchableOpacity key={i} style={[styles.card, selectedRoute === r && styles.selected]} onPress={() => setSelectedRoute(r)}>
            <Text style={styles.carName}>{r.from} → {r.to}</Text><Text style={styles.carInfo}>{r.car} - {r.seats} أشخاص</Text><Text style={styles.price}>{r.price} DH</Text>
          </TouchableOpacity>
        ))}
        <Text style={styles.label}>عدد الأشخاص - الحد 8 - 9 ما كايناش</Text>
        <View style={styles.personsRow}>
          <TouchableOpacity style={[styles.pmBtn, persons === 1 && styles.disabled]} onPress={() => persons > 1 && setPersons(persons - 1)}><Text style={styles.pmText}>-</Text></TouchableOpacity>
          <Text style={styles.personsText}>{persons} / 8</Text>
          <TouchableOpacity style={[styles.pmBtn, persons === 8 && styles.disabled]} onPress={() => persons < 8 && setPersons(persons + 1)}><Text style={styles.pmText}>+</Text></TouchableOpacity>
        </View>
        {persons === 8 && <Text style={styles.maxText}>وصلتي للحد الأعلى - 8 أشخاص</Text>}
        <Text style={styles.label}>عدد الشنط</Text>
        <View style={styles.personsRow}>
          <TouchableOpacity style={styles.pmBtn} onPress={() => bags > 0 && setBags(bags - 1)}><Text style={styles.pmText}>-</Text></TouchableOpacity>
          <Text style={styles.personsText}>{bags} شنط</Text>
          <TouchableOpacity style={styles.pmBtn} onPress={() => setBags(bags + 1)}><Text style={styles.pmText}>+</Text></TouchableOpacity>
        </View>
        <Text style={styles.label}>التاريخ و الوقت</Text>
        <View style={styles.row}><TextInput style={[styles.input, { flex: 1 }]} value={date} onChangeText={setDate} /><TextInput style={[styles.input, { flex: 1 }]} value={time} onChangeText={setTime} /></View>
        <Text style={styles.label}>ختار السيارة - Renault Trafic في خانة السيارات</Text>
        {CARS.map((car) => (
          <TouchableOpacity key={car.id} style={[styles.card, selectedCar.id === car.id && styles.selected]} onPress={() => setSelectedCar(car)}>
            <Text style={styles.carName}>{car.name}</Text><Text style={styles.carInfo}>{car.seats} أشخاص - {car.bags} شنط {car.price_extra > 0 ? `+ ${car.price_extra} DH` : ''}</Text>
          </TouchableOpacity>
        ))}
        <Text style={styles.label}>Paiement - الخلاص</Text>
        <View style={styles.row}>
          <TouchableOpacity style={[styles.payBtn, payment === 'cash' && styles.selected]} onPress={() => setPayment('cash')}><Text style={styles.carName}>💵 Cash</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.payBtn, payment === 'carte' && styles.selected]} onPress={() => setPayment('carte')}><Text style={styles.carName}>💳 Carte</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.payBtn, payment === 'paypal' && styles.selected]} onPress={() => setPayment('paypal')}><Text style={styles.carName}>🅿️ PayPal</Text></TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.goldBtn} onPress={confirmBooking}><Text style={styles.btnText}>أكد الحجز - {selectedRoute.price + selectedCar.price_extra} DH</Text></TouchableOpacity>
        <BottomNav screen={screen} setScreen={setScreen} role={role} />
      </ScrollView>
    );
  }

  // ===== HISTORY =====
  if (screen === 'history') {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.logo}>Historique</Text><Text style={styles.slogan}>✨ Votre Voyage, Notre Priorité</Text>
        {bookings.map((b) => (
          <View key={b.id} style={styles.card}><Text style={styles.carName}>{b.from} → {b.to}</Text><Text style={styles.carInfo}>{b.date} - {b.status}</Text><Text style={styles.price}>{b.price} DH</Text><TouchableOpacity onPress={() => Alert.alert('GO TRANSFER', 'عاود نفس الحجز؟')}><Text style={styles.goldText}>عاود نفس الحجز ↻</Text></TouchableOpacity></View>
        ))}
        <BottomNav screen={screen} setScreen={setScreen} role={role} />
      </ScrollView>
    );
  }

  // ===== NOTIFICATIONS / PROFIL =====
  if (screen === 'notif') {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.logo}>Notifications</Text>
        {notifications.map((n, i) => (<View key={i} style={styles.card}><Text style={styles.carName}>{n}</Text></View>))}
        <BottomNav screen={screen} setScreen={setScreen} role={role} />
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>Profil - {role}</Text><Text style={styles.slogan}>✨ Votre Voyage, Notre Priorité</Text>
      <Text style={styles.label}>الاسم</Text><TextInput style={styles.input} value={name} onChangeText={setName} placeholder="الاسم" />
      <Text style={styles.label}>النمرة</Text><Text style={styles.carInfo}>{country.code}{phone}</Text>
      <Text style={styles.label}>السيارة - إلا كنت Chauffeur</Text><Text style={styles.carInfo}>Renault Trafic Tourisme - 8 أشخاص</Text>
      <TouchableOpacity style={styles.goldBtn} onPress={() => Alert.alert('GO TRANSFER', 'Profil تحفظ ✅')}><Text style={styles.btnText}>حفظ Profil</Text></TouchableOpacity>
      <TouchableOpacity style={styles.blackBtn} onPress={() => setScreen('role')}><Text style={styles.btnTextWhite}>خروج - Déconnexion</Text></TouchableOpacity>
      <BottomNav screen={screen} setScreen={setScreen} role={role} />
    </ScrollView>
  );
}

function BottomNav({ screen, setScreen, role }) {
  return (
    <View style={styles.nav}>
      <TouchableOpacity onPress={() => setScreen('home')}><Text style={styles.navText}>🏠 Home</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => setScreen('history')}><Text style={styles.navText}>📋 Historique</Text></TouchableOpacity>
      {role === 'chauffeur' && <TouchableOpacity onPress={() => setScreen('driver')}><Text style={styles.navText}>🚗 Chauffeur</Text></TouchableOpacity>}
      <TouchableOpacity onPress={() => setScreen('notif')}><Text style={styles.navText}>🔔 Notif</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => setScreen('profil')}><Text style={styles.navText}>👤 Profil</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F1E', padding: 20 },
  center: { justifyContent: 'center', alignItems: 'center' },
  bigLogo: { fontSize: 42, fontWeight: 'bold', color: '#fff', textAlign: 'center' },
  logo: { fontSize: 30, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginTop: 20 },
  slogan: { color: '#D4AF37', textAlign: 'center', marginBottom: 20, fontSize: 15 },
  label: { color: '#fff', fontSize: 16, marginVertical: 10, fontWeight: 'bold' },
  phoneRow: { flexDirection: 'row', gap: 10 },
  countryBtn: { backgroundColor: '#1A2233', padding: 15, borderRadius: 10, borderWidth: 1, borderColor: '#D4AF37' },
  countryText: { color: '#fff', fontSize: 16 },
  phoneInput: { flex: 1, backgroundColor: '#fff', borderRadius: 10, padding: 15, fontSize: 16 },
  countryList: { backgroundColor: '#1A2233', borderRadius: 10, marginTop: 10 },
  countryItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#333' },
  input: { backgroundColor: '#fff', borderRadius: 10, padding: 15, marginTop: 10, fontSize: 16 },
  goldBtn: { backgroundColor: '#D4AF37', padding: 15, borderRadius: 10, marginTop: 20, alignItems: 'center' },
  goldBtnSmall: { backgroundColor: '#D4AF37', padding: 10, borderRadius: 8, flex: 1, alignItems: 'center' },
  blackBtn: { backgroundColor: '#000', padding: 15, borderRadius: 10, marginTop: 10, alignItems: 'center', borderWidth: 1, borderColor: '#D4AF37' },
  blackBtnSmall: { backgroundColor: '#333', padding: 10, borderRadius: 8, flex: 1, alignItems: 'center' },
  btnText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  btnTextSmall: { color: '#000', fontWeight: 'bold' },
  btnTextWhite: { color: '#fff', fontWeight: 'bold' },
  personsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 20, marginVertical: 10 },
  pmBtn: { backgroundColor: '#D4AF37', width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  disabled: { backgroundColor: '#555', opacity: 0.5 },
  pmText: { fontSize: 24, fontWeight: 'bold' },
  personsText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  maxText: { color: '#D4AF37', textAlign: 'center' },
  card: { backgroundColor: '#1A2233', padding: 15, borderRadius: 12, marginVertical: 5 },
  roleCard: { backgroundColor: '#1A2233', padding: 20, borderRadius: 12, marginVertical: 5 },
  selected: { borderWidth: 2, borderColor: '#D4AF37' },
  carName: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
  carInfo: { color: '#ccc', marginTop: 5 },
  price: { color: '#D4AF37', fontSize: 16, fontWeight: 'bold', marginTop: 5 },
  goldText: { color: '#D4AF37', marginTop: 8, fontWeight: 'bold' },
  row: { flexDirection: 'row', gap: 10, marginVertical: 5 },
  payBtn: { flex: 1, backgroundColor: '#1A2233', padding: 15, borderRadius: 10, alignItems: 'center' },
  mapBox: { backgroundColor: '#1A2233', padding: 20, borderRadius: 12, borderWidth: 1, borderColor: '#D4AF37' },
  mapText: { color: '#fff', textAlign: 'center', lineHeight: 22 },
  nav: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30, paddingTop: 15, borderTopWidth: 1, borderTopColor: '#333' },
  navText: { color: '#D4AF37', fontSize: 13, fontWeight: 'bold' },
});
