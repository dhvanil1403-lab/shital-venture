# Shital Venture — Supabase Setup Guide (Free Tier)

Your site is prepared to connect directly to **Supabase (PostgreSQL)** with real Admin Auth and Row Level Security. Until you paste your keys, the site continues working in Local Demo Mode (`localStorage`).

## Step 1: Create a Free Supabase Project
1. Go to [https://supabase.com](https://supabase.com) and create a free account.
2. Click **New Project** → Name it **`shital-venture`** → choose **Mumbai (ap-south-1)** region for fastest speed in Gujarat/India → set a strong DB password → **Create**.

## Step 2: Create the Database Tables & Security Rules
1. Open **SQL Editor** → **New query**.
2. Paste the contents of [`supabase/schema.sql`](file:///Users/dhvanil/.gemini/antigravity/scratch/shital-venture/supabase/schema.sql) and click **Run**.

## Step 3: Load All 128 Packaging SKUs
1. Open a second **New query** in SQL Editor.
2. Paste the contents of [`supabase/seed_products.sql`](file:///Users/dhvanil/.gemini/antigravity/scratch/shital-venture/supabase/seed_products.sql) and click **Run**.

## Step 4: Create Your Admin Login User
1. Go to **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter your Admin email (e.g., `admin@shitalventure.in`) and a strong password.
3. Check **Auto Confirm User** → **Create user**.

## Step 5: Connect Your Site
1. Go to **Project Settings** → **API**.
2. Copy **Project URL** and **anon public key**.
3. Paste them into [`supabase-config.js`](file:///Users/dhvanil/.gemini/antigravity/scratch/shital-venture/supabase-config.js):
   ```js
   window.SV_SUPABASE_CONFIG = {
     url: "https://YOUR-PROJECT.supabase.co",
     anonKey: "YOUR-ANON-PUBLIC-KEY"
   };
   ```

## Step 6: Host Free Online
Upload the `shital-venture/` folder to **Netlify**, **Vercel**, or **Cloudflare Pages** (free SSL + fast CDN). Once your keys are pasted in `supabase-config.js`, tell me and I can switch all pages' read/write/login calls straight to live Supabase queries and test every flow end-to-end!
