/* =====================================================================
   ADVIC MEDICARE – STORE SETTINGS
   This is the only file you need to edit to change store details,
   brands and products. Save, push to GitHub, and Vercel updates the site.
   ===================================================================== */

window.STORE = {
  name: "Advic Medicare",
  tagline: "Care you can trust",
  whatsapp: "923000000000",            // WhatsApp number with country code, no + or spaces (e.g. 923001234567)
  phone: "+92 300 0000000",            // number shown on the site
  email: "info@advicmedicare.com",     // [CHANGE] your email
  address: "[Your shop address], [City], Pakistan",
  hours: "Mon – Sat, 10:00 am – 7:00 pm",
  currency: "Rs",
  announcement: "Delivery all over Pakistan · Order online or visit our store",
  social: { facebook: "", instagram: "", tiktok: "" }   // paste full links, leave "" to hide
};

/* ---------- CATEGORIES ---------- */
window.CATEGORIES = [
  { id: "bedsheets", name: "Bedsheets", icon: "sheet" },
  { id: "patient-gowns", name: "Patient Gowns", icon: "gown" },
  { id: "surgical-gowns", name: "Surgical Gowns", icon: "surg" },
  { id: "scrubs-uniforms", name: "Scrubs & Uniforms", icon: "scrub" },
  { id: "drapes-ot-linen", name: "Drapes & OT Linen", icon: "drape" },
  { id: "towels-blankets", name: "Towels, Blankets & Pillows", icon: "blanket" }
];

/* ---------- BRANDS ----------
   logo: path to an image in assets/img (or null to show the brand name)
   color: the colour used for this brand's banner on its page          */
window.BRANDS = [
  { id: "am-surgical", name: "AM Surgical", logo: "assets/img/logo-mark.jpg", color: "#002E70",
    about: "Our own label: hospital linen and theatre wear made for daily hospital use." },
  { id: "brand-2", name: "Brand 2", logo: null, color: "#0B4FB3",
    about: "[Write one or two lines about this brand.]" },
  { id: "brand-3", name: "Brand 3", logo: null, color: "#1E6FD9",
    about: "[Write one or two lines about this brand.]" }
];

/* ---------- PRODUCTS ----------
   id:        short unique name used in the link (letters, numbers, dashes)
   price:     number in Rupees, e.g. 1450. Use null to show "Ask for price".
   oldPrice:  optional crossed-out price for a sale
   images:    list of image paths, e.g. ["assets/img/products/bedsheet-1.jpg"]. Empty = icon.
   sizes:     options the customer picks from (empty list = no choice)
   tag:       optional label on the card, e.g. "Best seller", "New"          */
window.PRODUCTS = [
  { id: "am-hospital-bedsheet", name: "Hospital Bedsheet", brand: "am-surgical", category: "bedsheets",
    price: null, sizes: ["Single", "Double", "ICU bed"], tag: "Best seller", images: [],
    description: "Durable hospital bedsheet for wards and private rooms. Made to stay soft through repeated hot washing.",
    features: ["Hospital-grade fabric", "Hemmed edges", "Available in standard and custom sizes", "Bulk pricing available"] },
  { id: "am-patient-gown", name: "Patient Gown", brand: "am-surgical", category: "patient-gowns",
    price: null, sizes: ["S", "M", "L", "XL", "XXL"], tag: "", images: [],
    description: "Comfortable, easy-open patient gown with back ties for examinations and ward stays.",
    features: ["Soft breathable fabric", "Back tie closure", "Easy to wash", "Adult sizes"] },
  { id: "am-surgical-gown", name: "Surgical Gown", brand: "am-surgical", category: "surgical-gowns",
    price: null, sizes: ["M", "L", "XL"], tag: "", images: [],
    description: "Theatre gown for surgeons and OT staff, with full-length sleeves and cuffs.",
    features: ["Full sleeves with cuffs", "Wrap-around back", "Reusable", "Bulk orders welcome"] },
  { id: "am-scrub-suit", name: "Scrub Suit", brand: "am-surgical", category: "scrubs-uniforms",
    price: null, sizes: ["S", "M", "L", "XL", "XXL"], tag: "New", images: [],
    description: "Two-piece scrub suit (top and trousers) for doctors, nurses and staff.",
    features: ["V-neck top", "Drawstring trousers", "Pockets", "Logo embroidery on bulk orders"] },

  { id: "b2-fitted-bedsheet", name: "Fitted Bedsheet", brand: "brand-2", category: "bedsheets",
    price: null, sizes: ["Single", "Double"], tag: "", images: [],
    description: "Elastic fitted sheet that stays in place on hospital and clinic beds.",
    features: ["Elastic corners", "Easy to change", "Machine washable"] },
  { id: "b2-pillow-cover", name: "Pillow Cover", brand: "brand-2", category: "towels-blankets",
    price: null, sizes: ["Standard"], tag: "", images: [],
    description: "Hospital pillow cover for wards and private rooms.",
    features: ["Envelope closure", "Soft fabric", "Machine washable"] },
  { id: "b2-hospital-blanket", name: "Hospital Blanket", brand: "brand-2", category: "towels-blankets",
    price: null, sizes: ["Single", "Double"], tag: "", images: [],
    description: "Warm, lightweight blanket suitable for wards and patient rooms.",
    features: ["Lightweight and warm", "Durable edges", "Machine washable"] },
  { id: "b2-bath-towel", name: "Bath Towel", brand: "brand-2", category: "towels-blankets",
    price: null, sizes: ["Medium", "Large"], tag: "", images: [],
    description: "Absorbent cotton towel for hospitals, clinics and home care.",
    features: ["Absorbent", "Quick drying", "Durable"] },

  { id: "b3-ot-drape", name: "OT Drape", brand: "brand-3", category: "drapes-ot-linen",
    price: null, sizes: ["Small", "Medium", "Large"], tag: "", images: [],
    description: "Surgical drape for operating theatres and procedure rooms.",
    features: ["Available with or without hole", "Reusable", "Multiple sizes"] },
  { id: "b3-lab-coat", name: "Lab Coat", brand: "brand-3", category: "scrubs-uniforms",
    price: null, sizes: ["S", "M", "L", "XL"], tag: "", images: [],
    description: "Classic white lab coat for doctors, students and lab staff.",
    features: ["Front buttons", "Three pockets", "Name embroidery available"] },
  { id: "b3-instrument-wrap", name: "Instrument Wrap", brand: "brand-3", category: "drapes-ot-linen",
    price: null, sizes: ["Medium", "Large"], tag: "", images: [],
    description: "Wrap for surgical instruments and sets.",
    features: ["Double layer", "Reusable", "Multiple sizes"] },
  { id: "b3-children-patient-gown", name: "Children's Patient Gown", brand: "brand-3", category: "patient-gowns",
    price: null, sizes: ["2–4 yrs", "5–8 yrs", "9–12 yrs"], tag: "", images: [],
    description: "Soft, easy-open patient gown in children's sizes.",
    features: ["Gentle fabric", "Easy tie closure", "Children's sizes"] }
];
