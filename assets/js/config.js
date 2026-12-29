/* =====================================================================
   ADVIC MEDICARE – STORE SETTINGS
   This is the only file you need to edit to change store details,
   categories, brands and products. Save, push to GitHub, and Vercel
   updates the live site.
   ===================================================================== */

/* ---------- GOOGLE SHEET ----------
   Paste your Apps Script "Web app URL" here to load products, categories, collections,
   reviews and store details from your Google Sheet. Leave it empty to use the lists in this file. */
window.SHEET_URL = "https://script.google.com/macros/s/AKfycbxiwVT8EU6AIDr2NfZpwVvewsBgq0gc4q9En2TCdd-rzHmue8FkrJdZYIrNWqQ7cNbfQw/exec";

window.STORE = {
  name: "Advic Medicare",
  tagline: "Care you can trust",
  whatsapp: "923066257846",            // WhatsApp number with country code, no + or spaces
  phone: "0306-6257846",               // number shown on the site
  email: "",                           // add your email here to show it on the site, e.g. "info@advicmedicare.org"
  address: "House No. 804, Qazi Street, New Afzal Town, Scheme 3, Rawalpindi",
  hours: "",                           // optional, e.g. "Mon – Sat, 10:00 am – 7:00 pm"
  currency: "Rs",
  announcement: "Delivery all over Pakistan · All items can be made in customized sizes",
  customNote: "All items can be manufactured in customized sizes.",
  social: { facebook: "", instagram: "", tiktok: "" }   // paste full links, leave "" to hide
};

/* ---------- CATEGORIES (in the order they appear) ----------
   short: shorter name used in menus, filters and the footer
   icon: sheet | gown | surg | scrub | coat | drape | towel | blanket | pillow | eye | kit | curtain */
window.CATEGORIES = [
  { id: "disposable-gowns", name: "Disposable Gowns", short: "Disposable Gowns", icon: "surg" },
  { id: "reusable-gowns", name: "Reusable Gowns", short: "Reusable Gowns", icon: "gown" },
  { id: "disposable-bedsheets", name: "Disposable Bedsheets", short: "Disposable Bedsheets", icon: "sheet" },
  { id: "reusable-bedsheets", name: "Reusable Bedsheets", short: "Reusable Bedsheets", icon: "pillow" },
  { id: "drape-sheets-non-woven", name: "Drape Sheets & Towels – Non Woven", short: "Non-Woven Drapes", icon: "drape" },
  { id: "drape-sheets-absorbent", name: "Drape Sheets & OT Towels – Absorbent", short: "Absorbent OT Towels", icon: "towel" },
  { id: "drape-sheets-reusable", name: "Drape Sheets & OT Towels – Reusable", short: "Reusable OT Towels", icon: "blanket" },
  { id: "eye-drapes", name: "Eye Drapes", short: "Eye Drapes", icon: "eye" },
  { id: "surgical-drape-sheets", name: "Surgical Drape Sheets", short: "Surgical Drapes", icon: "drape" },
  { id: "surgical-drape-packs", name: "Surgical Drape Packs & Kits", short: "Drape Packs & Kits", icon: "kit" },
  { id: "hospital-dresses-blankets", name: "Hospital Dresses & Blankets", short: "Dresses & Blankets", icon: "scrub" }
];

/* ---------- HOME PAGE BANNER SLIDER ----------
   The current slide fills the banner; the next slides wait as small cards and grow into the banner.
   image:   a product poster or banner photo (tall posters work well)
   label:   short name shown on the small card
   buttons: [["Button text", "link"], ...]  – use "whatsapp" as the link to open WhatsApp
   (When the Google Sheet is connected, the Slides tab there is used instead.)            */
window.SLIDES = [
  { image: "assets/img/products/disposable-surgical-gown-1.jpg", label: "Surgical Gown", eyebrow: "Disposable gowns",
    title: "Surgical gowns from 20 to 70 GSM", text: "Sterilized, non-woven gowns in M to XXL. Delivered all over Pakistan.",
    buttons: [["Shop gowns", "shop.html?category=disposable-gowns"], ["Bulk quote", "bulk-orders.html"]] },
  { image: "assets/img/products/disposable-bedsheet-1.jpg", label: "Bedsheet", eyebrow: "Bedsheets",
    title: "Disposable bedsheets with pillow cover", text: "30, 40 and 50 GSM in blue or white. Hygienic, soft and fluid resistant.",
    buttons: [["Shop bedsheets", "shop.html?category=disposable-bedsheets"], ["Bulk quote", "bulk-orders.html"]] },
  { image: "assets/img/products/c-section-drape-pack-1.jpg", label: "C-Section Pack", eyebrow: "Operation theatre",
    title: "Surgical drape packs & kits", text: "Ready-to-use sterile packs for C-section, orthopedic, ENT, ophthalmic and more.",
    buttons: [["Shop drape packs", "shop.html?category=surgical-drape-packs"], ["Ask for a custom kit", "whatsapp"]] },
  { image: "assets/img/products/surgeon-gown-zeen-1.jpg", label: "Reusable Gown", eyebrow: "Reusable range",
    title: "Reusable gowns & OT towels", text: "Green and blue surgeon gowns and Zeen OT towels in standard and custom sizes.",
    buttons: [["Shop reusable gowns", "shop.html?category=reusable-gowns"], ["Bulk quote", "bulk-orders.html"]] },
  { image: "assets/img/products/reinforced-surgical-gown-1.jpg", label: "Reinforced Gown", eyebrow: "Maximum protection",
    title: "Reinforced surgical gown XXL", text: "70 GSM reinforced gown for long and demanding procedures.",
    buttons: [["View product", "product.html?id=reinforced-surgical-gown"], ["Ask price on WhatsApp", "whatsapp"]] }
];

/* ---------- HOME PAGE PRODUCT SECTIONS ----------
   Each section shows up to 4 products from the listed categories. */
window.HOME_SECTIONS = [
  { title: "Surgical & Patient Gowns", short: "Gowns", eyebrow: "Gowns", about: "Disposable gowns from 20 to 70 GSM, and reusable surgeon gowns in PC, cotton and Zeen fabric.", categories: ["disposable-gowns", "reusable-gowns"], link: "shop.html?category=disposable-gowns" },
  { title: "Hospital Bedsheets", short: "Bedsheets", eyebrow: "Bedsheets", about: "Disposable bedsheets with pillow cover, and reusable bedsheets in blue and white.", categories: ["disposable-bedsheets", "reusable-bedsheets"], link: "shop.html?category=disposable-bedsheets" },
  { title: "Drape Sheets & OT Towels", short: "Drape Sheets & OT Towels", eyebrow: "Drapes & towels", about: "Non-woven, absorbent and reusable Zeen drape sheets in four standard sizes.", categories: ["drape-sheets-non-woven", "drape-sheets-absorbent", "drape-sheets-reusable", "eye-drapes"], link: "shop.html?category=drape-sheets-non-woven" },
  { title: "Surgical Drapes, Packs & Kits", short: "Surgical Drape Packs & Kits", eyebrow: "Operation theatre", about: "Procedure drapes and complete drape packs for C-section, orthopedic, ophthalmic, spinal and more.", categories: ["surgical-drape-sheets", "surgical-drape-packs"], link: "shop.html?category=surgical-drape-packs" },
  { title: "Hospital Dresses & Blankets", short: "Hospital Dresses & Blankets", eyebrow: "Staff & patients", about: "Doctor scrubs, lab coats, staff and patient dresses, hospital blankets and curtains.", categories: ["hospital-dresses-blankets"], link: "shop.html?category=hospital-dresses-blankets" }
];

/* ---------- FEATURED PRODUCTS ----------
   The 8 products shown in the "Featured products" slider on the home page (product ids from the list below). */
window.FEATURED = [
  "disposable-gown", "disposable-surgical-gown", "surgeon-gown-zeen", "disposable-bedsheet",
  "bedsheet-cotton", "drape-sheet-absorbent", "c-section-drape-pack", "hospital-blanket"
];

/* ---------- CUSTOMER REVIEWS ----------
   Add only real reviews from your customers (with their permission).
   While this list is empty, the home page shows a "Share your review on WhatsApp" box instead.
   Format:
   { name: "Customer name", role: "City or hospital (optional)", rating: 5, text: "What they said." },  */
window.REVIEWS = [
];

/* ---------- BRANDS ----------
   logo: path to an image in assets/img (or null to show the brand name)
   color: the colour used for this brand's banner on its page          */
window.BRANDS = [
  { id: "am-surgical", name: "AM Surgical", logo: "assets/img/logo-mark.jpg", color: "#002E70",
    about: "Disposable and reusable surgical gowns, drapes, bedsheets and hospital linen by Advic Medicare. All items can be made in customized sizes." }
];

/* ---------- PRODUCTS ----------
   id:        short unique name used in the link (letters, numbers, dashes)
   price:     number in Rupees, e.g. 1450. Use null to show "Ask for price".
   oldPrice:  optional crossed-out price for a sale
   options:   choices the customer picks, e.g. [{ name: "Colour", values: ["Blue", "White"] }]
   images:    list of image paths, e.g. ["assets/img/products/gown-1.jpg"]. Empty = icon.
   tag:       optional label on the card, e.g. "Best seller", "New"
   icon:      optional icon name (see CATEGORIES) when no photo is added          */
const B = "am-surgical";
const SIZES_STD = ["75×90 cm", "100×100 cm", "100×150 cm", "150×250 cm"];
const CUSTOM = "Customized sizes available";

window.PRODUCTS = [
  /* 1. GOWNS – DISPOSABLE */
  { id: "disposable-gown", name: "Disposable Gown", brand: B, category: "disposable-gowns", price: null, tag: "Popular", icon: "surg",
    options: [{ name: "GSM", values: ["20 GSM", "30 GSM", "40 GSM"] }],
    description: "Single-use disposable gown, available in 20, 30 and 40 GSM.",
    features: ["20 / 30 / 40 GSM", "Single use", CUSTOM, "Bulk supply for hospitals"] },
  { id: "disposable-surgical-gown", name: "Disposable Surgical Gown", brand: B, category: "disposable-gowns", price: null, icon: "surg",
    options: [{ name: "GSM", values: ["40 GSM", "50 GSM"] }],
    description: "Disposable surgical gown for operation theatres, available in 40 and 50 GSM.",
    features: ["40 / 50 GSM", "Single use", CUSTOM] },
  { id: "reinforced-surgical-gown", name: "Reinforced Surgical Gown", brand: B, category: "disposable-gowns", price: null, icon: "surg",
    options: [{ name: "GSM", values: ["70 GSM"] }],
    description: "Heavier 70 GSM reinforced disposable gown for longer and more demanding procedures.",
    features: ["70 GSM", "Reinforced", "Single use", CUSTOM] },

  /* 2. GOWNS – REUSABLE */
  { id: "surgeon-gown-pc", name: "Surgeon Gown – PC Fabric", brand: B, category: "reusable-gowns", price: null, icon: "gown",
    options: [{ name: "Colour", values: ["Green", "Blue"] }],
    description: "Reusable surgeon gown in PC (polyester-cotton) fabric. Available in green and blue.",
    features: ["PC fabric", "Green or blue", "Reusable and washable", CUSTOM] },
  { id: "surgeon-gown-cotton", name: "Surgeon Gown – Cotton Fabric", brand: B, category: "reusable-gowns", price: null, icon: "gown",
    options: [{ name: "Colour", values: ["Green", "Blue"] }],
    description: "Reusable surgeon gown in cotton fabric. Available in green and blue.",
    features: ["Cotton fabric", "Green or blue", "Reusable and washable", CUSTOM] },
  { id: "surgeon-gown-zeen", name: "Surgeon Gown – Zeen Fabric", brand: B, category: "reusable-gowns", price: null, icon: "gown",
    options: [{ name: "Colour", values: ["Green", "Blue"] }],
    description: "Reusable surgeon gown in Zeen fabric. Available in green and blue.",
    features: ["Zeen fabric", "Green or blue", "Reusable and washable", CUSTOM] },

  /* 3. BEDSHEETS – DISPOSABLE (with pillow cover) */
  { id: "disposable-bedsheet", name: "Disposable Bedsheet with Pillow Cover", brand: B, category: "disposable-bedsheets", price: null, tag: "Popular", icon: "sheet",
    options: [{ name: "GSM", values: ["30 GSM", "40 GSM", "50 GSM"] }, { name: "Colour", values: ["Blue", "White"] }],
    description: "Disposable bedsheet supplied with a pillow cover. Available in 30, 40 and 50 GSM, in blue or white.",
    features: ["Comes with pillow cover", "30 / 40 / 50 GSM", "Blue or white", CUSTOM] },

  /* 4. BEDSHEETS – REUSABLE */
  { id: "bedsheet-pc", name: "Bedsheet – PC Fabric", brand: B, category: "reusable-bedsheets", price: null, icon: "sheet",
    options: [{ name: "Colour", values: ["Blue", "White", "Green"] }],
    description: "Reusable hospital bedsheet in PC fabric (polyester and cotton mix). Available in blue and white.",
    features: ["PC fabric (polyester + cotton mix)", "Blue or white", "Reusable and washable", CUSTOM] },
  { id: "bedsheet-cotton", name: "Bedsheet – Cotton Fabric", brand: B, category: "reusable-bedsheets", price: null, icon: "sheet",
    options: [{ name: "Colour", values: ["Blue", "White", "Green"] }],
    description: "Reusable hospital bedsheet in cotton fabric. Available in blue and white.",
    features: ["Cotton fabric", "Blue or white", "Reusable and washable", CUSTOM] },
  { id: "bedsheet-zeen", name: "Bedsheet – Zeen Fabric", brand: B, category: "reusable-bedsheets", price: null, icon: "sheet",
    options: [{ name: "Colour", values: ["Blue", "White", "Green"] }],
    description: "Reusable hospital bedsheet in Zeen fabric. Available in blue and white.",
    features: ["Zeen fabric", "Blue or white", "Reusable and washable", CUSTOM] },

  /* 5. DRAPE SHEET / TOWEL – DISPOSABLE (Non Woven) */
  { id: "drape-sheet-non-woven", name: "Disposable Drape Sheet / Towel – Non Woven", brand: B, category: "drape-sheets-non-woven", price: null, icon: "drape",
    options: [{ name: "Size", values: SIZES_STD }, { name: "Colour", values: ["Medical Blue"] }],
    description: "Disposable non-woven drape sheet / towel in medical blue. Four standard sizes from 75×90 cm to 150×250 cm.",
    features: ["Non-woven, disposable", "Medical blue", "75×90, 100×100, 100×150, 150×250 cm", CUSTOM] },

  /* 6. DRAPE SHEET / OT TOWEL – DISPOSABLE (Absorbent) */
  { id: "drape-sheet-absorbent", name: "Disposable Drape Sheet / OT Towel – Absorbent", brand: B, category: "drape-sheets-absorbent", price: null, icon: "towel",
    options: [{ name: "Size", values: SIZES_STD }, { name: "Colour", values: ["Medical Blue"] }],
    description: "Disposable absorbent drape sheet / OT towel in medical blue. Four standard sizes from 75×90 cm to 150×250 cm.",
    features: ["Absorbent, disposable", "Medical blue", "75×90, 100×100, 100×150, 150×250 cm", CUSTOM] },

  /* 7. DRAPE SHEET / OT TOWEL – REUSABLE (Zeen) */
  { id: "ot-towel-zeen", name: "OT Towel / Drape Sheet – Reusable Zeen", brand: B, category: "drape-sheets-reusable", price: null, icon: "towel",
    options: [{ name: "Size", values: SIZES_STD }, { name: "Colour", values: ["Green", "Blue"] }],
    description: "Reusable OT towel / drape sheet in Zeen fabric. Green or blue, in four standard sizes.",
    features: ["Zeen fabric, reusable", "Green or blue", "75×90, 100×100, 100×150, 150×250 cm", CUSTOM] },

  /* 8. EYE DRAPE */
  { id: "eye-drape-disposable", name: "Eye Drape – Disposable", brand: B, category: "eye-drapes", price: null, icon: "eye",
    options: [{ name: "Size", values: ["60×60 cm", "75×90 cm", "100×100 cm", "100×150 cm"] }],
    description: "Disposable eye drape for ophthalmic procedures, in four sizes.",
    features: ["Disposable", "60×60, 75×90, 100×100, 100×150 cm", CUSTOM] },
  { id: "eye-drape-reusable", name: "Eye Drape – Reusable", brand: B, category: "eye-drapes", price: null, icon: "eye",
    options: [],
    description: "Reusable eye drape in green cotton fabric.",
    features: ["Green cotton fabric", "Reusable and washable", CUSTOM] },

  /* 9. SURGICAL DRAPE SHEETS (also available in reusable hospital linen fabric) */
  ...[
    ["c-section-drape", "C-Section Drape", "200×300 cm", "70 GSM absorbent"],
    ["pcnl-drape", "PCNL Drape", "200×300 cm", "Absorbent"],
    ["perine-drape", "Perine Drape", "200×300 cm", "Absorbent"],
    ["laparotomy-drape", "Laparotomy Drape", "200×300 cm", "Absorbent"],
    ["turp-drape", "TURP Drape", "200×300 cm", "Absorbent"],
    ["u-drape", "U-Drape", "180×250 cm", "Absorbent"],
    ["aperture-drape", "Aperture Drape", "100×150 cm", "Absorbent"],
    ["hole-drape", "Hole Drape", "150×200 cm", "Absorbent"]
  ].map(([id, name, size, mat]) => ({
    id, name, brand: B, category: "surgical-drape-sheets", price: null, icon: "drape",
    options: [{ name: "Type", values: ["Disposable (absorbent)", "Reusable hospital linen fabric"] }],
    description: `${name}, ${size}, ${mat.toLowerCase()}. Also available in reusable hospital linen fabric.`,
    features: [`Size: ${size}`, mat, "Also in reusable hospital linen fabric", CUSTOM]
  })),

  /* 10. SURGICAL DRAPE PACKS / KITS */
  ...[
    "C-Section", "Normal Delivery", "Orthopedic", "Angiography", "PCNL", "General Surgery", "Laparotomy", "TURP",
    "Angioplasty", "Arthroscopy", "Under Buttock Drape", "Eye Surgery (Ophthalmic)", "Craniotomy", "Spinal", "Universal"
  ].map(proc => ({
    id: proc.toLowerCase().replace(/\(.*?\)/g, "").trim().replace(/[^a-z0-9]+/g, "-") + "-drape-pack",
    name: `${proc} Drape Pack / Kit`, brand: B, category: "surgical-drape-packs", price: null, icon: "kit",
    tag: proc === "C-Section" || proc === "Universal" ? "Popular" : "",
    options: [],
    description: `${proc} surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.`,
    features: [`For ${proc}`, "Ready-to-use pack", "Custom kits on request", CUSTOM]
  })),

  /* NEW PRODUCTS FROM PRODUCT POSTERS */
  {"id": "drape-sheet-adhesive", "name": "Disposable Drape Sheet with Adhesive Tape", "brand": "am-surgical", "category": "drape-sheets-absorbent", "price": null, "icon": "drape", "tag": "New", "options": [{"name": "Size", "values": ["75×90 cm", "100×100 cm", "100×150 cm", "150×250 cm"]}], "description": "Disposable drape sheet with adhesive tape, made of hydrophilic absorbent fabric with a water-resistant PE coated film.", "features": ["With adhesive tape", "Hydrophilic absorbent fabric", "PE coated film (water resistant)", "75×90, 100×100, 100×150, 150×250 cm", "Customized sizes available"]},
  {"id": "hospital-mattress-cover", "name": "Hospital Mattress Cover – Parachute Fabric", "brand": "am-surgical", "category": "reusable-bedsheets", "price": null, "icon": "sheet", "tag": "New", "options": [{"name": "Colour", "values": ["Medical Blue", "Maroon", "Black", "Green"]}], "description": "Water-resistant hospital mattress cover in parachute fabric, for better hygiene and a longer mattress life.", "features": ["Parachute fabric, water resistant", "Easy to wipe clean", "Protects the mattress", "Medical blue, maroon, black or green", "Customized sizes available"]},
  {"id": "surgical-apron", "name": "Surgical Apron – Parachute Fabric", "brand": "am-surgical", "category": "hospital-dresses-blankets", "price": null, "icon": "scrub", "tag": "New", "options": [{"name": "Colour", "values": ["Medical Blue", "Maroon", "Red", "Green"]}], "description": "Water-resistant surgical apron in parachute fabric. Easy to wipe clean and reusable.", "features": ["Parachute fabric, water resistant", "Wipeable surface, easy to clean", "Reusable", "Medical blue, maroon, red or green"]},
  {"id": "welcome-pack", "name": "Non-Sterile Welcome Pack (Patient Kit)", "brand": "am-surgical", "category": "hospital-dresses-blankets", "price": null, "icon": "kit", "tag": "", "options": [], "description": "Disposable non-sterile welcome pack for admitted patients, with patient gown, cap, slippers, pillow cover and an elastic-edge bed cover.", "features": ["Patient gown (short sleeve)", "Cap and slippers", "Pillow cover and bed cover with elastic edges", "Contents can be customized on request"]},
  {"id": "gynaecology-cystoscopy-drape-pack", "name": "Gynaecology / Cystoscopy Drape Pack / Kit", "brand": "am-surgical", "category": "surgical-drape-packs", "price": null, "icon": "kit", "tag": "", "options": [], "description": "Disposable sterile gynaecology / cystoscopy pack. The photo lists everything in the pack. Contents can be customized on request.", "features": ["Disposable and sterile", "Full pack contents shown in the photo", "Contents can be customized on request"]},
  {"id": "hip-drape-pack", "name": "HIP Drape Pack / Kit", "brand": "am-surgical", "category": "surgical-drape-packs", "price": null, "icon": "kit", "tag": "", "options": [], "description": "Disposable sterile hip surgery pack. The photo lists everything in the pack. Contents can be customized on request.", "features": ["Disposable and sterile", "Full pack contents shown in the photo", "Contents can be customized on request"]},
  {"id": "lithotomy-gynaecology-drape-pack", "name": "Lithotomy Gynaecology Drape Pack / Kit", "brand": "am-surgical", "category": "surgical-drape-packs", "price": null, "icon": "kit", "tag": "", "options": [], "description": "Disposable sterile lithotomy gynaecology pack. The photo lists everything in the pack. Contents can be customized on request.", "features": ["Disposable and sterile", "Full pack contents shown in the photo", "Contents can be customized on request"]},
  {"id": "laparoscopy-drape-pack", "name": "Laparoscopy Drape Pack / Kit", "brand": "am-surgical", "category": "surgical-drape-packs", "price": null, "icon": "kit", "tag": "", "options": [], "description": "Disposable sterile laparoscopy pack. The photo lists everything in the pack. Contents can be customized on request.", "features": ["Disposable and sterile", "Full pack contents shown in the photo", "Contents can be customized on request"]},
  {"id": "delivery-with-pouch-drape-pack", "name": "Delivery Drape Pack with Pouch", "brand": "am-surgical", "category": "surgical-drape-packs", "price": null, "icon": "kit", "tag": "", "options": [], "description": "Disposable sterile delivery pack. The photo lists everything in the pack. Contents can be customized on request.", "features": ["Disposable and sterile", "Full pack contents shown in the photo", "Contents can be customized on request"]},
  {"id": "by-pass-drape-pack", "name": "By-Pass Drape Pack / Kit", "brand": "am-surgical", "category": "surgical-drape-packs", "price": null, "icon": "kit", "tag": "", "options": [], "description": "Disposable sterile by-pass (cardiac) pack. The photo lists everything in the pack. Contents can be customized on request.", "features": ["Disposable and sterile", "Full pack contents shown in the photo", "Contents can be customized on request"]},
  {"id": "ent-drape-pack", "name": "ENT Drape Pack / Kit", "brand": "am-surgical", "category": "surgical-drape-packs", "price": null, "icon": "kit", "tag": "", "options": [], "description": "Disposable sterile E.N.T. pack. The photo lists everything in the pack. Contents can be customized on request.", "features": ["Disposable and sterile", "Full pack contents shown in the photo", "Contents can be customized on request"]},

  /* 11. HOSPITAL DRESSES & BLANKETS */
  { id: "doctor-scrubs", name: "Doctor Scrubs", brand: B, category: "hospital-dresses-blankets", price: null, icon: "scrub", options: [],
    description: "Scrub suits for doctors and theatre staff.", features: ["For doctors and OT staff", CUSTOM, "Bulk orders welcome"] },
  { id: "lab-coat", name: "Lab Coat", brand: B, category: "hospital-dresses-blankets", price: null, icon: "coat", options: [],
    description: "Lab coats for doctors, lab staff and students.", features: ["For doctors and lab staff", CUSTOM, "Bulk orders welcome"] },
  { id: "staff-dress", name: "Staff Dress", brand: B, category: "hospital-dresses-blankets", price: null, icon: "scrub", options: [],
    description: "Uniform dresses for hospital and clinic staff.", features: ["Hospital and clinic staff", CUSTOM, "Bulk orders welcome"] },
  { id: "patient-dress", name: "Patient Dress", brand: B, category: "hospital-dresses-blankets", price: null, icon: "gown", options: [],
    description: "Patient dresses for wards and private rooms.", features: ["For wards and rooms", CUSTOM, "Bulk orders welcome"] },
  { id: "hospital-blanket", name: "Hospital Blanket", brand: B, category: "hospital-dresses-blankets", price: null, icon: "blanket",
    options: [{ name: "Colour", values: ["Red", "Blue", "Beige", "Grey"] }],
    description: "Hospital blankets in red, blue and grey.", features: ["Red, blue or grey", CUSTOM, "Bulk orders welcome"] },
  { id: "hospital-curtains", name: "Hospital Curtains", brand: B, category: "hospital-dresses-blankets", price: null, icon: "curtain", options: [],
    description: "Curtains for hospital wards, rooms and examination areas.", features: ["Wards, rooms and exam areas", "Made to your size", "Bulk orders welcome"] }
];

/* ---------- PRODUCT PHOTOS ----------
   Photos in assets/img/products/, listed by product id. The first photo is the main one. */
window.PRODUCT_PHOTOS = {
 "disposable-gown": [
  "assets/img/products/collection-gowns.jpg",
  "assets/img/products/disposable-gown-v2-1.jpg"
 ],
 "disposable-surgical-gown": [
  "assets/img/products/disposable-surgical-gown-1.jpg",
  "assets/img/products/disposable-surgical-gown-2.jpg",
  "assets/img/products/disposable-surgical-gown-3.jpg"
 ],
 "reinforced-surgical-gown": [
  "assets/img/products/reinforced-surgical-gown-1.jpg",
  "assets/img/products/reinforced-surgical-gown-2.jpg"
 ],
 "surgeon-gown-pc": [
  "assets/img/products/surgeon-gown-pc-1.jpg"
 ],
 "surgeon-gown-cotton": [
  "assets/img/products/surgeon-gown-cotton-1.jpg",
  "assets/img/products/surgeon-gown-cotton-2.jpg"
 ],
 "surgeon-gown-zeen": [
  "assets/img/products/surgeon-gown-zeen-1.jpg"
 ],
 "disposable-bedsheet": [
  "assets/img/products/disposable-bedsheet-1.jpg",
  "assets/img/products/disposable-bedsheet-2.jpg",
  "assets/img/products/disposable-bedsheet-3.jpg"
 ],
 "bedsheet-pc": [
  "assets/img/products/bedsheet-pc-1.jpg",
  "assets/img/products/bedsheet-cotton-2.jpg",
  "assets/img/products/bedsheet-green-v2-1.jpg"
 ],
 "bedsheet-cotton": [
  "assets/img/products/bedsheet-pc-1.jpg",
  "assets/img/products/bedsheet-cotton-2.jpg",
  "assets/img/products/bedsheet-green-v2-1.jpg"
 ],
 "bedsheet-zeen": [
  "assets/img/products/bedsheet-pc-1.jpg",
  "assets/img/products/bedsheet-cotton-2.jpg",
  "assets/img/products/bedsheet-green-v2-1.jpg"
 ],
 "drape-sheet-non-woven": [
  "assets/img/products/drape-sheet-non-woven-1.jpg",
  "assets/img/products/drape-sheet-non-woven-2.jpg"
 ],
 "drape-sheet-absorbent": [
  "assets/img/products/drape-sheet-absorbent-1.jpg",
  "assets/img/products/drape-sheet-absorbent-2.jpg"
 ],
 "drape-sheet-adhesive": [
  "assets/img/products/drape-sheet-adhesive-1.jpg"
 ],
 "ot-towel-zeen": [
  "assets/img/products/ot-towel-zeen-v2-1.jpg",
  "assets/img/products/ot-towel-zeen-v2-2.jpg",
  "assets/img/products/ot-towel-zeen-v2-3.jpg",
  "assets/img/products/ot-towel-zeen-v2-4.jpg",
  "assets/img/products/ot-towel-zeen-v2-5.jpg",
  "assets/img/products/ot-towel-zeen-v2-6.jpg"
 ],
 "eye-drape-disposable": [
  "assets/img/products/eye-drape-disposable-1.jpg",
  "assets/img/products/eye-drape-disposable-2.jpg"
 ],
 "c-section-drape": [
  "assets/img/products/c-section-drape-1.jpg",
  "assets/img/products/c-section-drape-2.jpg"
 ],
 "pcnl-drape": [
  "assets/img/products/pcnl-drape-1.jpg",
  "assets/img/products/pcnl-drape-2.jpg",
  "assets/img/products/pcnl-drape-3.jpg"
 ],
 "laparotomy-drape": [
  "assets/img/products/laparotomy-drape-v2-1.jpg"
 ],
 "u-drape": [
  "assets/img/products/u-drape-1.jpg"
 ],
 "c-section-drape-pack": [
  "assets/img/products/c-section-drape-pack-1.jpg"
 ],
 "orthopedic-drape-pack": [
  "assets/img/products/orthopedic-drape-pack-1.jpg"
 ],
 "angiography-drape-pack": [
  "assets/img/products/angiography-drape-pack-1.jpg"
 ],
 "arthroscopy-drape-pack": [
  "assets/img/products/arthroscopy-drape-pack-1.jpg"
 ],
 "general-surgery-drape-pack": [
  "assets/img/products/general-surgery-drape-pack-1.jpg"
 ],
 "normal-delivery-drape-pack": [
  "assets/img/products/normal-delivery-drape-pack-1.jpg"
 ],
 "turp-drape-pack": [
  "assets/img/products/turp-drape-pack-1.jpg"
 ],
 "eye-surgery-drape-pack": [
  "assets/img/products/eye-surgery-drape-pack-1.jpg"
 ],
 "under-buttock-drape-drape-pack": [
  "assets/img/products/under-buttock-drape-drape-pack-1.jpg"
 ],
 "gynaecology-cystoscopy-drape-pack": [
  "assets/img/products/gynaecology-cystoscopy-drape-pack-1.jpg"
 ],
 "hip-drape-pack": [
  "assets/img/products/hip-drape-pack-1.jpg"
 ],
 "lithotomy-gynaecology-drape-pack": [
  "assets/img/products/lithotomy-gynaecology-drape-pack-1.jpg"
 ],
 "laparoscopy-drape-pack": [
  "assets/img/products/laparoscopy-drape-pack-1.jpg"
 ],
 "delivery-with-pouch-drape-pack": [
  "assets/img/products/delivery-with-pouch-drape-pack-1.jpg"
 ],
 "by-pass-drape-pack": [
  "assets/img/products/by-pass-drape-pack-1.jpg"
 ],
 "ent-drape-pack": [
  "assets/img/products/ent-drape-pack-1.jpg"
 ],
 "welcome-pack": [
  "assets/img/products/welcome-pack-1.jpg"
 ],
 "doctor-scrubs": [
  "assets/img/products/doctor-scrubs-1.jpg"
 ],
 "hospital-blanket": [
  "assets/img/products/hospital-blanket-v2-1.jpg",
  "assets/img/products/hospital-blanket-v2-2.jpg",
  "assets/img/products/hospital-blanket-v2-3.jpg"
 ],
 "surgical-apron": [
  "assets/img/products/surgical-apron-v2-1.jpg"
 ],
 "hospital-mattress-cover": [
  "assets/img/products/hospital-mattress-cover-v2-1.jpg"
 ],
 "hole-drape": [
  "assets/img/products/hole-drape-v2-1.jpg"
 ]
};
/* Demo reviews: shown only while the sheet has no real reviews, each marked "Demo review". Add real ones in the sheet's Reviews tab and these disappear. */
window.DEMO_REVIEWS = [
  { name: "Sample Customer 1", role: "Demo · Hospital", rating: 5, text: "Ordered disposable gowns and bedsheets for our ward. Good quality, the sizes we asked for, and delivery was on time." },
  { name: "Sample Customer 2", role: "Demo · Clinic", rating: 5, text: "The drape packs were complete and well packed. Ordering on WhatsApp was quick and the team answered all our questions." },
  { name: "Sample Customer 3", role: "Demo · Operation theatre", rating: 4, text: "Reusable OT towels and surgeon gowns have held up well after many washes. Bulk price was fair for our order." }
];

/* Photo for a collection tile on the home page, by the collection's first category ID. */
window.COLLECTION_PHOTOS = {
 "disposable-gowns": "assets/img/products/collection-gowns.jpg"
};

/* Which photo to show for each colour (part of the photo's file name). A photo whose file name contains the colour also works. */
window.PHOTO_COLOURS = {
 "hospital-blanket": {
  "red": "hospital-blanket-v2-1",
  "blue": "hospital-blanket-v2-2",
  "navy": "hospital-blanket-v2-2",
  "navy blue": "hospital-blanket-v2-2",
  "beige": "hospital-blanket-v2-2",
  "grey": "hospital-blanket-v2-3",
  "gray": "hospital-blanket-v2-3"
 },
 "ot-towel-zeen": {
  "green": "ot-towel-zeen-v2-1",
  "blue": "ot-towel-zeen-v2-6"
 },
 "bedsheet-pc": {
  "white": "bedsheet-pc-1",
  "blue": "bedsheet-cotton-2",
  "green": "bedsheet-green-v2-1"
 },
 "bedsheet-cotton": {
  "white": "bedsheet-pc-1",
  "blue": "bedsheet-cotton-2",
  "green": "bedsheet-green-v2-1"
 },
 "bedsheet-zeen": {
  "white": "bedsheet-pc-1",
  "blue": "bedsheet-cotton-2",
  "green": "bedsheet-green-v2-1"
 }
};

window.PRODUCTS.forEach(p => { if ((!p.images || !p.images.length) && window.PRODUCT_PHOTOS[p.id]) p.images = window.PRODUCT_PHOTOS[p.id]; });
