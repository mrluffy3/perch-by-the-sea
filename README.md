# Perch by the Sea — Official Website & Source Files

Welcome to the official digital hub for **Perch by the Sea**, an intimate beachfront homestay & authentic Malabar bed-and-breakfast in Adikadalayi, Kannur, Kerala (Rated 9.6/10 Exceptional on Agoda & Booking.com).

---

## 📁 Directory Overview

```text
website homestay/
│
├── index.html                   <-- Ready-to-run standalone single-file website (Double-click to open in any browser!)
│
├── perch-by-the-sea-react/      <-- Full modern React + Vite + Tailwind project
│   ├── src/
│   │   ├── components/          <-- Responsive UI components (Mobile, Tablet, Desktop)
│   │   ├── data/                <-- Real photos (59 Agoda/Booking.com photos), rooms, reviews
│   │   ├── App.jsx              <-- Central application logic, state, and localStorage sync
│   │   └── index.css            <-- Tailwind CSS & custom styles
│   ├── dist/                    <-- Production build (ready for Vercel, Netlify, or static hosting)
│   ├── package.json             <-- Project dependencies & scripts
│   └── vite.config.js           <-- Vite configuration
│
└── data/                        <-- Raw property data, reviews, catalog.csv, and photo URLs
```

---

## 🚀 How to Run the Website

### Option 1: Instant Standalone (No Node.js or Server Required)
Simply double-click:
`index.html`
It runs directly as a local `file:///` in Google Chrome, Microsoft Edge, Safari, or Firefox with all interactive features enabled (Availability search, Room calculations, WhatsApp checkout, Photo gallery lightbox, Host Admin Portal).

### Option 2: Run the Modern React + Vite Web App
Open terminal in `perch-by-the-sea-react` and run:

```bash
# Start local development server with hot reload
npm run dev

# Or build for production
npm run build

# Or preview the production build locally
npm run preview
```

The React app will launch at `http://localhost:3000`.

---

## 📱 Mobile & Tablet Responsive Optimizations
* **Mobile (< 640px)**:
  * Touch-friendly sticky navigation with slide-in hamburger drawer
  * Touch targets with minimum 44px hit areas
  * Horizontal swipe/scroll for gallery category filter pills (`no-scrollbar`)
  * Full-width "Book on WhatsApp" CTA on room cards
  * Clean mobile date picker & touchable 7-day monthly availability calendar
  * Floating WhatsApp concierge button positioned to never obstruct primary actions
* **Tablet (640px - 1024px)**:
  * Balanced 2-column layout for room cards and photo gallery
  * Smooth fluid typography with Playfair Display and Plus Jakarta Sans
* **Desktop (> 1024px)**:
  * Full desktop navigation with smooth anchor scrolling
  * 3-column room grid with dynamic live pricing
  * 4-column photo gallery with hover zoom overlays and fullscreen lightbox

---

## 👑 Host Admin Portal
* **Access**: Click the **Admin Login** link with the key icon in the footer at the bottom of the page.
* **Default Username**: `admin`
* **Default Password**: `perch2026` *(editable in Host Settings tab)*
* **Features**:
  * Real Photo & Gallery Manager: Upload new device photos (Base64) or paste URLs, set category tags, preview live, and delete photos.
  * Room Rates Editor: Edit nightly rates in ₹, capacities, and descriptions with instant recalculation.
  * Date Blocker: Block/unblock dates with removable chips.
  * WhatsApp Inquiries Log: Track all booking requests submitted through the website.
  * Host Settings: Update WhatsApp phone number, contact info, and admin password.
