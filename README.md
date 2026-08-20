# RPNSPL — Rajesh Patel Net Services Pvt. Ltd.

Enterprise fiber ISP marketing site + full admin panel.

- **Frontend:** React 18 + Vite + Tailwind CSS + Framer Motion (`/client`)
- **Backend:** Node.js + Express + Mongoose (`/server`)
- **Database:** MongoDB Atlas
- **Admin panel:** Full CRUD over every dynamic section of the site, at `/admin`

---

## 1. Project structure

```
rpnspl/
├── client/          # React/Vite frontend (public site + admin panel UI)
│   └── src/
│       ├── components/     # Homepage sections (Navbar, Hero, Plans, ...)
│       ├── pages/
│       │   ├── Home.jsx
│       │   └── admin/      # Admin login, layout, dashboard, CRUD pages
│       └── lib/            # api client, fallback demo data, hooks
├── server/          # Express API
│   ├── models/         # Mongoose schemas
│   ├── routes/         # REST routes (public + admin-protected)
│   ├── middleware/      # JWT auth guard
│   ├── server.js        # Entry point
│   └── seed.js          # Demo content + first admin account
└── README.md
```

The **entire site renders even with no backend connected** — every section falls back
to local demo data (`client/src/lib/fallbackData.js`) if the API is unreachable. Once
the backend + Atlas are live, real content takes over automatically.

---

## 2. Set up MongoDB Atlas

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Under **Database Access**, create a user with a strong password.
3. Under **Network Access**, allow the IP of your server (or `0.0.0.0/0` for
   quick testing — restrict this before going live).
4. Under **Database → Connect → Drivers**, copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@<cluster>.mongodb.net/rpnspl?retryWrites=true&w=majority
   ```

---

## 3. Backend setup

```bash
cd server
cp .env.example .env
```

Edit `.env`:

```
MONGODB_URI=<your Atlas connection string>
JWT_SECRET=<generate a long random string>
ADMIN_SEED_EMAIL=admin@rpnspl.com
ADMIN_SEED_PASSWORD=<a strong password — change after first login>
CLIENT_ORIGIN=http://localhost:5173,https://rpnspl.com
```

Install and run:

```bash
npm install
npm run dev          # http://localhost:5000
```

On first boot, if no admin account exists, one is created automatically from
`ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD`. **Log in and change the password immediately.**

Optional — seed realistic demo content (plans, testimonials, stats, industries, coverage areas):

```bash
npm run seed
```

---

## 4. Frontend setup

```bash
cd client
npm install
npm run dev           # http://localhost:5173, proxies /api to :5000
```

Visit:
- `http://localhost:5173` — public site
- `http://localhost:5173/admin/login` — admin panel

---

## 5. Admin panel — what's manageable

Everything content-driven on the homepage has a matching admin screen:

| Section on site               | Admin page              |
|--------------------------------|--------------------------|
| Hero headline, subheading, CTAs | Site Settings           |
| Hero stat cards, enterprise stats | Statistics             |
| Trusted company logos          | Site Settings            |
| Interactive coverage map       | Coverage Areas           |
| Solutions bento grid           | *(static — edit `Solutions.jsx` directly, see note below)* |
| Pricing plans                  | Plans                    |
| Industries served              | Industries                |
| Testimonials carousel          | Testimonials              |
| Technology gallery              | Site Settings            |
| Contact info                   | Site Settings             |
| Contact form submissions       | Messages                  |
| Footer links & newsletter text | Site Settings             |
| Admin password                 | Site Settings             |

> The **Solutions** bento grid (Internet Leased Line, Broadband, etc.) ships as
> fixed content because it rarely changes and its layout (card sizes) is
> hand-tuned per item. If you want it admin-editable too, it can be wired to
> a `Solution` model the same way Plans/Industries are — say the word and I'll add it.

Image uploads: `POST /api/upload` (admin-only, multipart `file` field) saves to
`server/uploads/` and returns a public `/uploads/<filename>` URL — paste that URL
into any "Image URL" field in the admin panel (logos, gallery tiles, avatars).

---

## 6. Deploying as a single app (e.g. Hostinger)

This mirrors the same unified-app pattern used for SarmanLuxury: one Node
process serves both the built React app and the API, so you only need one
Node.js app slot and one port.

```bash
# 1. Build the frontend
cd client
npm install
npm run build          # outputs client/dist

# 2. Install backend deps
cd ../server
npm install --omit=dev

# 3. Set environment variables on the host
#    (MONGODB_URI, JWT_SECRET, ADMIN_SEED_EMAIL, ADMIN_SEED_PASSWORD, CLIENT_ORIGIN, PORT)

# 4. Start
npm start
```

`server/server.js` already serves `client/dist` as static files and falls
back to `index.html` for any non-`/api`, non-`/uploads` route, so React Router
and the `/admin` path work correctly on refresh/direct link.

On Hostinger specifically:
- Point the Node.js app's entry file to `server/server.js`.
- Make sure DNS points at the actual hosting IP, not the Website Builder CDN
  (the same misconfiguration flagged on the SarmanLuxury deployment).
- Set `CLIENT_ORIGIN` to your real domain(s) so CORS doesn't block the admin panel.

---

## 7. Security checklist before going live

- [ ] Change `ADMIN_SEED_PASSWORD` immediately after first login.
- [ ] Generate a fresh, long `JWT_SECRET` — don't reuse one from another project.
- [ ] Restrict MongoDB Atlas Network Access to your server's IP, not `0.0.0.0/0`.
- [ ] Never commit `.env` — it's already git-ignored.
- [ ] Rotate any credentials that were ever shared in a zip/email before this deployment.
- [ ] Set `NODE_ENV=production` on the live server.
