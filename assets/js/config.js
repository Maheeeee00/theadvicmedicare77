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
  email: "",                           // add your email here to show it on the site, e.g. "info@advicmedicare.com"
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

/* ---------- HOME PAGE SLIDESHOW ----------
   Each slide is a banner. Two kinds:
   1. Designed slide: write title, text and buttons; "art" shows the logo or category icons.
   2. Photo banner: set image to your own banner (e.g. "assets/img/slides/sale.jpg", about 1600×560 px).
      Text is optional on a photo banner; leave title empty to show the photo alone.
   theme: "navy" | "blue" | "sky" | "dark"                                        */
window.SLIDES = [
  { theme: "navy", eyebrow: "Trusted by surgeons & healthcare professionals",
    title: "Surgical gowns, drapes & hospital linen", text: "Disposable and reusable supplies for hospitals and clinics, delivered all over Pakistan.",
    buttons: [["Shop all products", "shop.html"], ["Get a bulk quote", "bulk-orders.html"]], art: "logo" },
  { theme: "blue", eyebrow: "Disposable & reusable gowns",
    title: "Gowns from 20 to 70 GSM", text: "Disposable, surgical and reinforced gowns, plus reusable surgeon gowns in PC, cotton and Zeen fabric.",
    buttons: [["Shop gowns", "shop.html?category=disposable-gowns"], ["Reusable gowns", "shop.html?category=reusable-gowns"]], art: ["surg", "gown"] },
  { theme: "dark", eyebrow: "Operation theatre",
    title: "Surgical drape packs & kits", text: "Ready-to-use packs for C-section, orthopedic, ophthalmic, spinal and 11 more procedures.",
    buttons: [["Shop drape packs", "shop.html?category=surgical-drape-packs"], ["Surgical drapes", "shop.html?category=surgical-drape-sheets"]], art: ["kit", "drape"] },
  { theme: "sky", eyebrow: "For hospitals & clinics",
    title: "Made in your custom sizes", text: "All items can be manufactured in customized sizes. Send your list on WhatsApp for a bulk quote.",
    buttons: [["Request a bulk quote", "bulk-orders.html"], ["WhatsApp us", "whatsapp"]], art: ["sheet", "towel"] }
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
    options: [{ name: "Colour", values: ["Blue", "White"] }],
    description: "Reusable hospital bedsheet in PC fabric (polyester and cotton mix). Available in blue and white.",
    features: ["PC fabric (polyester + cotton mix)", "Blue or white", "Reusable and washable", CUSTOM] },
  { id: "bedsheet-cotton", name: "Bedsheet – Cotton Fabric", brand: B, category: "reusable-bedsheets", price: null, icon: "sheet",
    options: [{ name: "Colour", values: ["Blue", "White"] }],
    description: "Reusable hospital bedsheet in cotton fabric. Available in blue and white.",
    features: ["Cotton fabric", "Blue or white", "Reusable and washable", CUSTOM] },
  { id: "bedsheet-zeen", name: "Bedsheet – Zeen Fabric", brand: B, category: "reusable-bedsheets", price: null, icon: "sheet",
    options: [{ name: "Colour", values: ["Blue", "White"] }],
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
    options: [{ name: "Colour", values: ["Red", "Blue", "Grey"] }],
    description: "Hospital blankets in red, blue and grey.", features: ["Red, blue or grey", CUSTOM, "Bulk orders welcome"] },
  { id: "hospital-curtains", name: "Hospital Curtains", brand: B, category: "hospital-dresses-blankets", price: null, icon: "curtain", options: [],
    description: "Curtains for hospital wards, rooms and examination areas.", features: ["Wards, rooms and exam areas", "Made to your size", "Bulk orders welcome"] }
];
