# Vercel Deployment Guide for PrintCraft

## Step 1: Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click "New repository" (green button)
3. Name it `printcraft-3d`
4. Keep it public, click "Create repository"

## Step 2: Push Code to GitHub

Open terminal in project folder and run:

```bash
cd C:\Users\bobzg\.mavis\agents\mavis\workspace\3dp-ecommerce

git init
git add .
git commit -m "Initial commit - PrintCraft 3D E-commerce"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/printcraft-3d.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Step 3: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign up/login with GitHub
2. Click "Add New..." → "Project"
3. Find `printcraft-3d` in the list and click "Import"
4. Vercel auto-detects Next.js - just click "Deploy"
5. Wait 1-2 minutes for deployment
6. Get your live URL (e.g., `printcraft-3d.vercel.app`)

## Step 4: Custom Domain (Optional)

1. In Vercel dashboard, go to your project → Settings → Domains
2. Add your custom domain (e.g., `printcraft.com`)
3. Update DNS records as shown

## Production Checklist

Before going live, add these environment variables in Vercel:

- `STRIPE_PUBLIC_KEY` - Stripe publishable key
- `STRIPE_SECRET_KEY` - Stripe secret key
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - For frontend

## Support

Need help? Create an issue on GitHub or contact support.