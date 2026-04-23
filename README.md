# Pentagram

Pentagram is a premium interior design application built with Next.js 14 App Router, Tailwind CSS, and Supabase.

## Project Structure
The core application resides in the `/pentagram` directory. All other root files are excluded from source control.

## Deployment on Vercel

1. Import this repository into Vercel.
2. In the **Project Settings**, set the **Root Directory** to `pentagram`.
3. The framework preset should automatically detect **Next.js**.
4. Set the following environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase Project URL.
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase Anon Key.
   - `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase Service Role Key.
   - `NEXT_PUBLIC_SITE_URL`: Your production URL (e.g., `https://pentagram.expert`).
5. Click **Deploy**.

## Local Development
```bash
cd pentagram
npm install
npm run dev
```
