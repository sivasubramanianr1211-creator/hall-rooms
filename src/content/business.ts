// Business basics. Leave a field empty ("" / null / []) until it is confirmed:
// empty fields are hidden on the live site and shown as "To add" in `npm run dev`.
// Text fields take { en, ta }; an empty `ta` falls back to English.

import { tx, type Locale, type Text } from "@/lib/i18n";

export const business = {
  brandName: { en: "Raja Valampuri", ta: "ராஜா வலம்புரி" } as Text,
  fullName: { en: "Raja Valampuri Hall & Rooms", ta: "ராஜா வலம்புரி மண்டபம் & அறைகள்" } as Text,
  legalName: "", // name on GST / licences, if different from the brand
  tagline: { en: "Hall & Rooms", ta: "மண்டபம் & அறைகள்" } as Text,
  logo: "/brand/logo-horizontal.svg", // header logo; all versions are in public/brand/
  established: null as number | null, // year

  address: {
    line1: { en: "No. 1014, Kundrakudi Road", ta: "எண் 1014, குன்றக்குடி சாலை" } as Text,
    line2: { en: "Kundrakudi–Karaikudi Bypass", ta: "குன்றக்குடி – காரைக்குடி புறவழிச்சாலை" } as Text,
    city: { en: "Kundrakudi", ta: "குன்றக்குடி" } as Text,
    district: { en: "Sivaganga", ta: "சிவகங்கை" } as Text,
    state: { en: "Tamil Nadu", ta: "தமிழ்நாடு" } as Text,
    pin: "630206",
  },
  // Pin of the Google Business Profile listing.
  geo: { lat: 10.1057013, lng: 78.7051439 },
  // Google Maps "Share" link for the listing: opens it (name, reviews,
  // directions) in the Maps app on phones and in the browser on desktop.
  mapsUrl: "https://maps.app.goo.gl/kYaEKtKDanvyS6Jv6",
  // Same listing as Google's "Embed a map" builds it: the !1s… id pins the
  // business card, !5e1 is satellite view.
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500!2d78.7051439!3d10.1057013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0061e17c9e9207%3A0x866c7140073e9a67!2sRaja%20Valampuri%20Hall%20%26%20Rooms!5e1!3m2!1sen!2sin!4v1764500000000!5m2!1sen!2sin",
  landmarks: [
    { en: "Opposite the nursery", ta: "நர்சரி எதிரில்" },
    { en: "Near the Bharat Petroleum petrol pump", ta: "பாரத் பெட்ரோலியம் பெட்ரோல் பங்க் அருகில்" },
  ] as Text[],
  // Road distance from the venue. null = not confirmed yet.
  distances: [
    { place: { en: "Kundrakudi bus stand", ta: "குன்றக்குடி பேருந்து நிலையம்" }, km: 1.4 },
    { place: { en: "Kundrakudi Murugan temple", ta: "குன்றக்குடி முருகன் கோயில்" }, km: 1.8 },
    { place: { en: "Pillayarpatti", ta: "பிள்ளையார்பட்டி" }, km: 4 },
    { place: { en: "Karaikudi", ta: "காரைக்குடி" }, km: 7 },
    { place: { en: "Karaikudi railway station", ta: "காரைக்குடி ரயில் நிலையம்" }, km: null },
    { place: { en: "Nearest airport", ta: "அருகிலுள்ள விமான நிலையம்" }, km: null },
  ] as { place: Text; km: number | null }[],

  phones: ["+91 70103 06600", "+91 73959 79191"], // first one is the main number
  whatsapp: "", // digits with country code, e.g. "919876543210"
  email: "rajavalampuri210@gmail.com",
  contacts: [] as { name: Text; role: Text; phone: string }[], // booking / enquiry people

  gstin: "",
  licences: [] as { name: Text; number: string }[], // e.g. trade licence, FSSAI

  social: {
    facebook: "",
    instagram: "",
    youtube: "",
  },
  googleBusinessUrl: "https://maps.app.goo.gl/kYaEKtKDanvyS6Jv6",
  googleReviewsUrl: "https://maps.app.goo.gl/kYaEKtKDanvyS6Jv6", // listing, where guests read and write reviews
};

export function fullAddress(lang: Locale) {
  const a = business.address;
  const state = tx(a.state, lang);
  return [tx(a.line1, lang), tx(a.line2, lang), tx(a.city, lang), tx(a.district, lang), [state, a.pin].filter(Boolean).join(" ")]
    .filter(Boolean)
    .join(", ");
}
