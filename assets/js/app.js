/* Advic Medicare – store logic (header, footer, cart, pages).
   Store details, brands and products live in config.js. */
function startStore() {
  "use strict";
  const S = window.STORE, BRANDS = window.BRANDS, CATS = window.CATEGORIES, PRODUCTS = window.PRODUCTS;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const params = new URLSearchParams(location.search);
  const brandOf = id => BRANDS.find(b => b.id === id);
  const catOf = id => CATS.find(c => c.id === id);
  const cname = c => (c && (c.short || c.name)) || "";
  const catImg = c => { if (!c) return ""; if (c.image) return c.image; const p = PRODUCTS.find(x => x.category === c.id && x.images && x.images.length); return p ? p.images[0] : ""; };
  const imgTag = (src, cls) => `<img${cls ? ` class="${cls}"` : ""} src="${esc(src)}" alt="" loading="lazy" decoding="async">`;
  const productOf = id => PRODUCTS.find(p => p.id === id);
  const money = n => S.currency + " " + Number(n).toLocaleString("en-PK");
  const priceHTML = p => p.price == null ? `<span class="price ask">Ask for price</span>`
    : `<span class="price">${money(p.price)}${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ""}</span>`;
  /* save a copy of orders / quote requests / messages to the Google Sheet "Orders" tab */
  const toSheet = (type, data) => {
    const url = (window.SHEET_URL || "").trim(); if (!url) return;
    try { fetch(url, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(Object.assign({ type, page: location.pathname.replace(/^\//, "") || "index.html" }, data)) }).catch(() => {}); } catch (e) {}
  };
  const HONEYPOT = `<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">`;
  const waLink = text => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;

  /* ---------- icons ---------- */
  const st = 'fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const ICON = {
    sheet: `<svg viewBox="0 0 48 48" ${st}><rect x="6" y="12" width="36" height="24" rx="3"/><path d="M6 18h36M12 12v24M30 24h6M30 29h6"/></svg>`,
    gown: `<svg viewBox="0 0 48 48" ${st}><path d="M18 6l-8 6 3 8 3-2v24h16V18l3 2 3-8-8-6"/><path d="M18 6c1 3 3 5 6 5s5-2 6-5M24 11v31"/></svg>`,
    surg: `<svg viewBox="0 0 48 48" ${st}><path d="M17 6l-9 7 4 9 4-3v23h16V19l4 3 4-9-9-7"/><path d="M17 6c1.5 3 4 4 7 4s5.5-1 7-4M16 24h16"/></svg>`,
    scrub: `<svg viewBox="0 0 48 48" ${st}><path d="M16 6l-8 5 3 8 4-2v12h18V17l4 2 3-8-8-5"/><path d="M19 6l5 7 5-7M15 29l-1 13h8l2-9 2 9h8l-1-13"/></svg>`,
    coat: `<svg viewBox="0 0 48 48" ${st}><path d="M17 6l-9 6 2 30h28l2-30-9-6"/><path d="M17 6l7 10 7-10M24 16v26M14 30h5M29 30h5"/></svg>`,
    drape: `<svg viewBox="0 0 48 48" ${st}><path d="M6 10h36v28H6z"/><circle cx="24" cy="24" r="5"/><path d="M6 16h36M6 32h36"/></svg>`,
    pillow: `<svg viewBox="0 0 48 48" ${st}><path d="M8 16c0-4 4-5 16-5s16 1 16 5v16c0 4-4 5-16 5s-16-1-16-5z"/><path d="M14 20h20"/></svg>`,
    blanket: `<svg viewBox="0 0 48 48" ${st}><path d="M8 10h32v22H8z"/><path d="M8 32c0 4 4 6 8 6h24V28M8 16h32M8 22h32"/></svg>`,
    towel: `<svg viewBox="0 0 48 48" ${st}><path d="M10 8h28v32H10z"/><path d="M10 32h28M10 35h28M18 8v24"/></svg>`
  };
  ICON.eye = `<svg viewBox="0 0 48 48" ${st}><rect x="6" y="10" width="36" height="28" rx="3"/><path d="M14 24c3-4 6.5-6 10-6s7 2 10 6c-3 4-6.5 6-10 6s-7-2-10-6z"/><circle cx="24" cy="24" r="2.5"/></svg>`;
  ICON.kit = `<svg viewBox="0 0 48 48" ${st}><rect x="6" y="14" width="36" height="26" rx="3"/><path d="M17 14v-4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M24 21v12M18 27h12"/></svg>`;
  ICON.curtain = `<svg viewBox="0 0 48 48" ${st}><path d="M6 8h36M10 8v32M38 8v32"/><path d="M10 8c4 8 4 24 10 32M38 8c-4 8-4 24-10 32"/></svg>`;
  const optsOf = p => p.options && p.options.length ? p.options : (p.sizes && p.sizes.length ? [{ name: "Size", values: p.sizes }] : []);
  const defaultChoice = p => optsOf(p).map(o => o.values.length ? o.values[0] : "").filter(Boolean).join(", ");
  const NAME_ICON = [["lab coat", "coat"], ["pillow", "pillow"], ["towel", "towel"], ["blanket", "blanket"], ["wrap", "drape"]];
  const iconFor = p => { if (p.icon && ICON[p.icon]) return ICON[p.icon]; const n = p.name.toLowerCase(); const m = NAME_ICON.find(([k]) => n.includes(k)); return ICON[m ? m[1] : (catOf(p.category)?.icon || "sheet")]; };
  const pimg = (p, i = 0) => `<div class="pimg">${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}${p.images && p.images[i] ? `<img src="${esc(p.images[i])}" alt="${esc(p.name)}" loading="lazy">` : iconFor(p)}</div>`;
  const svg = (d, w = 22) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const WA_SVG = `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z"/></svg>`;
  const bmark = b => `<div class="bmark" style="background:${esc(b.color)}">${b.logo ? `<img src="${esc(b.logo)}" alt="${esc(b.name)} logo">` : esc(b.name)}</div>`;

  /* ---------- cart (saved in the browser) ---------- */
  const CART_KEY = "advic-cart-v1";
  const Cart = {
    get() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; } },
    set(items) { try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) {} updateCount(); },
    add(id, size, qty = 1) {
      const items = Cart.get(); const f = items.find(i => i.id === id && i.size === size);
      f ? (f.qty += qty) : items.push({ id, size, qty }); Cart.set(items);
    },
    count() { return Cart.get().reduce((n, i) => n + i.qty, 0); }
  };
  function updateCount() { document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = Cart.count()); }

  function toast(html) {
    let t = $("#toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.innerHTML = html; t.classList.add("show"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- shared header & footer ---------- */
  const ARROW = svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 18);
  const CHEV = `<svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
  function header() {
    const page = document.body.dataset.page;
    const on = k => k === page ? ' class="on" aria-current="page"' : "";
    const el = $("#site-header"); if (!el) return;
    const wa = waLink("Assalam o Alaikum " + S.name + ", I have a question.");
    const mq = [['<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>', "Delivery all over Pakistan"],
      ['<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>', "Customized sizes on every item"],
      ['<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>', "Bulk orders for hospitals &amp; clinics"],
      ['<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', "Disposable &amp; reusable hospital linen"],
      ['<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"/>', `Order on WhatsApp <a href="${wa}" target="_blank" rel="noopener">${esc(S.phone)}</a>`]];
    const mqSet = (hide) => `<div class="mq-set"${hide ? ' aria-hidden="true"' : ""}>${mq.map(([i, x]) => `<span class="mq-it">${svg(i, 15)}${x}</span><span class="mq-dot"></span>`).join("")}</div>`;
    el.outerHTML = `<div class="topbar mq"><div class="mq-track">${mqSet(false)}${mqSet(true)}</div></div>
    <header class="site-header" id="siteHeader">
      <div class="wrap hrow">
        <a class="logo" href="index.html" aria-label="${esc(S.name)} home"><img src="assets/img/logo-mark.jpg" alt="AM Surgical"><span><b>${esc(S.name)}</b><small>${esc(S.tagline.toUpperCase())}</small></span></a>
        <form class="search" action="shop.html" role="search">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', 20)}<label class="sr" for="hq">Search products</label><input id="hq" name="q" type="search" placeholder="Search bedsheets, gowns, scrubs…" value="${esc(params.get("q") || "")}"><button class="shine" type="submit">Search</button></form>
        <div class="hicons">
          <a class="hact hide-sm shine" href="${wa}" target="_blank" rel="noopener"><span class="ic">${svg('<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"/>', 24)}</span><span class="lbl"><small>Need help?</small><b>WhatsApp us</b></span></a>
          <a class="hact shine" href="cart.html" aria-label="Cart"><span class="ic">${svg('<path d="M3 4h2l2.4 11h11.2L21 7H6.2"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>', 24)}<span class="badge" data-cart-count>0</span></span><span class="lbl"><small>Your</small><b>Cart</b></span></a>
          <button class="hact menu-btn" id="menuBtn" aria-label="Menu" aria-expanded="false">${svg('<path d="M4 7h16M4 12h16M4 17h16"/>', 24)}</button>
        </div>
      </div>
      <nav class="navbar" id="navbar" aria-label="Main"><div class="wrap"><ul class="mainnav">
        <li><a href="index.html"${on("home")}>Home</a></li>
        <li><a href="shop.html"${on("shop")}>Shop ${CHEV}</a>
          <div class="drop">${CATS.map(c => `<a href="shop.html?category=${c.id}"><span class="di${catImg(c) ? " ph" : ""}">${catImg(c) ? imgTag(catImg(c)) : ICON[c.icon]}</span>${esc(cname(c))}</a>`).join("")}<a class="all" href="shop.html">View all products →</a></div></li>
        <li><a href="brands.html"${on("brands") || on("brand")}>Brands ${CHEV}</a>
          <div class="drop">${BRANDS.map(b => `<a href="brand.html?id=${b.id}"><span class="di" style="${b.logo ? "" : `background:${esc(b.color)};color:#fff`}">${b.logo ? `<img src="${esc(b.logo)}" alt="">` : esc(b.name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase())}</span>${esc(b.name)}</a>`).join("")}<a class="all" href="brands.html">All brands →</a></div></li>
        <li><a href="bulk-orders.html"${on("bulk")}>Bulk orders</a></li>
        <li><a href="about.html"${on("about")}>About us</a></li>
        <li><a href="contact.html"${on("contact")}>Contact</a></li>
        <li class="pill"><a class="shine" href="${wa}" target="_blank" rel="noopener">${svg('<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"/>', 16)}Order on WhatsApp</a></li>
      </ul></div></nav>
    </header>`;
    $("#menuBtn").onclick = e => { const n = $("#navbar"); n.classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", n.classList.contains("open")); };
    const h = $("#siteHeader"); const onScroll = () => h.classList.toggle("scrolled", scrollY > 8); addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  function footer() {
    const el = $("#site-footer"); if (!el) return;
    const soc = Object.entries(S.social || {}).filter(([, v]) => v);
    const socIcon = { facebook: '<path d="M15 3h-3a4 4 0 0 0-4 4v3H6v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>', instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>', tiktok: '<path d="M14 3v11a4 4 0 1 1-4-4M14 3c.5 3 2.5 5 5 5"/>' };
    const wa = waLink("Assalam o Alaikum " + S.name + ", I have a question.");
    const shop = (window.HOME_SECTIONS || []).map(s => `<a href="${esc(s.link)}">${esc(s.short || s.title)}</a>`).join("");
    el.outerHTML = `<footer class="site-footer"><div class="wrap">
      <div class="fgrid">
        <div class="fabout">
          <a class="flogo" href="index.html"><img src="assets/img/logo-mark.jpg" alt="AM Surgical"><span><b>${esc(S.name)}</b><small>${esc(S.tagline.toUpperCase())}</small></span></a>
          <p>Surgical gowns, drapes and hospital linen. ${esc(S.customNote || "")}</p>
          ${soc.length ? `<div class="social">${soc.map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener" aria-label="${k}">${svg(socIcon[k] || "", 18)}</a>`).join("")}</div>` : ""}
        </div>
        <div class="fcol"><h4>Shop</h4><a href="shop.html">All products</a>${shop}</div>
        <div class="fcol"><h4>Help</h4><a href="bulk-orders.html">Bulk orders</a><a href="faq.html">FAQs</a><a href="shipping-returns.html">Shipping &amp; returns</a><a href="privacy-policy.html">Privacy policy</a><a href="terms.html">Terms</a></div>
        <div class="fcontact"><h4>Contact</h4>
          <a href="${wa}" target="_blank" rel="noopener">${svg('<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"/>', 16)}${esc(S.phone)}</a>
          ${S.email ? `<a href="mailto:${esc(S.email)}">${svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', 16)}${esc(S.email)}</a>` : ""}
          <span>${svg('<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>', 16)}${esc(S.address)}</span>
          ${S.hours ? `<span>${svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', 16)}${esc(S.hours)}</span>` : ""}
        </div>
      </div>
      <nav class="fmini" aria-label="Footer"><a href="shop.html">Shop</a><a href="bulk-orders.html">Bulk orders</a><a href="about.html">About</a><a href="faq.html">FAQs</a><a href="shipping-returns.html">Shipping</a><a href="privacy-policy.html">Privacy</a><a href="terms.html">Terms</a><a href="contact.html">Contact</a></nav>
      <div class="copy"><span>© ${new Date().getFullYear()} ${esc(S.name)} · AM Surgical</span><span class="paychips"><span>Cash on delivery</span><span>Bank transfer</span><span>JazzCash</span><span>Easypaisa</span></span></div>
    </div></footer>
    <a class="fab" href="${wa}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${WA_SVG}</a>`;
  }

  /* ---------- product card ---------- */
  function card(p) {
    const b = brandOf(p.brand) || { name: "" };
    const c = catOf(p.category) || { name: "" };
    const url = `product.html?id=${encodeURIComponent(p.id)}`;
    const opts = optsOf(p); const multi = opts.some(o => o.values.length > 1);
    const first = opts.find(o => o.values.length > 1);
    return `<div class="card">
      <a class="pimg-link" href="${url}" aria-label="${esc(p.name)}">${pimg(p)}</a>
      <div class="cbody">
        <a class="bn" href="brand.html?id=${esc(p.brand)}">${esc(b.name)}</a>
        <h3><a href="${url}">${esc(p.name)}</a></h3>
        <span class="meta">${first ? esc(first.values.join(" · ")) : esc(c.name)}</span>
        <div class="cfoot">${priceHTML(p)}
          ${multi ? `<a class="add" href="${url}">Choose options</a>` : `<button class="add" data-add="${esc(p.id)}">Add to cart</button>`}</div>
      </div>
    </div>`;
  }
  const grid = list => list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<p class="empty">No products found.</p>`;

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-add]"); if (!t) return;
    const p = productOf(t.dataset.add); if (!p) return;
    Cart.add(p.id, defaultChoice(p), 1);
    toast(`Added: ${esc(p.name)} <a href="cart.html">View cart</a>`);
    t.classList.add("done"); t.textContent = "Added ✓"; setTimeout(() => { t.classList.remove("done"); t.textContent = "Add to cart"; }, 1200);
  });

  const TRUST = `<div class="trust"><div class="wrap g">
    <div><span class="ti">${svg('<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>', 26)}</span><h3>Delivery across Pakistan</h3><p>We ship to every city. Order online or visit our store.</p></div>
    <div><span class="ti">${svg('<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="M12 8v8M8 12h8"/>', 26)}</span><h3>Hospital-grade quality</h3><p>Fabrics chosen for repeated hot washing and patient comfort.</p></div>
    <div><span class="ti">${svg('<path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8"/>', 26)}</span><h3>Bulk &amp; hospital orders</h3><p>Special pricing and custom sizes for large orders.</p></div>
    <div><span class="ti">${svg('<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"/>', 26)}</span><h3>Easy WhatsApp ordering</h3><p>Add products to your cart and send your order to us in one tap.</p></div>
  </div></div>`;
  const BULK_CTA = `<section><div class="wrap"><div class="cta"><div><span class="eyebrow" style="color:#A9CBF2">For hospitals &amp; clinics</span><h2 style="margin-top:8px">Buying for a hospital or clinic?</h2><p>Send us your list of products and quantities. We'll reply with bulk prices and delivery time.</p></div><a class="btn white" href="bulk-orders.html">Request a bulk quote</a></div></div></section>`;

  const btile = (b, withAbout) => `<a class="btile" href="brand.html?id=${b.id}">${bmark(b)}${withAbout ? "" : ""}<div class="bt"><span><b>${esc(b.name)}</b><small>${PRODUCTS.filter(p => p.brand === b.id).length} products</small></span><span class="go">${ARROW}</span></div>${withAbout ? `<p>${esc(b.about)}</p>` : ""}</a>`;

  /* ---------- pages ---------- */
  /* ---------- category slider (auto-scrolls left to right, loops) ---------- */
  function catSlider() {
    const track = $("#catTiles"); if (!track) return;
    const tile = (c, i, clone) => { const n = PRODUCTS.filter(p => p.category === c.id).length;
      const ex = PRODUCTS.filter(p => p.category === c.id).slice(0, 2).map(p => p.name.replace(/ – .*/, "").replace(/ \/ .*/, "")).filter((v, j, a) => a.indexOf(v) === j);
      return `<a class="ctile" href="shop.html?category=${c.id}" style="--d:${i}"${clone ? ' aria-hidden="true" tabindex="-1"' : ""}>
        <span class="bd" aria-hidden="true"></span><span class="num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        <span class="ic${catImg(c) ? " photo" : ""}"><span class="ring"></span><span class="glow"></span>${catImg(c) ? imgTag(catImg(c)) : ICON[c.icon]}</span>
        <b>${esc(cname(c))}</b><small>${n} product${n === 1 ? "" : "s"}</small>
        <span class="ex">${ex.map(e => `<em>${esc(e)}</em>`).join("")}</span>
        <span class="go">Shop now ${svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 15)}</span></a>`; };
    track.innerHTML = CATS.map((c, i) => tile(c, i, false)).join("") + CATS.map((c, i) => tile(c, i, true)).join("");
    autoRail(track, { dir: -1, speed: 0.45, prev: $("#catPrev"), next: $("#catNext") });
  }

  /* Endless auto-scrolling row. The track must hold its items twice.
     dir -1: items travel left → right.  dir 1: items travel right → left. */
  function autoRail(track, o) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let paused = false, resumeT = null, pos = null;
    const half = () => track.scrollWidth / 2;
    const wrapPos = v => { const h = half(); if (v <= 0) return v + h; if (v >= h) return v - h; return v; };
    const loop = () => {
      if (!paused && half() > track.clientWidth / 2) { pos = wrapPos((pos == null ? track.scrollLeft : pos) + o.dir * o.speed); track.scrollLeft = pos; }
      requestAnimationFrame(loop);
    };
    const hold = ms => { paused = true; clearTimeout(resumeT); if (ms) resumeT = setTimeout(() => { pos = track.scrollLeft; paused = false; }, ms); };
    track.addEventListener("scroll", () => { if (paused) { const h = half(); if (track.scrollLeft < 2) track.scrollLeft += h; else if (track.scrollLeft > h * 1.98) track.scrollLeft -= h; } }, { passive: true });
    ["mouseenter", "focusin", "touchstart"].forEach(ev => track.addEventListener(ev, () => hold(0), { passive: true }));
    ["mouseleave", "focusout", "touchend"].forEach(ev => track.addEventListener(ev, () => hold(2500), { passive: true }));
    const step = () => (track.firstElementChild?.offsetWidth || 240) + 20;
    if (o.prev) o.prev.onclick = () => { hold(3500); track.scrollBy({ left: -step() * 2, behavior: "smooth" }); };
    if (o.next) o.next.onclick = () => { hold(3500); track.scrollBy({ left: step() * 2, behavior: "smooth" }); };
    let dx = null, sl = 0, moved = false;
    track.addEventListener("mousedown", e => { dx = e.clientX; sl = track.scrollLeft; moved = false; track.classList.add("drag"); e.preventDefault(); });
    addEventListener("mousemove", e => { if (dx == null) return; const d = e.clientX - dx; if (Math.abs(d) > 4) moved = true; track.scrollLeft = sl - d; });
    addEventListener("mouseup", () => { if (dx == null) return; dx = null; track.classList.remove("drag"); hold(2500); });
    track.addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    requestAnimationFrame(() => { track.scrollLeft = o.dir < 0 ? half() : 0; pos = track.scrollLeft; if (!reduce) loop(); });
    document.addEventListener("visibilitychange", () => { if (document.hidden) hold(0); else hold(500); });
  }

  /* ---------- featured products (auto-slides to the right) ---------- */
  function featured() {
    const ring = $("#featRing"); if (!ring) return;
    const stage = $("#feat3d"), dots = $("#featDots");
    const ids = window.FEATURED && window.FEATURED.length ? window.FEATURED : PRODUCTS.slice(0, 8).map(p => p.id);
    const list = ids.map(productOf).filter(Boolean).slice(0, 8);
    const n = list.length; if (!n) return;
    ring.innerHTML = list.map((p, i) => {
      const c = catOf(p.category) || { name: "" }, url = `product.html?id=${encodeURIComponent(p.id)}`;
      return `<div class="g3-card" data-i="${i}">
        <a class="g3-img" href="${url}" tabindex="-1">${pimg(p)}</a>
        <div class="g3-body"><span class="g3-cat">${esc(c.short || c.name)}</span>
          <h3><a href="${url}" tabindex="-1">${esc(p.name)}</a></h3>
          <span class="g3-meta"><i></i>Customized sizes available</span>
          <div class="g3-acts"><a class="btn" href="${url}" tabindex="-1">View product</a>
            <a class="g3-wa" href="${waLink("Assalam o Alaikum " + S.name + ", I'd like to order: " + p.name)}" target="_blank" rel="noopener" tabindex="-1" aria-label="Order ${esc(p.name)} on WhatsApp">${svg('<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"/>', 20)}</a></div>
        </div></div>`;
    }).join("");
    dots.innerHTML = list.map((p, i) => `<button aria-label="Show ${esc(p.name)}"></button>`).join("");
    const cards = [...ring.children], dotEls = [...dots.children];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = 0, timer = null, paused = false;
    function layout() {
      const w = stage.clientWidth, cw = cards[0].offsetWidth;
      const gap = Math.min(cw * 0.98, Math.max(cw * 0.55, (w - cw) / 4.2));
      cards.forEach((c, i) => {
        let d = ((i - cur) % n + n) % n; if (d > n / 2) d -= n;
        const a = Math.abs(d), s = Math.sign(d);
        const x = s * (a ? gap * (0.9 + (a - 1) * 0.78) : 0);
        c.style.transform = `translateX(calc(-50% + ${x}px)) translateZ(${-a * 140}px) rotateY(${-s * Math.min(a, 1) * 28}deg)`;
        c.style.opacity = a > 2.5 ? 0 : 1;
        c.style.filter = a ? `brightness(${1 - a * 0.05}) saturate(${1 - a * 0.12})` : "none";
        c.style.zIndex = 20 - a;
        c.style.pointerEvents = a > 2.5 ? "none" : "";
        c.classList.toggle("on", a === 0);
        c.setAttribute("aria-hidden", a ? "true" : "false");
        c.querySelectorAll("a").forEach(el => el.tabIndex = a ? -1 : 0);
      });
      dotEls.forEach((d, i) => d.classList.toggle("on", i === cur));
    }
    const go = i => { cur = ((i % n) + n) % n; layout(); };
    const next = () => go(cur + 1), prev = () => go(cur - 1);
    const play = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => { if (!paused && !document.hidden) next(); }, 4000); };
    $("#featNext") && ($("#featNext").onclick = () => { next(); play(); });
    $("#featPrev") && ($("#featPrev").onclick = () => { prev(); play(); });
    dotEls.forEach((d, i) => d.onclick = () => { go(i); play(); });
    cards.forEach((c, i) => c.addEventListener("click", e => { if (i !== cur) { e.preventDefault(); go(i); play(); } }));
    stage.addEventListener("mouseenter", () => paused = true);
    stage.addEventListener("mouseleave", () => paused = false);
    stage.addEventListener("focusin", () => paused = true);
    stage.addEventListener("focusout", () => paused = false);
    stage.addEventListener("keydown", e => { if (e.key === "ArrowRight") { next(); play(); } if (e.key === "ArrowLeft") { prev(); play(); } });
    let x0 = null;
    stage.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; paused = true; }, { passive: true });
    stage.addEventListener("touchend", e => { if (x0 !== null) { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) (dx < 0 ? next : prev)(); } x0 = null; setTimeout(() => paused = false, 3000); play(); });
    addEventListener("resize", layout);
    layout(); play();
  }

  /* ---------- collections (slide with arrows) ---------- */
  function collections() {
    const box = $("#colBento"); if (!box) return;
    const cols = (window.HOME_SECTIONS || []).slice(0, 5);
    const used = [];
    box.innerHTML = cols.map((s, i) => {
      const items = PRODUCTS.filter(p => s.categories.includes(p.category));
      let pic = (window.COLLECTION_PHOTOS || {})[s.categories[0]] || "";
      s.categories.forEach(cid => { const im = catImg(catOf(cid)); if (!pic && im && !used.includes(im)) pic = im; });
      if (!pic) { const p = items.find(p => p.images && p.images[0] && !used.includes(p.images[0])); pic = p ? p.images[0] : ""; }
      if (pic) used.push(pic);
      const icon = ICON[(catOf(s.categories[0]) || {}).icon] || "";
      return `<a class="bt${i === 0 ? " big" : ""}" href="${esc(s.link)}">
        ${pic ? `<img src="${esc(pic)}" alt="" loading="lazy">` : `<span class="bt-ic" aria-hidden="true">${icon}</span>`}
        <span class="bt-in"><span class="bt-cnt">${items.length} products</span>
          <b>${esc(s.title)}</b><span class="bt-p">${esc(s.about || "")}</span>
          <span class="bt-go">Explore collection ${svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 16)}</span></span></a>`;
    }).join("");
  }


  /* ---------- customer reviews (two rows, opposite directions) ---------- */
  function reviews() {
    const box = $("#reviews"); if (!box) return;
    let R = (window.REVIEWS || []).filter(r => r && r.text && r.name);
    const demo = !R.length && (window.DEMO_REVIEWS || []).length > 0;
    if (demo) R = window.DEMO_REVIEWS.map(r => Object.assign({ demo: true }, r));
    const waAsk = waLink(`Assalam o Alaikum ${S.name}, I'd like to share a review:\n\nName:\nCity / hospital:\nRating (1-5):\nReview:`);
    if (!R.length) {
      box.innerHTML = `<div class="rv-empty">
        <span class="rv-stars" aria-hidden="true">${"★".repeat(5)}</span>
        <h3>Ordered from us?</h3><p>We'd love to hear how our products worked for you. Share your experience and it may be featured here.</p>
        <a class="btn" href="${waAsk}" target="_blank" rel="noopener">Share your review on WhatsApp</a></div>`;
      return;
    }
    const stars = n => `<span class="rv-stars" aria-label="${n} out of 5 stars">${"★".repeat(n)}<i>${"★".repeat(5 - n)}</i></span>`;
    const initials = n => n.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
    const QUOTE = '<svg class="rv-q" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 34c0-9 4-16 12-20l2 3c-4 3-6 6-6 10h6v11H8zm18 0c0-9 4-16 12-20l2 3c-4 3-6 6-6 10h6v11H26z"/></svg>';
    const rcard = (r, hide) => `<figure class="rv${r.demo ? " is-demo" : ""}"${hide ? ' aria-hidden="true"' : ""}>${r.demo ? '<span class="rv-demo">Demo review</span>' : QUOTE}
      ${stars(Math.max(1, Math.min(5, r.rating || 5)))}<blockquote>${esc(r.text)}</blockquote>
      <figcaption><span class="rv-av">${esc(initials(r.name))}</span><span><b>${esc(r.name)}</b>${r.role ? `<small>${esc(r.role)}</small>` : ""}</span></figcaption></figure>`;
    const mid = Math.ceil(R.length / 2);
    let rows = R.length > 3 ? [R.slice(0, mid), R.slice(mid)] : [R, R.slice().reverse()];
    rows = rows.map(r => { let x = r.slice(); while (x.length < 4) x = x.concat(r); return x; });
    const avg = R.reduce((s, r) => s + Math.max(1, Math.min(5, r.rating || 5)), 0) / R.length;
    const summary = `<div class="rv-sum"><span class="rv-sum-n">${avg.toFixed(1)}</span><span>${stars(Math.round(avg))}<small>Average from ${R.length} customer review${R.length > 1 ? "s" : ""}</small></span></div>`;
    box.innerHTML = (demo ? "" : summary) + rows.map((r, i) => `<div class="rv-row" id="rvRow${i}">${r.map(x => rcard(x, false)).join("")}${r.map(x => rcard(x, true)).join("")}</div>`).join("") +
      `<p class="rv-cta"><a href="${waAsk}" target="_blank" rel="noopener">Share your own review ${ARROW}</a></p>`;
    autoRail($("#rvRow0"), { dir: -1, speed: 0.35 });
    autoRail($("#rvRow1"), { dir: 1, speed: 0.35 });
    const sec = box.closest(".rv-sec");
    if (sec && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sec.classList.add("rv-anim");
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { sec.classList.add("rv-in"); io.disconnect(); } }), { threshold: 0.2 });
      io.observe(sec);
    }
  }



  /* ---------- SEO: official address, description and share tags for pages built from data ---------- */
  const SITE_URL = "https://www.advicmedicare.org/";
  function seo(o) {
    const head = document.head, set = (sel, make, attr, val) => { let el = head.querySelector(sel); if (!el) { el = make(); head.appendChild(el); } el.setAttribute(attr, val); };
    const meta = (k, v, prop) => set(`meta[${prop ? "property" : "name"}="${k}"]`, () => { const m = document.createElement("meta"); m.setAttribute(prop ? "property" : "name", k); return m; }, "content", v);
    if (o.title) { document.title = o.title; meta("og:title", o.title, true); }
    if (o.desc) { const d = String(o.desc).replace(/\s+/g, " ").trim().slice(0, 158); meta("description", d); meta("og:description", d, true); }
    if (o.path != null) { const url = SITE_URL + o.path; set('link[rel="canonical"]', () => { const l = document.createElement("link"); l.rel = "canonical"; return l; }, "href", url); meta("og:url", url, true); }
    if (o.noindex) meta("robots", "noindex, follow");
    if (o.image) meta("og:image", /^https?:/.test(o.image) ? o.image : SITE_URL + o.image.replace(/^\//, ""), true);
  }

  /* ---------- Shop by category: photo circles orbit a big centre circle ---------- */
  function catOrbit() {
    const stage = $("#obStage"), info = $("#obInfo"); if (!stage || !info) return;
    const cats = CATS.filter(c => PRODUCTS.some(p => p.category === c.id)); if (!cats.length) return;
    const N = cats.length, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, STEP = 5000;
    let sel = 0, angle = -90, paused = false, timer = null, last = performance.now();
    stage.insertAdjacentHTML("beforeend", `
      <a class="ob-center" id="obCenter" href="#"><span class="ob-cimg"><img id="obCImg" alt=""></span><span class="ob-cname" id="obCName"></span></a>
      ${cats.map((c, i) => { const im = catImg(c);
        return `<button class="ob-dot" data-i="${i}" aria-label="${esc(c.name)}">${im ? imgTag(im) : `<span class="ob-ic">${ICON[c.icon] || ""}</span>`}<b>${esc(cname(c))}</b></button>`; }).join("")}`);
    const dots = [...stage.querySelectorAll(".ob-dot")];
    const radius = () => stage.clientWidth / 2 - (dots[0] ? dots[0].offsetWidth / 2 : 40) - 6;
    const place = () => { const R = radius();
      dots.forEach((d, i) => { const a = (angle + i * 360 / N) * Math.PI / 180; d.style.transform = `translate(${(Math.cos(a) * R).toFixed(1)}px,${(Math.sin(a) * R).toFixed(1)}px)`; }); };

    function show(i) {
      sel = (i + N) % N; const c = cats[sel], url = `shop.html?category=${c.id}`;
      const items = PRODUCTS.filter(p => p.category === c.id);
      const pics = items.filter(p => p.images && p.images.length).slice(0, 4);
      const im = catImg(c);
      $("#obCImg").src = im || ""; $("#obCImg").style.visibility = im ? "visible" : "hidden";
      $("#obCName").textContent = cname(c); $("#obCenter").href = url;
      $("#obCenter").classList.remove("pop"); void $("#obCenter").offsetWidth; $("#obCenter").classList.add("pop");
      dots.forEach((d, k) => d.classList.toggle("on", k === sel));
      info.innerHTML = `
        <div class="ob-top"><span class="ob-num"><b>${String(sel + 1).padStart(2, "0")}</b> / ${String(N).padStart(2, "0")}</span>
          <span class="ob-arrows"><button class="rnd" id="obPrev" aria-label="Previous category">${svg('<path d="M15 6l-6 6 6 6"/>', 18)}</button><button class="rnd" id="obNext" aria-label="Next category">${svg('<path d="M9 6l6 6-6 6"/>', 18)}</button></span></div>
        <h3>${esc(c.name)}</h3>
        <p class="ob-count">${items.length} product${items.length === 1 ? "" : "s"} · customized sizes available</p>
        ${pics.length ? `<div class="ob-pics">${pics.map(p => `<a href="product.html?id=${encodeURIComponent(p.id)}" title="${esc(p.name)}">${imgTag(p.images[0])}<span>${esc(p.name.replace(/ – .*/, ""))}</span></a>`).join("")}</div>`
          : `<div class="ob-names">${items.slice(0, 4).map(p => `<a href="product.html?id=${encodeURIComponent(p.id)}">${esc(p.name)}</a>`).join("")}</div>`}
        <div class="ob-ctas"><a class="btn" href="${url}">Shop ${esc(cname(c))} ${svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 16)}</a><a class="btn ghost" href="bulk-orders.html">Bulk quote</a></div>
        <div class="ob-bar"><i id="obBar"></i></div>`;
      $("#obPrev").onclick = () => { show(sel - 1); restart(); };
      $("#obNext").onclick = () => { show(sel + 1); restart(); };
      bar();
    }
    function bar() { const b = $("#obBar"); if (!b) return; b.classList.remove("run"); void b.offsetWidth; if (!paused && !reduce) b.classList.add("run"); }
    function restart() { clearInterval(timer); if (!reduce && !paused) timer = setInterval(() => show(sel + 1), STEP); bar(); }
    const hold = v => { paused = v; if (v) { clearInterval(timer); const b = $("#obBar"); if (b) b.classList.remove("run"); } else restart(); };

    stage.addEventListener("click", e => { const d = e.target.closest(".ob-dot"); if (d) { show(+d.dataset.i); restart(); } });
    const sec = stage.closest("section") || stage;
    sec.addEventListener("mouseenter", () => hold(true)); sec.addEventListener("mouseleave", () => hold(false));
    sec.addEventListener("focusin", () => hold(true)); sec.addEventListener("focusout", () => hold(false));
    sec.addEventListener("touchstart", () => { hold(true); clearTimeout(sec._t); sec._t = setTimeout(() => hold(false), 6000); }, { passive: true });
    document.addEventListener("visibilitychange", () => hold(document.hidden));
    addEventListener("resize", place);
    const spin = now => { const dt = Math.min(64, now - last); last = now; if (!paused && !reduce) { angle = (angle + dt * 0.006) % 360; place(); } requestAnimationFrame(spin); };
    place(); show(0); restart(); requestAnimationFrame(spin);
  }

  /* ---------- home banner slider: the next slides wait as cards and grow into the banner ---------- */
  function slideshow() {
    const box = $("#heroSlider"); const SL = (window.SLIDES || []).filter(s => s && (s.image || s.title)); if (!box || !SL.length) return;
    const waQuote = waLink("Assalam o Alaikum " + S.name + ", I'd like a quote.");
    const btn = ([label, href], i) => { if (!label) return ""; const wa = href === "whatsapp";
      return `<a class="btn ${i ? "s2" : "s1"}" href="${wa ? waQuote : esc(href || "shop.html")}"${wa ? ' target="_blank" rel="noopener"' : ""}>${esc(label)}</a>`; };
    const N = SL.length, DELAY = 6500;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = 0, busy = false, timer = null, paused = false;
    box.setAttribute("aria-roledescription", "carousel");
    box.innerHTML = `
      <div class="as-bg"><img id="asImg" alt=""></div>
      <div class="as-copy" id="asCopy" aria-live="polite"></div>
      <div class="as-queue" id="asQueue"></div>
      ${N > 1 ? `<div class="as-nav">
        <button class="pv" id="asPrev" aria-label="Previous slide">${svg('<path d="M15 6l-6 6 6 6"/>', 20)}</button>
        <button class="nx" id="asNext" aria-label="Next slide">${svg('<path d="M9 6l6 6-6 6"/>', 20)}</button>
        <span class="num"><b id="asNum">01</b> / ${String(N).padStart(2, "0")}</span><span class="bar"><i id="asBar"></i></span></div>` : ""}`;
    const img = $("#asImg", box), copy = $("#asCopy", box), queue = $("#asQueue", box);
    const pad = n => String(n + 1).padStart(2, "0");
    const nextIdx = k => (cur + k) % N;

    function paint() {
      const s = SL[cur];
      img.src = s.image || ""; img.alt = s.title || ""; img.style.visibility = s.image ? "visible" : "hidden";
      copy.innerHTML = `${s.eyebrow ? `<span class="seye">${esc(s.eyebrow)}</span>` : ""}${s.title ? `<h2>${esc(s.title)}</h2>` : ""}${s.text ? `<p>${esc(s.text)}</p>` : ""}
        ${s.buttons && s.buttons.length ? `<div class="sbtns">${s.buttons.map(btn).join("")}</div>` : ""}`;
      copy.classList.remove("show"); void copy.offsetWidth; copy.classList.add("show");
      const ks = N > 1 ? [1, 2, 3].slice(0, Math.min(3, N - 1)) : [];
      queue.innerHTML = ks.map(k => { const t = SL[nextIdx(k)];
        return `<button class="as-card" data-k="${k}" aria-label="Show ${esc(t.label || t.title || "slide")}">${t.image ? `<img src="${esc(t.image)}" alt="" loading="lazy">` : ""}<span>${esc(t.label || t.title || "")}</span></button>`; }).join("");
      const num = $("#asNum", box); if (num) num.textContent = pad(cur);
      restartBar();
    }
    function restartBar() { const bar = $("#asBar", box); if (!bar) return; bar.classList.remove("run"); void bar.offsetWidth; if (!paused && !reduce) bar.classList.add("run"); }

    // grow a queued card into the banner, then switch slide
    function go(target, fromCard) {
      if (busy || N < 2) return; target = (target + N) % N; if (target === cur) return;
      const s = SL[target];
      if (reduce || !fromCard || !s.image) { cur = target; paint(); return; }
      busy = true;
      const B = box.getBoundingClientRect(), C = fromCard.getBoundingClientRect(), T = img.getBoundingClientRect();
      const g = document.createElement("div"); g.className = "as-grow";
      g.innerHTML = `<img src="${esc(s.image)}" alt="">`;
      Object.assign(g.style, { left: C.left - B.left + "px", top: C.top - B.top + "px", width: C.width + "px", height: C.height + "px" });
      box.appendChild(g); fromCard.style.visibility = "hidden";
      copy.classList.add("out");
      requestAnimationFrame(() => requestAnimationFrame(() => {
        g.classList.add("go");
        Object.assign(g.style, { left: T.left - B.left + "px", top: T.top - B.top + "px", width: T.width + "px", height: T.height + "px" });
      }));
      let done = false;
      const finish = () => { if (done) return; done = true; cur = target; copy.classList.remove("out"); paint(); setTimeout(() => g.remove(), 60); busy = false; };
      g.addEventListener("transitionend", e => { if (e.propertyName === "width") finish(); });
      setTimeout(finish, 1100);
    }
    const next = () => go(cur + 1, queue.querySelector(".as-card"));
    const prev = () => go(cur - 1, null);
    const play = () => { clearInterval(timer); if (!reduce && !paused && N > 1) timer = setInterval(next, DELAY); restartBar(); };
    const hold = v => { paused = v; if (v) { clearInterval(timer); const bar = $("#asBar", box); if (bar) bar.classList.remove("run"); } else play(); };

    queue.addEventListener("click", e => { const c = e.target.closest(".as-card"); if (c) { go(cur + (+c.dataset.k), c); play(); } });
    const pv = $("#asPrev", box), nx = $("#asNext", box);
    if (pv) pv.onclick = () => { prev(); play(); };
    if (nx) nx.onclick = () => { next(); play(); };
    box.addEventListener("mouseenter", () => hold(true)); box.addEventListener("mouseleave", () => hold(false));
    box.addEventListener("focusin", () => hold(true)); box.addEventListener("focusout", () => hold(false));
    let x0 = null;
    box.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; hold(true); }, { passive: true });
    box.addEventListener("touchend", e => { if (x0 != null) { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) (dx < 0 ? next : prev)(); } x0 = null; hold(false); });
    document.addEventListener("visibilitychange", () => hold(document.hidden));
    paint(); play();
  }

  const pages = {
    home() {
      slideshow();
      const bt = $("#brandTiles"); if (bt) bt.innerHTML = BRANDS.map(b => btile(b, false)).join("");
      catOrbit();
      featured();
      collections();
      reviews();
      const tb = $("#trustBox"); if (tb) tb.innerHTML = TRUST;
      const cb = $("#ctaBox"); if (cb) cb.innerHTML = BULK_CTA;
    },

    shop() {
      { const cc = catOf(params.get("category"));
        seo(cc ? { title: `${cname(cc)} | Shop | ${S.name}`, desc: `Buy ${cname(cc).toLowerCase()} from ${S.name}. Customized sizes, bulk hospital orders and delivery across Pakistan.`, path: `shop.html?category=${encodeURIComponent(cc.id)}` } : { path: "shop.html" }); }
      const state = { q: params.get("q") || "", brands: new Set(params.getAll("brand")), cat: params.get("category") || "", sort: params.get("sort") || "featured" };
      $("#filters").innerHTML = `<details id="fdet" open><summary>Filters</summary><div class="fin">
        ${BRANDS.length < 2 ? "" : `<div><h3>Brand</h3>`}${BRANDS.length < 2 ? "" : BRANDS.map(b => `<label><input type="checkbox" name="brand" value="${b.id}"${state.brands.has(b.id) ? " checked" : ""}>${esc(b.name)}</label>`).join("") + "</div>"}
        <div><h3>Category</h3><label><input type="radio" name="category" value=""${!state.cat ? " checked" : ""}>All categories</label>${CATS.map(c => `<label><input type="radio" name="category" value="${c.id}"${state.cat === c.id ? " checked" : ""}>${esc(cname(c))}</label>`).join("")}</div>
        <a class="btn ghost sm" href="shop.html">Clear filters</a></div></details>`;
      if (innerWidth < 760) $("#fdet").open = false;
      $("#sort").value = state.sort;
      const draw = () => {
        const q = state.q.trim().toLowerCase();
        let list = PRODUCTS.filter(p => (!state.brands.size || state.brands.has(p.brand)) && (!state.cat || p.category === state.cat) &&
          (!q || [p.name, p.description, brandOf(p.brand)?.name, catOf(p.category)?.name].join(" ").toLowerCase().includes(q)));
        const pr = p => p.price == null ? Infinity : p.price;
        if (state.sort === "price-asc") list.sort((a, b) => pr(a) - pr(b));
        if (state.sort === "price-desc") list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
        if (state.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
        const c = catOf(state.cat);
        $("#shopTitle").textContent = state.q ? `Results for “${state.q}”` : c ? c.name : "All products";
        $("#crumbCur").textContent = c ? c.name : "Shop";
        $("#count").textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
        $("#results").innerHTML = list.length ? grid(list) : `<p class="empty">No products match. Try another word, or <a href="contact.html">ask us on WhatsApp</a>.</p>`;
        const u = new URLSearchParams(); if (state.q) u.set("q", state.q); state.brands.forEach(b => u.append("brand", b)); if (state.cat) u.set("category", state.cat); if (state.sort !== "featured") u.set("sort", state.sort);
        history.replaceState(null, "", "shop.html" + (u.toString() ? "?" + u : ""));
      };
      $("#filters").addEventListener("change", e => {
        if (e.target.name === "brand") e.target.checked ? state.brands.add(e.target.value) : state.brands.delete(e.target.value);
        if (e.target.name === "category") state.cat = e.target.value;
        draw();
      });
      $("#sort").onchange = e => { state.sort = e.target.value; draw(); };
      const hq = $("#hq"); if (hq) hq.addEventListener("input", e => { state.q = e.target.value; draw(); });
      draw();
    },

    brands() {
      $("#brandList").innerHTML = BRANDS.map(b => btile(b, true)).join("");
    },

    brand() {
      const b = brandOf(params.get("id"));
      if (!b) { seo({ title: `Brand not found | ${S.name}`, noindex: true }); $("#brandPage").innerHTML = `<div class="pagehead"><h1>Brand not found</h1><p><a href="brands.html">See all brands</a></p></div>`; return; }
      const list = PRODUCTS.filter(p => p.brand === b.id);
      seo({ title: `${b.name} | ${S.name}`, desc: `${b.name}: ${b.about || ""} ${list.length} products, delivered all over Pakistan.`, path: `brand.html?id=${encodeURIComponent(b.id)}` });
      const cats = CATS.filter(c => list.some(p => p.category === c.id));
      $("#brandPage").innerHTML = `<div class="crumbs"><a href="index.html">Home</a> / <a href="brands.html">Brands</a> / ${esc(b.name)}</div>
        <div class="bbanner" style="background:${esc(b.color)}">${bmark(b)}<div><h1>${esc(b.name)}</h1><p>${esc(b.about)}</p></div></div>
        <div class="toolbar" style="margin-top:18px"><span>${list.length} products</span><span class="chips" id="bcats"><button class="opt on" data-c="">All</button>${cats.map(c => `<button class="opt" data-c="${c.id}">${esc(cname(c))}</button>`).join("")}</span></div>
        <div id="bgrid" style="padding-bottom:56px">${grid(list)}</div>`;
      $("#bcats").onclick = e => { const t = e.target.closest("[data-c]"); if (!t) return;
        document.querySelectorAll("#bcats .opt").forEach(o => o.classList.toggle("on", o === t));
        $("#bgrid").innerHTML = grid(list.filter(p => !t.dataset.c || p.category === t.dataset.c)); };
    },

    product() {
      const p = productOf(params.get("id")); const root = $("#productPage");
      if (!p) { seo({ title: `Product not found | ${S.name}`, noindex: true }); root.innerHTML = `<div class="pagehead"><h1>Product not found</h1><p><a href="shop.html">Back to the shop</a></p></div>`; return; }
      const b = brandOf(p.brand) || {}; const c = catOf(p.category) || {};
      seo({ title: `${p.name} – ${b.name} | ${S.name}`, desc: `${p.name}${c.name ? " (" + c.name + ")" : ""}. ${p.description || p.desc || ""} Customized sizes, bulk orders and delivery across Pakistan.`, path: `product.html?id=${encodeURIComponent(p.id)}`, image: (p.images || [])[0] });
      const opts = optsOf(p); const sel = opts.map(o => o.values[0] || ""); let img = 0;
      const choice = () => opts.map((o, i) => o.values.length ? sel[i] : "").filter(Boolean).join(", ");
      root.innerHTML = `<div class="crumbs"><a href="index.html">Home</a> / <a href="brand.html?id=${esc(p.brand)}">${esc(b.name)}</a> / <a href="shop.html?category=${esc(p.category)}">${esc(c.name)}</a> / ${esc(p.name)}</div>
      <div class="pd">
        <div class="gallery"><div id="mainImg">${pimg(p, 0)}</div>
          ${p.images && p.images.length > 1 ? `<div class="thumbs">${p.images.map((src, i) => `<button data-img="${i}" class="${i ? "" : "on"}" aria-label="Image ${i + 1}"><img src="${esc(src)}" alt=""></button>`).join("")}</div>` : ""}</div>
        <div class="info">
          <a class="bn" href="brand.html?id=${esc(p.brand)}">${esc(b.name)}</a>
          <h1>${esc(p.name)}</h1>
          ${priceHTML(p)}
          <p>${esc(p.description)}</p>
          ${opts.map((o, gi) => o.values.length ? `<div><b style="display:block;margin-bottom:8px;font-size:14px">${esc(o.name)}: <span data-lbl="${gi}">${esc(sel[gi])}</span></b><div class="opts" data-group="${gi}">${o.values.map((v, i) => `<button class="opt${i ? "" : " on"}" data-val="${esc(v)}">${esc(v)}</button>`).join("")}</div></div>` : "").join("")}
          ${S.customNote ? `<div class="note">${svg('<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/>', 20)}<span>${esc(S.customNote)}</span></div>` : ""}
          <div><b style="display:block;margin-bottom:8px;font-size:14px">Quantity</b><div class="qty"><button id="qm" aria-label="Less">−</button><input id="qv" type="number" min="1" value="1" aria-label="Quantity"><button id="qp" aria-label="More">+</button></div></div>
          <div class="buyrow"><button class="btn" id="addBtn">Add to cart</button><a class="btn wa" id="askBtn" target="_blank" rel="noopener">${p.price == null ? "Ask price on WhatsApp" : "Order on WhatsApp"}</a></div>
          ${p.features && p.features.length ? `<ul class="ticks">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
          <div class="perks"><div><b>Delivery</b>All over Pakistan</div><div><b>Bulk orders</b><a href="bulk-orders.html">Get a quote</a></div><div><b>Need help?</b><a href="contact.html">Contact us</a></div></div>
        </div>
      </div>`;
      const qty = () => Math.max(1, parseInt($("#qv").value, 10) || 1);
      const ask = () => $("#askBtn").href = waLink(`Assalam o Alaikum ${S.name}, I'm interested in:\n${qty()} x ${p.name} (${b.name})${choice() ? " – " + choice() : ""}\nLink: ${location.href}`);
      ask();
      $("#qm").onclick = () => { $("#qv").value = Math.max(1, qty() - 1); ask(); };
      $("#qp").onclick = () => { $("#qv").value = qty() + 1; ask(); };
      $("#qv").oninput = ask;
      const showImg = i => { if (i === img || !p.images || !p.images[i]) return; img = i; $("#mainImg").innerHTML = pimg(p, img); root.querySelectorAll("[data-img]").forEach(o => o.classList.toggle("on", +o.dataset.img === i)); };
      // Picking a colour shows that colour's photo (PHOTO_COLOURS, or a photo whose file name has the colour in it).
      const colourImg = val => {
        const v = String(val || "").toLowerCase().trim(), map = (window.PHOTO_COLOURS || {})[p.id] || {}, ims = p.images || [];
        const key = map[v] || Object.keys(map).filter(k => v.includes(k)).map(k => map[k])[0];
        let i = key ? ims.findIndex(u => u.includes(key)) : -1;
        if (i < 0 && v) i = ims.findIndex(u => decodeURIComponent(u.split("/").pop()).toLowerCase().replace(/[-_]/g, " ").includes(v));
        return i;
      };
      const isColour = gi => /colou?r/i.test(opts[gi].name);
      root.querySelectorAll("[data-group]").forEach(g => g.onclick = e => { const t = e.target.closest("[data-val]"); if (!t) return; const gi = +g.dataset.group; sel[gi] = t.dataset.val; root.querySelector(`[data-lbl="${gi}"]`).textContent = sel[gi]; g.querySelectorAll(".opt").forEach(o => o.classList.toggle("on", o === t)); if (isColour(gi)) { const i = colourImg(sel[gi]); if (i >= 0) showImg(i); } ask(); });
      root.querySelectorAll("[data-img]").forEach(t => t.onclick = () => showImg(+t.dataset.img));
      opts.forEach((o, gi) => { if (isColour(gi) && o.values.length) { const i = colourImg(sel[gi]); if (i > 0) { img = -1; showImg(i); } } });
      $("#addBtn").onclick = () => { Cart.add(p.id, choice(), qty()); toast(`Added: ${qty()} x ${esc(p.name)} <a href="cart.html">View cart</a>`); };
      const related = PRODUCTS.filter(x => x.id !== p.id && x.category === p.category).concat(PRODUCTS.filter(x => x.id !== p.id && x.category !== p.category)).slice(0, 4);
      $("#related").innerHTML = related.length ? `<section class="alt"><div class="wrap"><div class="shead"><h2>You may also like</h2></div>${grid(related)}</div></section>` : "";
    },

    cart() {
      const draw = () => {
        const items = Cart.get().filter(i => productOf(i.id));
        if (!items.length) { $("#cartPage").innerHTML = `<div class="panel" style="text-align:center;padding:48px;margin-bottom:64px"><h2>Your cart is empty</h2><p class="small" style="margin:10px 0 20px">Browse our brands and add products to your cart.</p><a class="btn" href="shop.html">Start shopping</a></div>`; return; }
        const allPriced = items.every(i => productOf(i.id).price != null);
        const sub = items.reduce((s, i) => s + (productOf(i.id).price || 0) * i.qty, 0);
        $("#cartPage").innerHTML = `<div class="cartpage">
          <div class="citems">${items.map((i, n) => { const p = productOf(i.id); const b = brandOf(p.brand) || {}; return `<div class="citem">
            <a class="th" href="product.html?id=${esc(p.id)}">${pimg(p)}</a>
            <div class="ci"><a href="product.html?id=${esc(p.id)}">${esc(p.name)}</a><small>${esc(b.name)}${i.size ? " · " + esc(i.size) : ""}</small>${priceHTML(p)}</div>
            <div class="qty"><button data-dec="${n}" aria-label="Less">−</button><input value="${i.qty}" readonly aria-label="Quantity"><button data-inc="${n}" aria-label="More">+</button></div>
            <button class="linkbtn" data-rm="${n}">Remove</button></div>`; }).join("")}
            <p style="margin-top:18px"><a href="shop.html">← Continue shopping</a></p></div>
          <form class="summary" id="orderForm">
            <h2 style="font-size:22px">Order summary</h2>
            <div class="row"><span>Items</span><span>${Cart.count()}</span></div>
            <div class="row total"><span>Subtotal</span><span>${allPriced ? money(sub) : "To be confirmed"}</span></div>
            <p class="small">Delivery charges and final total are confirmed with you on WhatsApp.</p>
            <label class="field">Full name<input name="name" required autocomplete="name"></label>
            <label class="field">Phone / WhatsApp<input name="phone" type="tel" required autocomplete="tel"></label>
            <label class="field">City<input name="city" required autocomplete="address-level2"></label>
            <label class="field">Delivery address<textarea name="address" rows="2" required autocomplete="street-address"></textarea></label>
            <label class="field">Payment<select name="pay"><option>Cash on delivery</option><option>Bank transfer</option><option>JazzCash / Easypaisa</option></select></label>
            <label class="field">Note (optional)<input name="note"></label>${HONEYPOT}
            <button class="btn wa block" type="submit">${WA_SVG.replace('width="28" height="28"', 'width="20" height="20"')} Place order on WhatsApp</button>
          </form></div>`;
        $("#orderForm").onsubmit = e => {
          e.preventDefault(); const f = new FormData(e.target);
          const lines = items.map(i => { const p = productOf(i.id); return `• ${i.qty} x ${p.name} (${brandOf(p.brand)?.name || ""})${i.size ? " – " + i.size : ""} – ${p.price == null ? "price to confirm" : money(p.price * i.qty)}`; });
          const msg = `Assalam o Alaikum ${S.name}, I want to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${allPriced ? money(sub) : "to confirm"}\n\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nCity: ${f.get("city")}\nAddress: ${f.get("address")}\nPayment: ${f.get("pay")}${f.get("note") ? "\nNote: " + f.get("note") : ""}`;
          toSheet("order", { name: f.get("name"), phone: f.get("phone"), city: f.get("city"), address: f.get("address"), items: lines.join("\n"),
            subtotal: allPriced ? money(sub) : "To be confirmed", payment: f.get("pay"), note: f.get("note"), website: f.get("website") });
          window.open(waLink(msg), "_blank");
        };
      };
      $("#cartPage").addEventListener("click", e => {
        const t = e.target.closest("[data-inc],[data-dec],[data-rm]"); if (!t) return;
        const items = Cart.get().filter(i => productOf(i.id)); const n = +(t.dataset.inc ?? t.dataset.dec ?? t.dataset.rm);
        if (t.dataset.inc != null) items[n].qty++;
        if (t.dataset.dec != null) items[n].qty--;
        if (t.dataset.rm != null || items[n].qty < 1) items.splice(n, 1);
        Cart.set(items); draw();
      });
      draw();
    },

    bulk() {
      $("#bulkForm").onsubmit = e => {
        e.preventDefault(); const f = new FormData(e.target);
        toSheet("quote", { name: f.get("name"), phone: f.get("phone"), city: f.get("city"), address: f.get("org") + (f.get("email") ? " · " + f.get("email") : ""),
          items: f.get("items"), note: f.get("date") ? "Needed by " + f.get("date") : "", website: f.get("website") });
        window.open(waLink(`Bulk quote request – ${S.name}\n\nName: ${f.get("name")}\nHospital / organisation: ${f.get("org")}\nCity: ${f.get("city")}\nPhone: ${f.get("phone")}\nEmail: ${f.get("email") || "-"}\nNeeded by: ${f.get("date") || "-"}\n\nProducts & quantities:\n${f.get("items")}`), "_blank");
      };
    },

    contact() {
      const tel = S.phone.replace(/[^0-9+]/g, "");
      $("#contactCards").innerHTML = `
        <a class="panel ccard" href="${waLink("Assalam o Alaikum " + S.name + ", I have a question.")}" target="_blank" rel="noopener"><span class="cic wa">${svg('<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z"/>', 22)}</span><span><b>WhatsApp</b><span>${esc(S.phone)}</span></span></a>
        <a class="panel ccard" href="tel:${esc(tel)}"><span class="cic">${svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>', 22)}</span><span><b>Call us</b><span>${esc(S.phone)}</span></span></a>
        ${S.email ? `<a class="panel ccard" href="mailto:${esc(S.email)}"><span class="cic">${svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', 22)}</span><span><b>Email</b><span>${esc(S.email)}</span></span></a>` : ""}
        <a class="panel ccard" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(S.address)}" target="_blank" rel="noopener"><span class="cic">${svg('<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>', 22)}</span><span><b>Visit us</b><span>${esc(S.address)}</span></span></a>`;
      const map = $("#mapBox"); if (map) map.innerHTML = `<iframe title="Map to ${esc(S.name)}" src="https://www.google.com/maps?q=${encodeURIComponent(S.address)}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
      $("#contactForm").onsubmit = e => {
        e.preventDefault(); const f = new FormData(e.target);
        toSheet("contact", { name: f.get("name"), phone: f.get("phone"), note: f.get("msg"), website: f.get("website") });
        window.open(waLink(`Message from website\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\n\n${f.get("msg")}`), "_blank");
      };
    }
  };

  /* fill any element marked data-store="phone|email|address|hours|name" */
  function fillStore() { document.querySelectorAll("[data-store]").forEach(el => el.textContent = S[el.dataset.store] || ""); }

  document.querySelectorAll("#bulkForm, #contactForm").forEach(f => f.insertAdjacentHTML("beforeend", HONEYPOT));
  header(); footer(); fillStore(); updateCount();
  const run = pages[document.body.dataset.page]; if (run) run();
}

/* ---------- load products from the Google Sheet (if SHEET_URL is set in config.js) ----------
   Uses a saved copy for instant pages, refreshes it in the background,
   and falls back to the list in config.js if the sheet can't be reached. */
(function loadStoreData() {
  const URL_ = (window.SHEET_URL || "").trim();
  const KEY = "advic-sheet-v1";
  const apply = d => {
    if (!d || !Array.isArray(d.products) || !d.products.length) return false;
    if (d.store) window.STORE = Object.assign({}, window.STORE, Object.fromEntries(Object.entries(d.store).filter(([, v]) => v !== "")));
    if (d.store && "email" in d.store) window.STORE.email = d.store.email;
    if (d.store && "hours" in d.store) window.STORE.hours = d.store.hours;
    if (d.categories && d.categories.length) window.CATEGORIES = d.categories;
    if (d.collections && d.collections.length) window.HOME_SECTIONS = d.collections;
    if (d.slides && d.slides.length) window.SLIDES = d.slides;
    if (d.brands && d.brands.length) window.BRANDS = d.brands;
    window.FEATURED = d.featured || [];
    window.REVIEWS = d.reviews || [];
    const PH = window.PRODUCT_PHOTOS || {};
    window.PRODUCTS = d.products.map(p => {
      const mine = PH[p.id], imgs = p.images || [];
      // Photos stored on the website replace the sheet's copies of them; links you add in the sheet (Drive etc.) still win.
      if (mine && mine.length && imgs.every(u => /^\/?assets\/img\/products\//.test(u))) return Object.assign({}, p, { images: mine });
      return p;
    });
    return true;
  };
  let started = false;
  const start = () => { if (started) return; started = true; startStore(); };
  if (!URL_) { start(); return; }
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
  const fresh = saved && Date.now() - saved.t < 10 * 60 * 1000;
  if (saved && apply(saved.d)) {
    start();                                   // show the saved copy straight away
    if (fresh) return;
  }
  // Wait up to 4 s for the sheet; after that show the built-in list, but let the request finish and save it for the next page.
  const timer = setTimeout(start, 4000);
  fetch(URL_, { cache: "no-store" })
    .then(r => r.json())
    .then(d => {
      clearTimeout(timer);
      if (!d || !Array.isArray(d.products) || !d.products.length) { start(); return; }
      const changed = !saved || JSON.stringify(saved.d.products) !== JSON.stringify(d.products) || JSON.stringify(saved.d.store) !== JSON.stringify(d.store) || JSON.stringify(saved.d.slides) !== JSON.stringify(d.slides);
      try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d })); } catch (e) {}
      if (!started) { apply(d); start(); }
      else if (changed && performance.now() < 2500 && !sessionStorage.getItem("advic-reloaded")) { try { sessionStorage.setItem("advic-reloaded", "1"); } catch (e) {} location.reload(); }
    })
    .catch(() => { clearTimeout(timer); start(); });
})();
