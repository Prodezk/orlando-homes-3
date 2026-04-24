# Kissimmee New Construction Report

Mobile-friendly interactive dashboard of six verified new-construction communities in Kissimmee, FL. Single-family homes, 3+ bedrooms, $350K–$400K, near Walt Disney World and Universal Orlando.

## What's Included

- **Six communities verified as under construction** (April 2026): Kindred, Aden South at Westview, Evergreen Park, Knightsbridge, Tohoqua, Storey Creek
- **Realtor-specific data**: commission rates, builder co-broker rules, registration requirements
- **Client-relevant data**: in-budget inventory, pricing, payment structure, deposits, incentives
- **Mobile-first**: works cleanly on phones, tablets, and desktop
- **Filter by**: in-budget availability, commission-paying, proximity to Disney or Universal

## Quick Start (Local Preview)

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Editing the Data

All project data lives in one file: [`src/data.js`](./src/data.js).

You can edit inventory, prices, phase status, etc., directly in that file. Commit and push — the site redeploys automatically via GitHub Actions.

---

## Deploy to the Web — 3 Options

### Option 1: Vercel (Easiest — Recommended)

1. Push this project to a new GitHub repository (see "Push to GitHub" below)
2. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub
3. Click **Import** next to your `kissimmee-report` repo
4. Leave all defaults (Vercel auto-detects Vite)
5. Click **Deploy**

Your site will be live at `https://kissimmee-report-<random>.vercel.app` in ~60 seconds. Vercel will also auto-redeploy every time you push a change to GitHub.

**Custom domain:** In Vercel → Project → Settings → Domains → add your own domain (e.g., `listings.yoursite.com`).

### Option 2: Netlify

1. Push to GitHub (see below)
2. Go to [app.netlify.com/start](https://app.netlify.com/start)
3. Connect to your GitHub repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click **Deploy**

### Option 3: GitHub Pages (included workflow)

This repo includes a GitHub Actions workflow at `.github/workflows/deploy.yml` that deploys automatically.

1. Push to GitHub
2. Go to your repo → **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. Push any commit — the workflow runs automatically
5. Your site will be at `https://<your-username>.github.io/kissimmee-report/`

> **Note for GitHub Pages:** If you deploy to a subpath (e.g., `/kissimmee-report/`), edit `vite.config.js` and change `base: './'` to `base: '/kissimmee-report/'`.

---

## Push to GitHub (First-Time Setup)

If you've never pushed a project to GitHub before, here's the full walk-through:

### 1. Create an empty GitHub repo

- Go to [github.com/new](https://github.com/new)
- Repository name: `kissimmee-report` (or any name you want)
- Leave it **Public** (required for free GitHub Pages) or **Private** (still works with Vercel/Netlify)
- **Do NOT** check "Initialize with README"
- Click **Create repository**

GitHub will show you a page with commands. Keep it open.

### 2. Push from your computer

Open Terminal (Mac) or PowerShell (Windows) in this project folder, then run:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/kissimmee-report.git
git push -u origin main
```

Replace `<YOUR-USERNAME>` with your actual GitHub username.

### 3. Connect to Vercel (or Netlify)

Follow the steps in "Option 1: Vercel" above. Done.

---

## Updating the Data Later

After the initial deploy, updating the site is one command:

```bash
# Edit src/data.js with new prices/inventory
git add src/data.js
git commit -m "Update April inventory"
git push
```

Vercel/Netlify/GitHub Pages will automatically rebuild and redeploy within 60–90 seconds.

---

## Project Structure

```
kissimmee-report/
├── src/
│   ├── App.jsx          # Main UI component
│   ├── data.js          # All project data (EDIT THIS)
│   ├── main.jsx         # React entry point
│   └── index.css        # Tailwind + global styles
├── public/
│   └── favicon.svg
├── .github/workflows/
│   └── deploy.yml       # Auto-deploy to GitHub Pages
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## Notes on Images

The default images in `data.js` point to Unsplash stock photos of Florida homes. Builder sites typically block hotlinking, so to use actual listing photos you have two options:

1. **Save them locally**: download the photo, save it as e.g. `public/kindred.jpg`, and update `data.js`: `image: '/kindred.jpg'`
2. **Upload to an image host**: Imgur, Cloudinary, or any CDN — then paste the direct URL into `data.js`

---

## License

Private report. All builder data sourced from public builder websites as of April 2026 and is subject to change.
