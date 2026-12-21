# Advic Medicare – Online Store

Website for **Advic Medicare** (AM Surgical): hospital linen and medical wear, delivered all over Pakistan.

It is a fast static website (HTML, CSS and JavaScript). There is nothing to install or build, and it runs free on Vercel.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Shop all (search, brand and category filters, sorting) | `shop.html` |
| All brands | `brands.html` |
| One brand's products | `brand.html?id=am-surgical` |
| Product details (sizes, quantity, add to cart) | `product.html?id=am-hospital-bedsheet` |
| Cart and checkout (order sent to WhatsApp) | `cart.html` |
| Bulk and hospital orders | `bulk-orders.html` |
| About us | `about.html` |
| Contact | `contact.html` |
| FAQs | `faq.html` |
| Shipping and returns | `shipping-returns.html` |
| Privacy policy | `privacy-policy.html` |
| Terms and conditions | `terms.html` |
| Page not found | `404.html` |

Every brand and product gets its own page automatically from the list in `assets/js/config.js`.

## How ordering works

1. The customer adds products to the cart. The cart is saved in their browser.
2. In the cart they enter their name, phone, city, address and payment method.
3. They tap **Place order on WhatsApp**. WhatsApp opens with the full order already typed, sent to your number.
4. You confirm the price, delivery charges and payment with them on WhatsApp.

The bulk quote form, the contact form and the green WhatsApp button also send to your WhatsApp.

## Manage products from Google Sheets (recommended)

The script in `google-sheet/Code.gs` turns a Google Sheet into the product list for this website.

1. Open your Google Sheet → **Extensions → Apps Script**. Delete what's there, paste all of `google-sheet/Code.gs`, click **Save**.
2. Reload the sheet. Click the new menu **Advic Store → 1. Set up sheet (first time)** and allow access. The tabs Products, Categories, Collections, Brands, Reviews and Settings are created with all current products.
3. In Apps Script: **Deploy → New deployment → Web app**. Execute as **Me**, Who has access **Anyone**. Click Deploy and copy the **Web app URL**.
4. Paste that URL into `window.SHEET_URL` in `assets/js/config.js`, then push to GitHub.

Now edit the sheet: tick or untick **Show on site**, change prices, add products or reviews. The website updates within about 5 minutes (or straight away with **Advic Store → Publish changes now**). If the sheet can't be reached, the site uses the list in `config.js`.

**Photos from Google Drive:** name each photo after the product ID (`disposable-gown-1.jpg`, `disposable-gown-2.jpg`…), put them in one Drive folder, paste the folder ID on the Settings tab next to `photosFolderId`, then run **Advic Store → Link photos from Drive folder**.

If you change `Code.gs` later, use **Deploy → Manage deployments → Edit → Version: New version** so the same link keeps working.

## Change store details, brands and products (without the sheet)

Everything is in **`assets/js/config.js`**:

- **STORE:** WhatsApp number (`923001234567` format), phone, email, address, opening hours and social links.
- **BRANDS:** name, logo, colour and a short description for each brand.
- **SLIDES:** the home page banner slider (or the **Slides** tab in the Google Sheet). The current slide fills the banner and the next slides wait as small cards that grow into the banner.
- (old note) the banners in the home page slideshow. They change every 5.5 seconds, and customers can also use the arrows, the dots or a swipe.
  - A designed slide has a `title`, `text` and `buttons`. Use `"whatsapp"` as a button link to open WhatsApp.
  - For your own photo banner, put the image in `assets/img/slides/` (about 1600×560 px) and add a slide with `image: "assets/img/slides/your-banner.jpg"`. Leave `title` empty to show the photo alone.
- **FEATURED:** the 8 products in the "Featured products" slider (use the product ids).
- **REVIEWS:** real customer reviews for the "What our customers say" slider. While it is empty, a "Share your review on WhatsApp" box shows instead.
- **CATEGORIES** and **HOME_SECTIONS** (the "Our collections" cards): the product groups, and which of them show on the home page.
- **PRODUCTS:** name, brand, category, price, options (GSM, fabric, colour, size…), description, features and photos.
  - `options: [{ name: "Colour", values: ["Blue", "White"] }]` gives the customer buttons to choose from.
  - `price: null` shows **"Ask for price"**. Put a number, e.g. `price: 1450`, to show the price and cart totals.
  - `oldPrice: 1800` shows a crossed-out sale price.

**Adding product photos:** put the images in `assets/img/products/`, then list them in the product's `images`. For example: `images: ["assets/img/products/bedsheet-1.jpg", "assets/img/products/bedsheet-2.jpg"]`. Square photos, around 1000×1000 px, look best.

**Adding a brand logo:** put it in `assets/img/brands/`, then set `logo: "assets/img/brands/brand-name.png"`.

**Brand colours** for the whole site are at the top of `assets/css/style.css`.

### Before going live, replace these placeholders
- [ ] Email and opening hours in `config.js` (optional, hidden while empty)
- [ ] Prices (products show "Ask for price" until you add one)
- [ ] Product photos
- [ ] Text in [brackets] on `shipping-returns.html` and `contact.html`
- [ ] Your domain in `sitemap.xml` and `robots.txt`

## Put it on GitHub

1. Create a new **empty** repository on GitHub, for example `advic-medicare`. Don't add a README.
2. In this folder, run:

```bash
git init
git add .
git commit -m "Advic Medicare store"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/advic-medicare.git
git push -u origin main
```

(Or use **GitHub Desktop**: *File → Add local repository*, then *Publish repository*.)

## Go live on Vercel

1. Go to vercel.com and sign in with GitHub.
2. Click **Add New → Project** and **Import** the `advic-medicare` repository.
3. Framework preset: **Other**. Leave Build Command and Output Directory empty.
4. Click **Deploy**. Your site is live at `advic-medicare.vercel.app` in about a minute.

After that, every `git push` to `main` updates the live site automatically.

### Use your own domain (e.g. advicmedicare.com or .pk)
In Vercel, open **Project → Settings → Domains**, add your domain, and copy the DNS records it shows into your domain provider's settings.

## Preview on your computer

Double-clicking `index.html` works for a quick look. For the full experience, run:

```bash
npx serve .
```

Then open the address it prints, e.g. http://localhost:3000.
