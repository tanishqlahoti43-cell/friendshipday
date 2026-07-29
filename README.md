# Friendship Day Website

This project is a polished Friendship Day experience built with Next.js 15, TypeScript, Tailwind CSS, and a Supabase-ready data layer.

## Features
- Elegant pastel pink glassmorphism UI
- Login flow with first-login password change
- Dashboard of people cards with private confession pages
- Anonymous confessions with one submission per author-target pair
- Admin panel to create users, reset passwords, toggle reveal mode, and view submission progress

## Environment variables
Create a .env.local file with:

NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

## Supabase schema
Run the SQL in [app/supabase-schema.sql](app/supabase-schema.sql) in your Supabase SQL editor.

## Run locally
npm install
npm run dev

## Deploy to Vercel
1. Connect the repository to Vercel.
2. Add the environment variables above.
3. Deploy.
"# friendshipday" 
