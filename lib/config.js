// Klinik ayarları — başka bir klinik için sadece bu dosyayı değiştirmen yeterli.
const CLINIC = {
  name: "Atakule Dent",
  fullName: "Atakule Dent Ağız ve Diş Sağlığı Polikliniği",
  phoneDisplay: "0534 506 33 68",
  phoneIntl: "905345063368",
  address: "Aziziye Mah. Ahenk Sk. No:7/B, 06690 Çankaya / Ankara",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=39.8925641,32.8547828",
  website: "https://www.atakuledent.com",
  doctors: "Dt. Özgür Önder (kurucu hekim; implant, protez, estetik) ve Dt. İrem Önder (zirkonyum, implant, estetik, gömülü diş cerrahisi, çocuk hastalar)",
  // Anlaşmalı kurumlar — klinikten kesin liste ve koşullar alınmalı
  agreements: ["Bakanlıklar", "Yargıtay", "DSİ", "TOBB", "OYAK", "ABAYS"],
  // Google yorum linki: Google İşletme Profili → "Yorum iste" → linki kopyala
  reviewUrl: process.env.GOOGLE_REVIEW_URL || "",
  // 0=Pazar ... 6=Cumartesi → [açılış saati, kapanış saati]; null = kapalı  (Google Haritalar'dan; klinikle teyit et)
  hours: { 0: null, 1: [10, 20], 2: [10, 20], 3: [10, 20], 4: [10, 20], 5: [10, 20], 6: [10, 18] },
  breaks: [],          // örn. [{ from: "13:00", to: "14:00" }]
  slotStep: 30,
  minLeadMinutes: 60,
  maxDaysAhead: 30,
};

// dur = randevunun takvimde kaplayacağı süre (dakika); recall = 6 ay sonra kontrol çağrısı gönderilsin mi
const TREATMENTS = {
  muayene:    { name: "Muayene / ilk görüşme", dur: 30, recall: true },
  implant:    { name: "İmplant", dur: 60 },
  all_on_4:   { name: "All-on-4 ön görüşme", dur: 45 },
  gulus:      { name: "Gülüş tasarımı / zirkonyum", dur: 60 },
  ortodonti:  { name: "Ortodonti (diş teli / şeffaf plak)", dur: 30 },
  temizlik:   { name: "Diş taşı temizliği", dur: 30, recall: true },
  beyazlatma: { name: "Diş beyazlatma", dur: 60 },
  kanal:      { name: "Kanal tedavisi", dur: 60 },
  dolgu:      { name: "Dolgu", dur: 45 },
  gomulu:     { name: "Gömülü diş / diş çekimi", dur: 60 },
  cocuk:      { name: "Çocuk diş hekimliği", dur: 30, recall: true },
};

module.exports = { CLINIC, TREATMENTS };
