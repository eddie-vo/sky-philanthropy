# Connecting Sky Philanthropy `/updates` to Sanity CMS

The `/updates` page is pre-wired to **Sanity CMS** and pre-populated with 6 historical updates from `skyphilanthropy.org` so it works immediately with zero setup. Follow these steps whenever you're ready to let the team upload new updates & photo galleries from Sanity Studio.

## 1. Create a Sanity Project (Free Tier)
1. Go to [sanity.io/manage](https://www.sanity.io/manage) and create a new project (e.g., **Sky Philanthropy**) with dataset `production`.
2. Copy your **Project ID** (an 8-character string like `ab12cd34`).
3. Under **API → CORS origins**, add:
   - `https://sky-philanthropy.eddievo.workers.dev`
   - `http://localhost:5173`
   - Your custom domain (e.g., `https://skyphilanthropy.org`)

## 2. Connect the Website
Create `.env.local` in the project root (or set these environment variables in your build):
```bash
VITE_SANITY_PROJECT_ID=your_project_id
VITE_SANITY_DATASET=production
```
Then rebuild and deploy:
```bash
npm run build && npx wrangler deploy
```

## 3. Seed the 6 Existing Updates into Sanity (Optional)
Create an **Editor** API token in Sanity Manage → API → Tokens, then run:
```bash
VITE_SANITY_PROJECT_ID=your_project_id SANITY_API_WRITE_TOKEN=your_token node scripts/seed-sanity.mjs
```
This uploads all 6 aggregated updates and their photos directly into Sanity so editors can edit or add to them.

## 4. Deploy Sanity Studio for the Team
```bash
cd sanity
npm install
SANITY_STUDIO_PROJECT_ID=your_project_id npm run deploy
```
Your team can then log in at `https://sky-philanthropy.sanity.studio`, click **Field & Community Update → Create**, drag-and-drop photos into **Update Photo Gallery**, and hit **Publish** — new updates appear live on `/updates` immediately.
