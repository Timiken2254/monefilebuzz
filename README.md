# Monefile

**A free-to-start sharing platform I built for creators and teams.**

Monefile brings shareable short links, file sharing, and customizable link-in-bio pages together in one dashboard. Create QR codes, track engagement with analytics, and optionally earn from eligible page and file views.

**Live site:** [monefilecom.vercel.app](https://monefilecom.vercel.app)

## What it does

- Create short links and manage their destinations.
- Upload files and share them through public download pages.
- Build a customizable bio page for links and social profiles.
- Generate QR codes for links, files, and pages.
- View analytics for clicks, views, downloads, and scans.
- Optionally enable earnings on eligible pages.

## Run locally

Requirements: Node.js and npm.

1. Clone this repository and install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` and set your Supabase project URL and publishable key.
3. Start the development server:

   ```sh
   npm run dev
   ```

Other useful commands: `npm run build`, `npm run lint`, and `npm test`.

## Built with

React, TypeScript, Vite, Tailwind CSS, and Supabase.

## Security

Never commit `.env` files, passwords, private keys, or Supabase service-role/secret keys. The `VITE_` environment variables are included in browser code, so only use values intended to be public, such as a Supabase publishable key, and enforce access with Supabase Row Level Security. If a private credential was exposed, revoke or rotate it in the provider dashboard; deleting it from the latest commit does not remove it from Git history.
