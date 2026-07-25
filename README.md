# Jam With Vibe — Website

A full animated website for **Jam With Vibe**, built as a real frontend + backend
project you can open straight in VS Code.

```
jam-with-vibe/
├── frontend/            ← everything the visitor sees
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── assets/          ← logo + placeholder gallery images
├── backend/              ← small Express server
│   ├── server.js         ← serves the site + the API
│   ├── config.js         ← ⭐ EDIT YOUR LINKS HERE
│   ├── routes/contact.js ← handles the contact form
│   ├── data/messages.json← contact form submissions land here
│   └── package.json
└── README.md (you are here)
```

## 1. Run it locally

You need [Node.js](https://nodejs.org) installed (v18+ recommended).

```bash
cd jam-with-vibe/backend
npm install
npm start
```

Then open **http://localhost:3000** — the backend serves the whole frontend,
so you only ever need this one server running (one port, no CORS headaches).

While building, `npm run dev` restarts the server automatically on save.

## 2. Edit your real links — one file, `backend/config.js`

This is the only place you should need to touch to make the site "yours":

```js
module.exports = {
  performerFormUrl: "...",     // your performer Google Form
  volunteerFormUrl: "...",     // your volunteer Google Form
  bookMyShowUrl: "...",        // your BookMyShow event page
  districtUrl: "...",          // your District event page
  contactEmail: "...",
  instagramUrl: "...",
  whatsappCommunityUrl: "...", // your WhatsApp community invite link
};
```

The homepage fetches `GET /api/config` on load and fills every button/link
automatically. If the backend isn't running, the page still works — it just
falls back to the placeholder links written into `index.html`.

## 3. Swap in real photos & videos

Gallery items live in `frontend/js/script.js` inside the `galleryItems` array
near the top of the file. Right now it points at branded placeholder images in
`frontend/assets/gallery/`. To use your real media:

1. Drop your photos/video files into `frontend/assets/gallery/`.
2. For a photo item: `{ type: 'photo', src: 'assets/gallery/your-photo.jpg', caption: '...' }`
3. For a video item: `{ type: 'video', src: 'assets/gallery/your-clip.mp4', poster: 'assets/gallery/your-poster.jpg', caption: '...' }`

The gallery grid, filters (All / Photos / Videos) and lightbox all work off
this one array — no HTML editing needed.

## 4. Contact form

Submissions POST to `/api/contact` and are appended to
`backend/data/messages.json` (created automatically). To get emailed
instead of/as well as logging to a file, wire up a provider such as
[Nodemailer](https://nodemailer.com/) inside `backend/routes/contact.js` —
there's a comment marking exactly where to add it.

## 5. Deploying

This is a standard Node/Express app — it deploys as-is to Render, Railway,
Fly.io, a VPS, etc. Just set the `PORT` environment variable if your host
requires it (the app already reads `process.env.PORT`).

## Design notes

- Palette pulled straight from the logo: crimson (`#D6295C`), deep maroon
  (`#5C1233`), near-black void (`#180510`), warm stage-light gold (`#F2A93B`)
  as the accent, and off-white paper (`#FFF8F3`) for text.
- Type: **Anton** for the poster-style display headlines, **Permanent
  Marker** to echo the handwritten "withvibe" in the logo, **Work Sans** for
  body copy.
- Motion: ambient equalizer bars in the hero, scroll-triggered reveals on
  every section, a rotated marquee ticker, ticket-stub styled event cards
  with a perforated edge, and hover-tilt on cards — all respects
  `prefers-reduced-motion`.
