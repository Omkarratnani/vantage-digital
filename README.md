# Vantage Digital — by ComputerBaazi

Full-stack business website built with Next.js 15, TypeScript, and Tailwind.

## Features
- Professional marketing site with all sections
- Contact form with enquiry storage (JSON file DB)
- Admin dashboard at `/admin` to manage enquiries
- Status tracking: New → Contacted → In Progress → Won/Lost
- Mobile responsive

## Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Admin Dashboard
Go to `/admin` — default password: **vantage2025**

> ⚠️ Change the password in `.env.local` before going live!

## Deployment (Vercel — Free)
1. Push to GitHub
2. Connect repo on vercel.com
3. Deploy (auto-detects Next.js)

> Note: On Vercel, file-based DB resets on redeploy. For persistent storage, upgrade to PlanetScale or Supabase later.

## Customise
- **Contact info**: `app/components/ContactForm.tsx`
- **Portfolio projects**: `app/components/Portfolio.tsx`
- **Packages/pricing**: `app/components/Packages.tsx`
- **Admin password**: `.env.local` → `ADMIN_PASSWORD`
