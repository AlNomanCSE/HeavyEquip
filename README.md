# HeavyEquip — Heavy Machinery Order & Milestone Payment Platform (Mockup)

A clickable, fully static **HTML / CSS / JS** mockup built from the SRS v1.0
(*Heavy Machinery Order & Milestone Payment Platform*). No build step, no
dependencies — open it or drop it on any web server.

Prepared for client review · Innovative Skills LTD.

---

## What's inside (16 screens)

### Public / Buyer
| File | Screen |
|------|--------|
| `index.html` | Home / Landing — hero, how staged payment works, categories, featured machines |
| `catalog.html` | Catalog — filters (category, brand, price, lead time), search, machine cards |
| `product.html` | Product detail — gallery, specs, staged-payment example, Place Order CTA |
| `login.html` | Login |
| `register.html` | Register (buyer + company) |
| `order.html` | Place order — quantity, delivery address, order summary |
| `confirmation.html` | Order confirmation — order ID, "Pending Review", next steps |
| `dashboard.html` | Buyer dashboard — order list, paid vs. due, payment-due banner |
| `order-detail.html` | Order tracking — progress timeline, payment schedule, due stage |
| `payment.html` | Payment step — bKash / Nagad / Bank selection, submit TrxID / receipt |
| `payment-status.html` | Payment status — "Pending verification" |

### Admin (`/admin`)
| File | Screen |
|------|--------|
| `admin/index.html` | Admin dashboard — orders by status, collected vs. outstanding, activity |
| `admin/products.html` | Product management — list + create/edit, default payment split |
| `admin/order-review.html` | Order review — set price & lead time, configure payment schedule |
| `admin/payment-verification.html` | Payment verification — verify / reject with note |
| `admin/order-status.html` | Order status update — move through lifecycle, notify buyer |
| `admin/reports.html` | Reports — order value, collected vs. outstanding |

### Assets
- `assets/css/styles.css` — full design system (one file)
- `assets/js/main.js` — light interactivity (mobile nav, method selector, gallery, demo forms)

All machine images are inline SVG illustrations, so there are **no external image
files to host** and nothing breaks if assets move. Fonts load from Google Fonts.

---

## Clickable flow

`index → catalog → product → order → confirmation → dashboard → order-detail →
payment → payment-status`, and the admin panel is reachable from the navbar
("Admin") or footer. Demo forms (login, register, place order, pay) navigate to
the next logical screen.

---

## Run locally

Just open `index.html` in a browser. Or serve it (recommended, so paths behave
exactly like production):

```bash
cd heavy-machinery-platform
python3 -m http.server 8080
# visit http://localhost:8080
```

---

## Deploy

It's a static site — host it anywhere:

- **Netlify / Vercel / Cloudflare Pages** — drag-and-drop the
  `heavy-machinery-platform` folder, or connect the repo. No build command;
  publish directory = project root.
- **GitHub Pages** — push the folder, enable Pages on the branch.
- **Apache / Nginx / cPanel** — upload the folder to your web root
  (e.g. `public_html/`). `index.html` is the entry point.

No server-side code, database, or environment variables are required for the mockup.

---

## Notes for the next phase
- This is a **front-end mockup only** — payments, auth, and data are not real.
- Currency is BDT; the example split is 20% / 50% / 30% (configurable per order
  in the Order Review screen).
- Colors, type, spacing, and components are tokenized at the top of
  `styles.css` (`:root`) for easy white-labeling to the client's brand.
