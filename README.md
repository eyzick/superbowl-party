# 🏈 Super Bowl Party RSVP

A fun, interactive, mobile-first RSVP website for Super Bowl parties.

**Live at:** https://football.eyzick.com

## Features

- 🎟️ RSVP with guest count
- 🍕 Specify what you're bringing (food, drinks, other)
- 📋 See what everyone else is bringing
- 👥 View the guest roster
- ⏱️ Live countdown to game day
- 📧 Automatic email confirmations
- 📱 Mobile-first responsive design

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Supabase (database + real-time)
- Resend (emails)

## Development

```bash
npm install
npm run dev
```

## Deployment

Automatically deploys to GitHub Pages on push to `main` branch.

### Required GitHub Secrets

Add these in your repo Settings → Secrets → Actions:

- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Your Supabase anon/public key
