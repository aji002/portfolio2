# Portfolio Deployment Guide

This guide will help you deploy your portfolio to various platforms.

## Option 1: Vercel (Recommended - Easiest)

### Steps:
1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Portfolio website"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"
   - Your site will be live in ~2 minutes!

### Vercel Auto-Detection:
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

---

## Option 2: Netlify

### Steps:
1. **Push to GitHub** (same as above)

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login with GitHub
   - Click "Add new site" → "Import an existing project"
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

---

## Option 3: GitHub Pages

### Steps:
1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json:**
   Add to scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. **Update vite.config.ts:**
   Add base path:
   ```ts
   export default defineConfig({
     base: '/portfolio/',
     plugins: [react()],
   })
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Source: `gh-pages` branch
   - Save

---

## Option 4: Cloudflare Pages

### Steps:
1. **Push to GitHub**

2. **Deploy to Cloudflare:**
   - Go to [dash.cloudflare.com](https://dash.cloudflare.com)
   - Workers & Pages → Create application → Pages
   - Connect to Git → Select repository
   - Build settings:
     - Framework preset: Vite
     - Build command: `npm run build`
     - Build output directory: `dist`
   - Deploy

---

## Quick Deploy Commands

### For Vercel CLI:
```bash
npm install -g vercel
vercel
```

### For Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

---

## Environment Variables
If you need to add environment variables later, add them in your platform's dashboard.

---

## Custom Domain
All platforms support custom domains. Add your domain in the platform's settings after deployment.

