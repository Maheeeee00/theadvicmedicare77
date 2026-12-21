/**
 * ADVIC MEDICARE – Google Sheet product feed for the website
 *
 * HOW TO USE (one time):
 *  1. In your Google Sheet: Extensions → Apps Script. Delete everything there, paste this whole file, click Save.
 *  2. Reload the sheet. A new menu "Advic Store" appears. Click Advic Store → "1. Set up sheet (first time)".
 *     (Google asks for permission the first time – choose your account → Advanced → Go to project → Allow.)
 *  3. In Apps Script: Deploy → New deployment → type "Web app".
 *       Execute as: Me      Who has access: Anyone
 *     Click Deploy and copy the "Web app URL".
 *  4. Send that URL to your developer (or paste it into SHEET_URL in assets/js/config.js).
 *
 * UPDATING THIS SCRIPT LATER (keeps the same link):
 *  Paste the new code → Save → Deploy → Manage deployments → ✏️ Edit → Version: "New version" → Deploy.
 *
 * ORDERS: every cart order, bulk quote request and contact message from the website is also saved
 * as a new row on the "Orders" tab (the tab is created automatically with the first order).
 *
 * After that, edit products in the sheet. The website picks up changes within about 5 minutes.
 * Use Advic Store → "Publish changes now" to update straight away.
 */

const TABS = {
  Settings:    ["Key", "Value", "What it is"],
  Products:    ["Show on site", "Featured", "Order", "ID", "Name", "Category ID", "Brand ID", "Price (Rs)", "Old price (Rs)", "Tag", "Icon", "Options", "Description", "Features", "Images"],
  Slides:      ["Show on site", "Order", "Image", "Card label", "Small label", "Title", "Text", "Button 1 text", "Button 1 link", "Button 2 text", "Button 2 link"],
  Categories:  ["Order", "ID", "Name", "Short name", "Icon"],
  Collections: ["Order", "Title", "Short title", "Small label", "Description", "Category IDs", "Link"],
  Brands:      ["ID", "Name", "Logo", "Colour", "About"],
  Reviews:     ["Show on site", "Customer name", "City / hospital", "Rating (1-5)", "Review"],
  Orders:      ["Received", "Type", "Status", "Name", "Phone", "City", "Address / Organisation", "Items", "Subtotal", "Payment", "Note", "Page"]
};
const NOTES = {
  Options: 'Choices the customer picks. Write: Name = value, value; Name = value. Example: GSM = 30 GSM, 40 GSM; Colour = Blue, White',
  Features: 'Short points, separated by ;',
  Images: 'Image links, one per line or separated by commas. Leave empty to show the icon. Advic Store → "Link photos from Drive folder" can fill this for you.',
  Icon: 'sheet, gown, surg, scrub, coat, drape, towel, blanket, pillow, eye, kit, curtain',
  "Price (Rs)": 'Number only, e.g. 1450. Leave empty to show "Ask for price".',
  "Category ID": 'Must match an ID on the Categories tab.',
  ID: 'Short unique name used in the product link: lower-case letters, numbers and dashes. Do not change it once the site is live.',
  "Category IDs": 'Category IDs from the Categories tab, separated by commas.',
  Image: 'Image link(s). Products: one per line or separated by commas; leave empty to show the icon. Slides: one poster or banner image.',
  "Button 1 link": 'A page on the site, e.g. shop.html?category=disposable-gowns or bulk-orders.html. Write whatsapp to open WhatsApp.',
  "Button 2 link": 'A page on the site, e.g. bulk-orders.html. Write whatsapp to open WhatsApp.',
  "Card label": 'Short name shown on the small waiting card, e.g. Bedsheet'
};
const SETTING_HELP = {
  name: "Store name", tagline: "Line under the logo", whatsapp: "WhatsApp number with country code, digits only (e.g. 923066257846)",
  phone: "Phone number shown on the site", email: "Email shown on the site (leave empty to hide)", address: "Shop address",
  hours: "Opening hours (leave empty to hide)", currency: "Currency symbol", announcement: "Text in the top bar",
  customNote: "Note shown on product pages", photosFolderId: "Google Drive folder ID with product photos (the part after /folders/ in the folder link)"
};

const SEED = {
 "store": {
  "name": "Advic Medicare",
  "tagline": "Care you can trust",
  "whatsapp": "923066257846",
  "phone": "0306-6257846",
  "email": "",
  "address": "House No. 804, Qazi Street, New Afzal Town, Scheme 3, Rawalpindi",
  "hours": "",
  "currency": "Rs",
  "announcement": "Delivery all over Pakistan · All items can be made in customized sizes",
  "customNote": "All items can be manufactured in customized sizes.",
  "social": {
   "facebook": "",
   "instagram": "",
   "tiktok": ""
  }
 },
 "slides": [
  {
   "image": "assets/img/products/disposable-surgical-gown-1.jpg",
   "label": "Surgical Gown",
   "eyebrow": "Disposable gowns",
   "title": "Surgical gowns from 20 to 70 GSM",
   "text": "Sterilized, non-woven gowns in M to XXL. Delivered all over Pakistan.",
   "buttons": [
    [
     "Shop gowns",
     "shop.html?category=disposable-gowns"
    ],
    [
     "Bulk quote",
     "bulk-orders.html"
    ]
   ]
  },
  {
   "image": "assets/img/products/disposable-bedsheet-1.jpg",
   "label": "Bedsheet",
   "eyebrow": "Bedsheets",
   "title": "Disposable bedsheets with pillow cover",
   "text": "30, 40 and 50 GSM in blue or white. Hygienic, soft and fluid resistant.",
   "buttons": [
    [
     "Shop bedsheets",
     "shop.html?category=disposable-bedsheets"
    ],
    [
     "Bulk quote",
     "bulk-orders.html"
    ]
   ]
  },
  {
   "image": "assets/img/products/c-section-drape-pack-1.jpg",
   "label": "C-Section Pack",
   "eyebrow": "Operation theatre",
   "title": "Surgical drape packs & kits",
   "text": "Ready-to-use sterile packs for C-section, orthopedic, ENT, ophthalmic and more.",
   "buttons": [
    [
     "Shop drape packs",
     "shop.html?category=surgical-drape-packs"
    ],
    [
     "Ask for a custom kit",
     "whatsapp"
    ]
   ]
  },
  {
   "image": "assets/img/products/surgeon-gown-zeen-1.jpg",
   "label": "Reusable Gown",
   "eyebrow": "Reusable range",
   "title": "Reusable gowns & OT towels",
   "text": "Green and blue surgeon gowns and Zeen OT towels in standard and custom sizes.",
   "buttons": [
    [
     "Shop reusable gowns",
     "shop.html?category=reusable-gowns"
    ],
    [
     "Bulk quote",
     "bulk-orders.html"
    ]
   ]
  },
  {
   "image": "assets/img/products/reinforced-surgical-gown-1.jpg",
   "label": "Reinforced Gown",
   "eyebrow": "Maximum protection",
   "title": "Reinforced surgical gown XXL",
   "text": "70 GSM reinforced gown for long and demanding procedures.",
   "buttons": [
    [
     "View product",
     "product.html?id=reinforced-surgical-gown"
    ],
    [
     "Ask price on WhatsApp",
     "whatsapp"
    ]
   ]
  }
 ],
 "categories": [
  {
   "id": "disposable-gowns",
   "name": "Disposable Gowns",
   "short": "Disposable Gowns",
   "icon": "surg"
  },
  {
   "id": "reusable-gowns",
   "name": "Reusable Gowns",
   "short": "Reusable Gowns",
   "icon": "gown"
  },
  {
   "id": "disposable-bedsheets",
   "name": "Disposable Bedsheets",
   "short": "Disposable Bedsheets",
   "icon": "sheet"
  },
  {
   "id": "reusable-bedsheets",
   "name": "Reusable Bedsheets",
   "short": "Reusable Bedsheets",
   "icon": "pillow"
  },
  {
   "id": "drape-sheets-non-woven",
   "name": "Drape Sheets & Towels – Non Woven",
   "short": "Non-Woven Drapes",
   "icon": "drape"
  },
  {
   "id": "drape-sheets-absorbent",
   "name": "Drape Sheets & OT Towels – Absorbent",
   "short": "Absorbent OT Towels",
   "icon": "towel"
  },
  {
   "id": "drape-sheets-reusable",
   "name": "Drape Sheets & OT Towels – Reusable",
   "short": "Reusable OT Towels",
   "icon": "blanket"
  },
  {
   "id": "eye-drapes",
   "name": "Eye Drapes",
   "short": "Eye Drapes",
   "icon": "eye"
  },
  {
   "id": "surgical-drape-sheets",
   "name": "Surgical Drape Sheets",
   "short": "Surgical Drapes",
   "icon": "drape"
  },
  {
   "id": "surgical-drape-packs",
   "name": "Surgical Drape Packs & Kits",
   "short": "Drape Packs & Kits",
   "icon": "kit"
  },
  {
   "id": "hospital-dresses-blankets",
   "name": "Hospital Dresses & Blankets",
   "short": "Dresses & Blankets",
   "icon": "scrub"
  }
 ],
 "collections": [
  {
   "title": "Surgical & Patient Gowns",
   "short": "Gowns",
   "eyebrow": "Gowns",
   "about": "Disposable gowns from 20 to 70 GSM, and reusable surgeon gowns in PC, cotton and Zeen fabric.",
   "categories": [
    "disposable-gowns",
    "reusable-gowns"
   ],
   "link": "shop.html?category=disposable-gowns"
  },
  {
   "title": "Hospital Bedsheets",
   "short": "Bedsheets",
   "eyebrow": "Bedsheets",
   "about": "Disposable bedsheets with pillow cover, and reusable bedsheets in blue and white.",
   "categories": [
    "disposable-bedsheets",
    "reusable-bedsheets"
   ],
   "link": "shop.html?category=disposable-bedsheets"
  },
  {
   "title": "Drape Sheets & OT Towels",
   "short": "Drape Sheets & OT Towels",
   "eyebrow": "Drapes & towels",
   "about": "Non-woven, absorbent and reusable Zeen drape sheets in four standard sizes.",
   "categories": [
    "drape-sheets-non-woven",
    "drape-sheets-absorbent",
    "drape-sheets-reusable",
    "eye-drapes"
   ],
   "link": "shop.html?category=drape-sheets-non-woven"
  },
  {
   "title": "Surgical Drapes, Packs & Kits",
   "short": "Surgical Drape Packs & Kits",
   "eyebrow": "Operation theatre",
   "about": "Procedure drapes and complete drape packs for C-section, orthopedic, ophthalmic, spinal and more.",
   "categories": [
    "surgical-drape-sheets",
    "surgical-drape-packs"
   ],
   "link": "shop.html?category=surgical-drape-packs"
  },
  {
   "title": "Hospital Dresses & Blankets",
   "short": "Hospital Dresses & Blankets",
   "eyebrow": "Staff & patients",
   "about": "Doctor scrubs, lab coats, staff and patient dresses, hospital blankets and curtains.",
   "categories": [
    "hospital-dresses-blankets"
   ],
   "link": "shop.html?category=hospital-dresses-blankets"
  }
 ],
 "brands": [
  {
   "id": "am-surgical",
   "name": "AM Surgical",
   "logo": "assets/img/logo-mark.jpg",
   "color": "#002E70",
   "about": "Disposable and reusable surgical gowns, drapes, bedsheets and hospital linen by Advic Medicare. All items can be made in customized sizes."
  }
 ],
 "featured": [
  "disposable-gown",
  "disposable-surgical-gown",
  "surgeon-gown-zeen",
  "disposable-bedsheet",
  "bedsheet-cotton",
  "drape-sheet-absorbent",
  "c-section-drape-pack",
  "hospital-blanket"
 ],
 "reviews": [],
 "products": [
  {
   "id": "disposable-gown",
   "name": "Disposable Gown",
   "brand": "am-surgical",
   "category": "disposable-gowns",
   "price": null,
   "tag": "Popular",
   "icon": "surg",
   "options": [
    {
     "name": "GSM",
     "values": [
      "20 GSM",
      "30 GSM",
      "40 GSM"
     ]
    }
   ],
   "description": "Single-use disposable gown, available in 20, 30 and 40 GSM.",
   "features": [
    "20 / 30 / 40 GSM",
    "Single use",
    "Customized sizes available",
    "Bulk supply for hospitals"
   ],
   "images": [
    "assets/img/products/disposable-gown-1.jpg",
    "assets/img/products/disposable-gown-2.jpg"
   ]
  },
  {
   "id": "disposable-surgical-gown",
   "name": "Disposable Surgical Gown",
   "brand": "am-surgical",
   "category": "disposable-gowns",
   "price": null,
   "icon": "surg",
   "options": [
    {
     "name": "GSM",
     "values": [
      "40 GSM",
      "50 GSM"
     ]
    }
   ],
   "description": "Disposable surgical gown for operation theatres, available in 40 and 50 GSM.",
   "features": [
    "40 / 50 GSM",
    "Single use",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/disposable-surgical-gown-1.jpg",
    "assets/img/products/disposable-surgical-gown-2.jpg",
    "assets/img/products/disposable-surgical-gown-3.jpg"
   ]
  },
  {
   "id": "reinforced-surgical-gown",
   "name": "Reinforced Surgical Gown",
   "brand": "am-surgical",
   "category": "disposable-gowns",
   "price": null,
   "icon": "surg",
   "options": [
    {
     "name": "GSM",
     "values": [
      "70 GSM"
     ]
    }
   ],
   "description": "Heavier 70 GSM reinforced disposable gown for longer and more demanding procedures.",
   "features": [
    "70 GSM",
    "Reinforced",
    "Single use",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/reinforced-surgical-gown-1.jpg",
    "assets/img/products/reinforced-surgical-gown-2.jpg"
   ]
  },
  {
   "id": "surgeon-gown-pc",
   "name": "Surgeon Gown – PC Fabric",
   "brand": "am-surgical",
   "category": "reusable-gowns",
   "price": null,
   "icon": "gown",
   "options": [
    {
     "name": "Colour",
     "values": [
      "Green",
      "Blue"
     ]
    }
   ],
   "description": "Reusable surgeon gown in PC (polyester-cotton) fabric. Available in green and blue.",
   "features": [
    "PC fabric",
    "Green or blue",
    "Reusable and washable",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/surgeon-gown-pc-1.jpg"
   ]
  },
  {
   "id": "surgeon-gown-cotton",
   "name": "Surgeon Gown – Cotton Fabric",
   "brand": "am-surgical",
   "category": "reusable-gowns",
   "price": null,
   "icon": "gown",
   "options": [
    {
     "name": "Colour",
     "values": [
      "Green",
      "Blue"
     ]
    }
   ],
   "description": "Reusable surgeon gown in cotton fabric. Available in green and blue.",
   "features": [
    "Cotton fabric",
    "Green or blue",
    "Reusable and washable",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/surgeon-gown-cotton-1.jpg",
    "assets/img/products/surgeon-gown-cotton-2.jpg"
   ]
  },
  {
   "id": "surgeon-gown-zeen",
   "name": "Surgeon Gown – Zeen Fabric",
   "brand": "am-surgical",
   "category": "reusable-gowns",
   "price": null,
   "icon": "gown",
   "options": [
    {
     "name": "Colour",
     "values": [
      "Green",
      "Blue"
     ]
    }
   ],
   "description": "Reusable surgeon gown in Zeen fabric. Available in green and blue.",
   "features": [
    "Zeen fabric",
    "Green or blue",
    "Reusable and washable",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/surgeon-gown-zeen-1.jpg"
   ]
  },
  {
   "id": "disposable-bedsheet",
   "name": "Disposable Bedsheet with Pillow Cover",
   "brand": "am-surgical",
   "category": "disposable-bedsheets",
   "price": null,
   "tag": "Popular",
   "icon": "sheet",
   "options": [
    {
     "name": "GSM",
     "values": [
      "30 GSM",
      "40 GSM",
      "50 GSM"
     ]
    },
    {
     "name": "Colour",
     "values": [
      "Blue",
      "White"
     ]
    }
   ],
   "description": "Disposable bedsheet supplied with a pillow cover. Available in 30, 40 and 50 GSM, in blue or white.",
   "features": [
    "Comes with pillow cover",
    "30 / 40 / 50 GSM",
    "Blue or white",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/disposable-bedsheet-1.jpg",
    "assets/img/products/disposable-bedsheet-2.jpg",
    "assets/img/products/disposable-bedsheet-3.jpg"
   ]
  },
  {
   "id": "bedsheet-pc",
   "name": "Bedsheet – PC Fabric",
   "brand": "am-surgical",
   "category": "reusable-bedsheets",
   "price": null,
   "icon": "sheet",
   "options": [
    {
     "name": "Colour",
     "values": [
      "Blue",
      "White"
     ]
    }
   ],
   "description": "Reusable hospital bedsheet in PC fabric (polyester and cotton mix). Available in blue and white.",
   "features": [
    "PC fabric (polyester + cotton mix)",
    "Blue or white",
    "Reusable and washable",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/bedsheet-pc-1.jpg"
   ]
  },
  {
   "id": "bedsheet-cotton",
   "name": "Bedsheet – Cotton Fabric",
   "brand": "am-surgical",
   "category": "reusable-bedsheets",
   "price": null,
   "icon": "sheet",
   "options": [
    {
     "name": "Colour",
     "values": [
      "Blue",
      "White"
     ]
    }
   ],
   "description": "Reusable hospital bedsheet in cotton fabric. Available in blue and white.",
   "features": [
    "Cotton fabric",
    "Blue or white",
    "Reusable and washable",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/bedsheet-pc-1.jpg",
    "assets/img/products/bedsheet-cotton-2.jpg"
   ]
  },
  {
   "id": "bedsheet-zeen",
   "name": "Bedsheet – Zeen Fabric",
   "brand": "am-surgical",
   "category": "reusable-bedsheets",
   "price": null,
   "icon": "sheet",
   "options": [
    {
     "name": "Colour",
     "values": [
      "Blue",
      "White"
     ]
    }
   ],
   "description": "Reusable hospital bedsheet in Zeen fabric. Available in blue and white.",
   "features": [
    "Zeen fabric",
    "Blue or white",
    "Reusable and washable",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/bedsheet-pc-1.jpg"
   ]
  },
  {
   "id": "drape-sheet-non-woven",
   "name": "Disposable Drape Sheet / Towel – Non Woven",
   "brand": "am-surgical",
   "category": "drape-sheets-non-woven",
   "price": null,
   "icon": "drape",
   "options": [
    {
     "name": "Size",
     "values": [
      "75×90 cm",
      "100×100 cm",
      "100×150 cm",
      "150×250 cm"
     ]
    },
    {
     "name": "Colour",
     "values": [
      "Medical Blue"
     ]
    }
   ],
   "description": "Disposable non-woven drape sheet / towel in medical blue. Four standard sizes from 75×90 cm to 150×250 cm.",
   "features": [
    "Non-woven, disposable",
    "Medical blue",
    "75×90, 100×100, 100×150, 150×250 cm",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/drape-sheet-non-woven-1.jpg",
    "assets/img/products/drape-sheet-non-woven-2.jpg"
   ]
  },
  {
   "id": "drape-sheet-absorbent",
   "name": "Disposable Drape Sheet / OT Towel – Absorbent",
   "brand": "am-surgical",
   "category": "drape-sheets-absorbent",
   "price": null,
   "icon": "towel",
   "options": [
    {
     "name": "Size",
     "values": [
      "75×90 cm",
      "100×100 cm",
      "100×150 cm",
      "150×250 cm"
     ]
    },
    {
     "name": "Colour",
     "values": [
      "Medical Blue"
     ]
    }
   ],
   "description": "Disposable absorbent drape sheet / OT towel in medical blue. Four standard sizes from 75×90 cm to 150×250 cm.",
   "features": [
    "Absorbent, disposable",
    "Medical blue",
    "75×90, 100×100, 100×150, 150×250 cm",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/drape-sheet-absorbent-1.jpg",
    "assets/img/products/drape-sheet-absorbent-2.jpg"
   ]
  },
  {
   "id": "ot-towel-zeen",
   "name": "OT Towel / Drape Sheet – Reusable Zeen",
   "brand": "am-surgical",
   "category": "drape-sheets-reusable",
   "price": null,
   "icon": "towel",
   "options": [
    {
     "name": "Size",
     "values": [
      "75×90 cm",
      "100×100 cm",
      "100×150 cm",
      "150×250 cm"
     ]
    },
    {
     "name": "Colour",
     "values": [
      "Green",
      "Blue"
     ]
    }
   ],
   "description": "Reusable OT towel / drape sheet in Zeen fabric. Green or blue, in four standard sizes.",
   "features": [
    "Zeen fabric, reusable",
    "Green or blue",
    "75×90, 100×100, 100×150, 150×250 cm",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/ot-towel-zeen-1.jpg",
    "assets/img/products/ot-towel-zeen-2.jpg"
   ]
  },
  {
   "id": "eye-drape-disposable",
   "name": "Eye Drape – Disposable",
   "brand": "am-surgical",
   "category": "eye-drapes",
   "price": null,
   "icon": "eye",
   "options": [
    {
     "name": "Size",
     "values": [
      "60×60 cm",
      "75×90 cm",
      "100×100 cm",
      "100×150 cm"
     ]
    }
   ],
   "description": "Disposable eye drape for ophthalmic procedures, in four sizes.",
   "features": [
    "Disposable",
    "60×60, 75×90, 100×100, 100×150 cm",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/eye-drape-disposable-1.jpg",
    "assets/img/products/eye-drape-disposable-2.jpg"
   ]
  },
  {
   "id": "eye-drape-reusable",
   "name": "Eye Drape – Reusable",
   "brand": "am-surgical",
   "category": "eye-drapes",
   "price": null,
   "icon": "eye",
   "options": [],
   "description": "Reusable eye drape in green cotton fabric.",
   "features": [
    "Green cotton fabric",
    "Reusable and washable",
    "Customized sizes available"
   ]
  },
  {
   "id": "c-section-drape",
   "name": "C-Section Drape",
   "brand": "am-surgical",
   "category": "surgical-drape-sheets",
   "price": null,
   "icon": "drape",
   "options": [
    {
     "name": "Type",
     "values": [
      "Disposable (absorbent)",
      "Reusable hospital linen fabric"
     ]
    }
   ],
   "description": "C-Section Drape, 200×300 cm, 70 gsm absorbent. Also available in reusable hospital linen fabric.",
   "features": [
    "Size: 200×300 cm",
    "70 GSM absorbent",
    "Also in reusable hospital linen fabric",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/c-section-drape-1.jpg",
    "assets/img/products/c-section-drape-2.jpg"
   ]
  },
  {
   "id": "pcnl-drape",
   "name": "PCNL Drape",
   "brand": "am-surgical",
   "category": "surgical-drape-sheets",
   "price": null,
   "icon": "drape",
   "options": [
    {
     "name": "Type",
     "values": [
      "Disposable (absorbent)",
      "Reusable hospital linen fabric"
     ]
    }
   ],
   "description": "PCNL Drape, 200×300 cm, absorbent. Also available in reusable hospital linen fabric.",
   "features": [
    "Size: 200×300 cm",
    "Absorbent",
    "Also in reusable hospital linen fabric",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/pcnl-drape-1.jpg",
    "assets/img/products/pcnl-drape-2.jpg",
    "assets/img/products/pcnl-drape-3.jpg"
   ]
  },
  {
   "id": "perine-drape",
   "name": "Perine Drape",
   "brand": "am-surgical",
   "category": "surgical-drape-sheets",
   "price": null,
   "icon": "drape",
   "options": [
    {
     "name": "Type",
     "values": [
      "Disposable (absorbent)",
      "Reusable hospital linen fabric"
     ]
    }
   ],
   "description": "Perine Drape, 200×300 cm, absorbent. Also available in reusable hospital linen fabric.",
   "features": [
    "Size: 200×300 cm",
    "Absorbent",
    "Also in reusable hospital linen fabric",
    "Customized sizes available"
   ]
  },
  {
   "id": "laparotomy-drape",
   "name": "Laparotomy Drape",
   "brand": "am-surgical",
   "category": "surgical-drape-sheets",
   "price": null,
   "icon": "drape",
   "options": [
    {
     "name": "Type",
     "values": [
      "Disposable (absorbent)",
      "Reusable hospital linen fabric"
     ]
    }
   ],
   "description": "Laparotomy Drape, 200×300 cm, absorbent. Also available in reusable hospital linen fabric.",
   "features": [
    "Size: 200×300 cm",
    "Absorbent",
    "Also in reusable hospital linen fabric",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/laparotomy-drape-1.jpg",
    "assets/img/products/laparotomy-drape-2.jpg"
   ]
  },
  {
   "id": "turp-drape",
   "name": "TURP Drape",
   "brand": "am-surgical",
   "category": "surgical-drape-sheets",
   "price": null,
   "icon": "drape",
   "options": [
    {
     "name": "Type",
     "values": [
      "Disposable (absorbent)",
      "Reusable hospital linen fabric"
     ]
    }
   ],
   "description": "TURP Drape, 200×300 cm, absorbent. Also available in reusable hospital linen fabric.",
   "features": [
    "Size: 200×300 cm",
    "Absorbent",
    "Also in reusable hospital linen fabric",
    "Customized sizes available"
   ]
  },
  {
   "id": "u-drape",
   "name": "U-Drape",
   "brand": "am-surgical",
   "category": "surgical-drape-sheets",
   "price": null,
   "icon": "drape",
   "options": [
    {
     "name": "Type",
     "values": [
      "Disposable (absorbent)",
      "Reusable hospital linen fabric"
     ]
    }
   ],
   "description": "U-Drape, 180×250 cm, absorbent. Also available in reusable hospital linen fabric.",
   "features": [
    "Size: 180×250 cm",
    "Absorbent",
    "Also in reusable hospital linen fabric",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/u-drape-1.jpg"
   ]
  },
  {
   "id": "aperture-drape",
   "name": "Aperture Drape",
   "brand": "am-surgical",
   "category": "surgical-drape-sheets",
   "price": null,
   "icon": "drape",
   "options": [
    {
     "name": "Type",
     "values": [
      "Disposable (absorbent)",
      "Reusable hospital linen fabric"
     ]
    }
   ],
   "description": "Aperture Drape, 100×150 cm, absorbent. Also available in reusable hospital linen fabric.",
   "features": [
    "Size: 100×150 cm",
    "Absorbent",
    "Also in reusable hospital linen fabric",
    "Customized sizes available"
   ]
  },
  {
   "id": "hole-drape",
   "name": "Hole Drape",
   "brand": "am-surgical",
   "category": "surgical-drape-sheets",
   "price": null,
   "icon": "drape",
   "options": [
    {
     "name": "Type",
     "values": [
      "Disposable (absorbent)",
      "Reusable hospital linen fabric"
     ]
    }
   ],
   "description": "Hole Drape, 150×200 cm, absorbent. Also available in reusable hospital linen fabric.",
   "features": [
    "Size: 150×200 cm",
    "Absorbent",
    "Also in reusable hospital linen fabric",
    "Customized sizes available"
   ]
  },
  {
   "id": "c-section-drape-pack",
   "name": "C-Section Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "Popular",
   "options": [],
   "description": "C-Section surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For C-Section",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/c-section-drape-pack-1.jpg"
   ]
  },
  {
   "id": "normal-delivery-drape-pack",
   "name": "Normal Delivery Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Normal Delivery surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For Normal Delivery",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/normal-delivery-drape-pack-1.jpg"
   ]
  },
  {
   "id": "orthopedic-drape-pack",
   "name": "Orthopedic Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Orthopedic surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For Orthopedic",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/orthopedic-drape-pack-1.jpg"
   ]
  },
  {
   "id": "angiography-drape-pack",
   "name": "Angiography Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Angiography surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For Angiography",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/angiography-drape-pack-1.jpg"
   ]
  },
  {
   "id": "pcnl-drape-pack",
   "name": "PCNL Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "PCNL surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For PCNL",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ]
  },
  {
   "id": "general-surgery-drape-pack",
   "name": "General Surgery Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "General Surgery surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For General Surgery",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/general-surgery-drape-pack-1.jpg"
   ]
  },
  {
   "id": "laparotomy-drape-pack",
   "name": "Laparotomy Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Laparotomy surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For Laparotomy",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ]
  },
  {
   "id": "turp-drape-pack",
   "name": "TURP Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "TURP surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For TURP",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/turp-drape-pack-1.jpg"
   ]
  },
  {
   "id": "angioplasty-drape-pack",
   "name": "Angioplasty Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Angioplasty surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For Angioplasty",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ]
  },
  {
   "id": "arthroscopy-drape-pack",
   "name": "Arthroscopy Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Arthroscopy surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For Arthroscopy",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/arthroscopy-drape-pack-1.jpg"
   ]
  },
  {
   "id": "under-buttock-drape-drape-pack",
   "name": "Under Buttock Drape Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Under Buttock Drape surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For Under Buttock Drape",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/under-buttock-drape-drape-pack-1.jpg"
   ]
  },
  {
   "id": "eye-surgery-drape-pack",
   "name": "Eye Surgery (Ophthalmic) Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Eye Surgery (Ophthalmic) surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For Eye Surgery (Ophthalmic)",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/eye-surgery-drape-pack-1.jpg"
   ]
  },
  {
   "id": "craniotomy-drape-pack",
   "name": "Craniotomy Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Craniotomy surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For Craniotomy",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ]
  },
  {
   "id": "spinal-drape-pack",
   "name": "Spinal Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Spinal surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For Spinal",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ]
  },
  {
   "id": "universal-drape-pack",
   "name": "Universal Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "Popular",
   "options": [],
   "description": "Universal surgical drape pack / kit. Contact us for the full pack contents, or ask for a custom kit.",
   "features": [
    "For Universal",
    "Ready-to-use pack",
    "Custom kits on request",
    "Customized sizes available"
   ]
  },
  {
   "id": "drape-sheet-adhesive",
   "name": "Disposable Drape Sheet with Adhesive Tape",
   "brand": "am-surgical",
   "category": "drape-sheets-absorbent",
   "price": null,
   "icon": "drape",
   "tag": "New",
   "options": [
    {
     "name": "Size",
     "values": [
      "75×90 cm",
      "100×100 cm",
      "100×150 cm",
      "150×250 cm"
     ]
    }
   ],
   "description": "Disposable drape sheet with adhesive tape, made of hydrophilic absorbent fabric with a water-resistant PE coated film.",
   "features": [
    "With adhesive tape",
    "Hydrophilic absorbent fabric",
    "PE coated film (water resistant)",
    "75×90, 100×100, 100×150, 150×250 cm",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/drape-sheet-adhesive-1.jpg"
   ]
  },
  {
   "id": "hospital-mattress-cover",
   "name": "Hospital Mattress Cover – Parachute Fabric",
   "brand": "am-surgical",
   "category": "reusable-bedsheets",
   "price": null,
   "icon": "sheet",
   "tag": "New",
   "options": [
    {
     "name": "Colour",
     "values": [
      "Medical Blue",
      "Maroon",
      "Black",
      "Green"
     ]
    }
   ],
   "description": "Water-resistant hospital mattress cover in parachute fabric, for better hygiene and a longer mattress life.",
   "features": [
    "Parachute fabric, water resistant",
    "Easy to wipe clean",
    "Protects the mattress",
    "Medical blue, maroon, black or green",
    "Customized sizes available"
   ],
   "images": [
    "assets/img/products/hospital-mattress-cover-1.jpg"
   ]
  },
  {
   "id": "surgical-apron",
   "name": "Surgical Apron – Parachute Fabric",
   "brand": "am-surgical",
   "category": "hospital-dresses-blankets",
   "price": null,
   "icon": "scrub",
   "tag": "New",
   "options": [
    {
     "name": "Colour",
     "values": [
      "Medical Blue",
      "Maroon",
      "Red",
      "Green"
     ]
    }
   ],
   "description": "Water-resistant surgical apron in parachute fabric. Easy to wipe clean and reusable.",
   "features": [
    "Parachute fabric, water resistant",
    "Wipeable surface, easy to clean",
    "Reusable",
    "Medical blue, maroon, red or green"
   ],
   "images": [
    "assets/img/products/surgical-apron-1.jpg"
   ]
  },
  {
   "id": "welcome-pack",
   "name": "Non-Sterile Welcome Pack (Patient Kit)",
   "brand": "am-surgical",
   "category": "hospital-dresses-blankets",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Disposable non-sterile welcome pack for admitted patients, with patient gown, cap, slippers, pillow cover and an elastic-edge bed cover.",
   "features": [
    "Patient gown (short sleeve)",
    "Cap and slippers",
    "Pillow cover and bed cover with elastic edges",
    "Contents can be customized on request"
   ],
   "images": [
    "assets/img/products/welcome-pack-1.jpg"
   ]
  },
  {
   "id": "gynaecology-cystoscopy-drape-pack",
   "name": "Gynaecology / Cystoscopy Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Disposable sterile gynaecology / cystoscopy pack. The photo lists everything in the pack. Contents can be customized on request.",
   "features": [
    "Disposable and sterile",
    "Full pack contents shown in the photo",
    "Contents can be customized on request"
   ],
   "images": [
    "assets/img/products/gynaecology-cystoscopy-drape-pack-1.jpg"
   ]
  },
  {
   "id": "hip-drape-pack",
   "name": "HIP Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Disposable sterile hip surgery pack. The photo lists everything in the pack. Contents can be customized on request.",
   "features": [
    "Disposable and sterile",
    "Full pack contents shown in the photo",
    "Contents can be customized on request"
   ],
   "images": [
    "assets/img/products/hip-drape-pack-1.jpg"
   ]
  },
  {
   "id": "lithotomy-gynaecology-drape-pack",
   "name": "Lithotomy Gynaecology Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Disposable sterile lithotomy gynaecology pack. The photo lists everything in the pack. Contents can be customized on request.",
   "features": [
    "Disposable and sterile",
    "Full pack contents shown in the photo",
    "Contents can be customized on request"
   ],
   "images": [
    "assets/img/products/lithotomy-gynaecology-drape-pack-1.jpg"
   ]
  },
  {
   "id": "laparoscopy-drape-pack",
   "name": "Laparoscopy Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Disposable sterile laparoscopy pack. The photo lists everything in the pack. Contents can be customized on request.",
   "features": [
    "Disposable and sterile",
    "Full pack contents shown in the photo",
    "Contents can be customized on request"
   ],
   "images": [
    "assets/img/products/laparoscopy-drape-pack-1.jpg"
   ]
  },
  {
   "id": "delivery-with-pouch-drape-pack",
   "name": "Delivery Drape Pack with Pouch",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Disposable sterile delivery pack. The photo lists everything in the pack. Contents can be customized on request.",
   "features": [
    "Disposable and sterile",
    "Full pack contents shown in the photo",
    "Contents can be customized on request"
   ],
   "images": [
    "assets/img/products/delivery-with-pouch-drape-pack-1.jpg"
   ]
  },
  {
   "id": "by-pass-drape-pack",
   "name": "By-Pass Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Disposable sterile by-pass (cardiac) pack. The photo lists everything in the pack. Contents can be customized on request.",
   "features": [
    "Disposable and sterile",
    "Full pack contents shown in the photo",
    "Contents can be customized on request"
   ],
   "images": [
    "assets/img/products/by-pass-drape-pack-1.jpg"
   ]
  },
  {
   "id": "ent-drape-pack",
   "name": "ENT Drape Pack / Kit",
   "brand": "am-surgical",
   "category": "surgical-drape-packs",
   "price": null,
   "icon": "kit",
   "tag": "",
   "options": [],
   "description": "Disposable sterile E.N.T. pack. The photo lists everything in the pack. Contents can be customized on request.",
   "features": [
    "Disposable and sterile",
    "Full pack contents shown in the photo",
    "Contents can be customized on request"
   ],
   "images": [
    "assets/img/products/ent-drape-pack-1.jpg"
   ]
  },
  {
   "id": "doctor-scrubs",
   "name": "Doctor Scrubs",
   "brand": "am-surgical",
   "category": "hospital-dresses-blankets",
   "price": null,
   "icon": "scrub",
   "options": [],
   "description": "Scrub suits for doctors and theatre staff.",
   "features": [
    "For doctors and OT staff",
    "Customized sizes available",
    "Bulk orders welcome"
   ],
   "images": [
    "assets/img/products/doctor-scrubs-1.jpg"
   ]
  },
  {
   "id": "lab-coat",
   "name": "Lab Coat",
   "brand": "am-surgical",
   "category": "hospital-dresses-blankets",
   "price": null,
   "icon": "coat",
   "options": [],
   "description": "Lab coats for doctors, lab staff and students.",
   "features": [
    "For doctors and lab staff",
    "Customized sizes available",
    "Bulk orders welcome"
   ]
  },
  {
   "id": "staff-dress",
   "name": "Staff Dress",
   "brand": "am-surgical",
   "category": "hospital-dresses-blankets",
   "price": null,
   "icon": "scrub",
   "options": [],
   "description": "Uniform dresses for hospital and clinic staff.",
   "features": [
    "Hospital and clinic staff",
    "Customized sizes available",
    "Bulk orders welcome"
   ]
  },
  {
   "id": "patient-dress",
   "name": "Patient Dress",
   "brand": "am-surgical",
   "category": "hospital-dresses-blankets",
   "price": null,
   "icon": "gown",
   "options": [],
   "description": "Patient dresses for wards and private rooms.",
   "features": [
    "For wards and rooms",
    "Customized sizes available",
    "Bulk orders welcome"
   ]
  },
  {
   "id": "hospital-blanket",
   "name": "Hospital Blanket",
   "brand": "am-surgical",
   "category": "hospital-dresses-blankets",
   "price": null,
   "icon": "blanket",
   "options": [
    {
     "name": "Colour",
     "values": [
      "Red",
      "Blue",
      "Grey"
     ]
    }
   ],
   "description": "Hospital blankets in red, blue and grey.",
   "features": [
    "Red, blue or grey",
    "Customized sizes available",
    "Bulk orders welcome"
   ],
   "images": [
    "assets/img/products/hospital-blanket-1.jpg",
    "assets/img/products/hospital-blanket-2.jpg",
    "assets/img/products/hospital-blanket-3.jpg"
   ]
  },
  {
   "id": "hospital-curtains",
   "name": "Hospital Curtains",
   "brand": "am-surgical",
   "category": "hospital-dresses-blankets",
   "price": null,
   "icon": "curtain",
   "options": [],
   "description": "Curtains for hospital wards, rooms and examination areas.",
   "features": [
    "Wards, rooms and exam areas",
    "Made to your size",
    "Bulk orders welcome"
   ]
  }
 ]
};

/* ---------------- menu ---------------- */
function onOpen() {
  SpreadsheetApp.getUi().createMenu("Advic Store")
    .addItem("1. Set up sheet (first time)", "setupSheet")
    .addItem("Publish changes now", "publishNow")
    .addItem("Link photos from Drive folder", "linkPhotos")
    .addItem("Show website feed link", "showFeedLink")
    .addItem("Add photos & new products (16 Dec)", "addPhotosAndNewProducts")
    .addItem("Add Slides tab (banner slider)", "addSlidesTab")
    .addToUi();
}

function ui_() { try { return SpreadsheetApp.getUi(); } catch (e) { return null; } }   // null when run from the script editor

function setupSheet() {
  const ui = ui_();
  const ss = SpreadsheetApp.getActive();
  const hasData = ss.getSheetByName("Products") && ss.getSheetByName("Products").getLastRow() > 1;
  if (hasData && (!ui || ui.alert("The Products tab already has data. Replace ALL tabs with the original product list?", ui.ButtonSet.YES_NO) !== ui.Button.YES)) { Logger.log("Products tab already has data – nothing changed."); return; }

  const S = SEED;
  const optsToText = p => (p.options || []).filter(o => o.values && o.values.length).map(o => o.name + " = " + o.values.join(", ")).join("; ");
  const feat = new Set(S.featured || []);
  write_("Settings", Object.keys(SETTING_HELP).map(k => [k, k === "photosFolderId" ? "" : (S.store[k] || ""), SETTING_HELP[k]]));
  write_("Slides", slideRows_(S.slides || []));
  write_("Categories", S.categories.map((c, i) => [i + 1, c.id, c.name, c.short || "", c.icon || ""]));
  write_("Collections", S.collections.map((c, i) => [i + 1, c.title, c.short || "", c.eyebrow || "", c.about || "", (c.categories || []).join(", "), c.link || ""]));
  write_("Brands", S.brands.map(b => [b.id, b.name, b.logo || "", b.color || "", b.about || ""]));
  write_("Reviews", (S.reviews || []).map(r => [true, r.name, r.role || "", r.rating || 5, r.text]));
  write_("Products", S.products.map((p, i) => [true, feat.has(p.id), i + 1, p.id, p.name, p.category, p.brand, p.price == null ? "" : p.price, p.oldPrice || "", p.tag || "", p.icon || "", optsToText(p), p.description || "", (p.features || []).join("; "), (p.images || []).join("\n")]));

  ["Products", "Reviews", "Slides"].forEach(n => { const sh = ss.getSheetByName(n); const last = Math.max(sh.getLastRow(), 2);
    sh.getRange(2, 1, last - 1, 1).insertCheckboxes(); if (n === "Products") sh.getRange(2, 2, last - 1, 1).insertCheckboxes(); });
  const def = ss.getSheetByName("Sheet1"); if (def && def.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(def);
  ss.setActiveSheet(ss.getSheetByName("Products"));
  publishNow();
  const msg = "Done! Your products are in the sheet.";
  if (ui) ui.alert(msg + "\n\nNext: Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone), then copy the Web app URL."); else Logger.log(msg);
}

function write_(name, rows) {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  const head = TABS[name];
  sh.clear(); sh.clearNotes();
  sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight("bold").setBackground("#002E70").setFontColor("#FFFFFF");
  if (rows.length) sh.getRange(2, 1, rows.length, head.length).setValues(rows.map(r => head.map((_, i) => r[i] === undefined ? "" : r[i])));
  sh.setFrozenRows(1);
  head.forEach((h, i) => { if (NOTES[h]) sh.getRange(1, i + 1).setNote(NOTES[h]); });
  sh.getRange(1, 1, Math.max(rows.length + 1, 2), head.length).setVerticalAlignment("top").setWrap(true);
  sh.autoResizeColumns(1, head.length);
  for (let i = 1; i <= head.length; i++) if (sh.getColumnWidth(i) > 320) sh.setColumnWidth(i, 320);
}

function slideRows_(slides) {
  return slides.map((s, i) => { const b = s.buttons || []; return [true, i + 1, s.image || "", s.label || "", s.eyebrow || "", s.title || "", s.text || "",
    (b[0] || [])[0] || "", (b[0] || [])[1] || "", (b[1] || [])[0] || "", (b[1] || [])[1] || ""]; });
}

/* One-time: adds the Slides tab (home page banner slider) if it is missing. */
function addSlidesTab() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName("Slides");
  if (sh && sh.getLastRow() > 1) { Logger.log("Slides tab already has slides – nothing changed."); return; }
  write_("Slides", slideRows_(SEED.slides || []));
  const s2 = ss.getSheetByName("Slides"); s2.getRange(2, 1, Math.max(s2.getLastRow() - 1, 1), 1).insertCheckboxes();
  publishNow();
  Logger.log("Slides tab added with " + (SEED.slides || []).length + " slides.");
}

/* ---------------- the website feed ---------------- */
function doGet() {
  const cache = CacheService.getScriptCache();
  let json = cache.get("feed");
  if (!json) { json = JSON.stringify(buildFeed_()); if (json.length < 95000) cache.put("feed", json, 300); }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

function publishNow() {
  CacheService.getScriptCache().remove("feed");
  try { SpreadsheetApp.getActive().toast("The website will show your latest changes on its next page load.", "Advic Store", 5); } catch (e) {}
}

function onEdit() { CacheService.getScriptCache().remove("feed"); }

function rows_(name) {
  const sh = SpreadsheetApp.getActive().getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return [];
  const v = sh.getRange(1, 1, sh.getLastRow(), sh.getLastColumn()).getValues();
  const head = v.shift().map(String);
  return v.filter(r => r.some(c => c !== "" && c !== false)).map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}
const str_ = v => (v === null || v === undefined) ? "" : String(v).trim();
const yes_ = v => v === true || /^(true|yes|y|1|✓)$/i.test(str_(v));
const num_ = v => { const s = str_(v).replace(/[^0-9.]/g, ""); return s === "" ? null : Number(s); };
const order_ = (a, b) => (Number(a.Order) || 9999) - (Number(b.Order) || 9999);

function imgUrl_(u) {
  u = str_(u); if (!u) return "";
  const m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/) || u.match(/^([\w-]{25,})$/);
  return m ? "https://lh3.googleusercontent.com/d/" + m[1] + "=w1000" : u;
}

function buildFeed_() {
  const store = {};
  rows_("Settings").forEach(r => { const k = str_(r.Key); if (k && k !== "photosFolderId") store[k] = str_(r.Value); });
  const categories = rows_("Categories").sort(order_).map(r => ({ id: str_(r.ID), name: str_(r.Name), short: str_(r["Short name"]) || undefined, icon: str_(r.Icon) || "sheet" })).filter(c => c.id);
  const collections = rows_("Collections").sort(order_).map(r => ({ title: str_(r.Title), short: str_(r["Short title"]) || undefined, eyebrow: str_(r["Small label"]), about: str_(r.Description),
    categories: str_(r["Category IDs"]).split(",").map(s => s.trim()).filter(Boolean), link: str_(r.Link) })).filter(c => c.title);
  const brands = rows_("Brands").map(r => ({ id: str_(r.ID), name: str_(r.Name), logo: str_(r.Logo) ? imgUrl_(r.Logo) : null, color: str_(r.Colour) || "#002E70", about: str_(r.About) })).filter(b => b.id);
  const reviews = rows_("Reviews").filter(r => yes_(r["Show on site"]) && str_(r["Customer name"]) && str_(r.Review))
    .map(r => ({ name: str_(r["Customer name"]), role: str_(r["City / hospital"]), rating: Math.max(1, Math.min(5, Number(r["Rating (1-5)"]) || 5)), text: str_(r.Review) }));
  const slides = rows_("Slides").filter(r => yes_(r["Show on site"]) && (str_(r.Image) || str_(r.Title))).sort(order_).map(r => ({
    image: imgUrl_(r.Image), label: str_(r["Card label"]), eyebrow: str_(r["Small label"]), title: str_(r.Title), text: str_(r.Text),
    buttons: [[str_(r["Button 1 text"]), str_(r["Button 1 link"])], [str_(r["Button 2 text"]), str_(r["Button 2 link"])]].filter(b => b[0]) }));
  const featured = [];
  const products = rows_("Products").filter(r => yes_(r["Show on site"]) && str_(r.ID) && str_(r.Name)).sort(order_).map(r => {
    if (yes_(r.Featured)) featured.push(str_(r.ID));
    const options = str_(r.Options).split(";").map(g => g.split("=")).filter(g => g.length === 2)
      .map(([n, v]) => ({ name: n.trim(), values: v.split(",").map(s => s.trim()).filter(Boolean) })).filter(o => o.name && o.values.length);
    return { id: str_(r.ID), name: str_(r.Name), category: str_(r["Category ID"]), brand: str_(r["Brand ID"]) || (brands[0] && brands[0].id) || "",
      price: num_(r["Price (Rs)"]), oldPrice: num_(r["Old price (Rs)"]), tag: str_(r.Tag), icon: str_(r.Icon) || undefined, options,
      description: str_(r.Description), features: str_(r.Features).split(";").map(s => s.trim()).filter(Boolean),
      images: str_(r.Images).split(/[\n,]+/).map(imgUrl_).filter(Boolean) };
  });
  return { updated: new Date().toISOString(), store, slides, categories, collections, brands, featured, reviews, products };
}

/* ---------------- orders from the website ---------------- */
const ORDER_TYPES = { order: "Order", quote: "Bulk quote", contact: "Message" };
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const type = ORDER_TYPES[d.type];
    const cut = (v, n) => str_(v).replace(/^[=+\-@]/, "'$&").slice(0, n || 500);   // stop formulas being injected
    if (!type || d.website) return json_({ ok: false });                          // "website" is a hidden spam trap
    if (!str_(d.name) || !str_(d.phone)) return json_({ ok: false });
    lock.waitLock(10000);
    const ss = SpreadsheetApp.getActive();
    let sh = ss.getSheetByName("Orders");
    if (!sh) { write_("Orders", []); sh = ss.getSheetByName("Orders"); sh.setTabColor("#1DA851"); }
    sh.appendRow([new Date(), type, "New", cut(d.name, 120), cut(d.phone, 40), cut(d.city, 80), cut(d.address, 400),
                  cut(d.items, 3000), cut(d.subtotal, 60), cut(d.payment, 60), cut(d.note, 1000), cut(d.page, 200)]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ---------------- photos from a Drive folder ---------------- */
/* Name each photo after the product ID: disposable-gown-1.jpg, disposable-gown-2.jpg …
   Put them in one Drive folder, paste the folder ID on the Settings tab (photosFolderId), then run this. */
function linkPhotos() {
  const ui = SpreadsheetApp.getUi();
  const id = (rows_("Settings").find(r => str_(r.Key) === "photosFolderId") || {}).Value;
  if (!str_(id)) { ui.alert('First paste your Drive folder ID next to "photosFolderId" on the Settings tab.'); return; }
  if (ui.alert("This makes the photos in that folder viewable by anyone with the link (needed for the website) and writes them into the Images column. Continue?", ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  const files = [], it = DriveApp.getFolderById(str_(id).replace(/.*folders\//, "").replace(/[?#].*/, "")).getFiles();
  while (it.hasNext()) { const f = it.next(); if (/^image\//.test(f.getMimeType())) files.push(f); }
  const sh = SpreadsheetApp.getActive().getSheetByName("Products");
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  const cId = head.indexOf("ID"), cImg = head.indexOf("Images");
  const data = sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).getValues();
  let linked = 0;
  data.forEach((r, i) => {
    const pid = str_(r[cId]); if (!pid) return;
    const mine = files.filter(f => f.getName().replace(/\.[^.]+$/, "").replace(/-\d+$/, "") === pid)
      .sort((a, b) => a.getName().localeCompare(b.getName(), undefined, { numeric: true }));
    if (!mine.length) return;
    mine.forEach(f => f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW));
    sh.getRange(i + 2, cImg + 1).setValue(mine.map(f => "https://lh3.googleusercontent.com/d/" + f.getId() + "=w1000").join("\n"));
    linked++;
  });
  publishNow();
  ui.alert(linked + " products now have photos.");
}

/* ---------------- one-time update: photos + new products (16 Dec 2026) ----------------
   Fills the Images column for products that have no photo yet and adds products that are missing.
   Safe to run more than once: it never overwrites photos you set yourself or duplicates products. */
function addPhotosAndNewProducts() {
  const sh = SpreadsheetApp.getActive().getSheetByName("Products");
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  const col = n => head.indexOf(n);
  const last = sh.getLastRow();
  const data = last > 1 ? sh.getRange(2, 1, last - 1, head.length).getValues() : [];
  const have = {}; data.forEach((r, i) => have[str_(r[col("ID")])] = i);
  const byId = {}; SEED.products.forEach(p => byId[p.id] = p);
  let photos = 0, added = 0;
  Object.keys(byId).forEach(id => {
    const p = byId[id], imgs = (p.images || []).join("\n");
    if (id in have) {
      const i = have[id];
      if (imgs && !str_(data[i][col("Images")])) { sh.getRange(i + 2, col("Images") + 1).setValue(imgs); photos++; }
    } else {
      const optsToText = (p.options || []).filter(o => o.values && o.values.length).map(o => o.name + " = " + o.values.join(", ")).join("; ");
      const row = head.map(h => ({ "Show on site": true, "Featured": false, "Order": sh.getLastRow(), "ID": p.id, "Name": p.name, "Category ID": p.category,
        "Brand ID": p.brand, "Price (Rs)": p.price == null ? "" : p.price, "Old price (Rs)": p.oldPrice || "", "Tag": p.tag || "", "Icon": p.icon || "",
        "Options": optsToText, "Description": p.description || "", "Features": (p.features || []).join("; "), "Images": imgs })[h] ?? "");
      sh.appendRow(row);
      sh.getRange(sh.getLastRow(), col("Show on site") + 1, 1, 2).insertCheckboxes();
      sh.getRange(sh.getLastRow(), col("Show on site") + 1).setValue(true);
      added++; if (imgs) photos++;
    }
  });
  publishNow();
  Logger.log(photos + " products got photos, " + added + " new products added.");
}

function showFeedLink() {
  const url = ScriptApp.getService().getUrl();
  SpreadsheetApp.getUi().alert(url ? "Your website feed link:\n\n" + url : "Not deployed yet. In Apps Script: Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).");
}
