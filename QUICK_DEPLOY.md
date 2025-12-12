# Quick Deployment Steps

## Method 1: Vercel CLI (Current Method)

### Step 1: Complete Login
1. A browser window should open automatically
2. If not, visit: https://vercel.com/login
3. Sign up/Login with GitHub, Google, or Email
4. After login, return to the terminal

### Step 2: Deploy
Run this command in your terminal:
```bash
vercel
```

Follow the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Select your account
- **Link to existing project?** → No (first time)
- **Project name?** → Press Enter (uses folder name)
- **Directory?** → Press Enter (uses current directory)
- **Override settings?** → No

Your site will be deployed and you'll get a URL like: `https://portfolio-xxxxx.vercel.app`

---

## Method 2: GitHub + Vercel (Recommended for Auto-Updates)

### Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `portfolio` (or any name)
3. Make it **Public** (or Private if you have GitHub Pro)
4. Click "Create repository"
5. Copy the repository URL

### Step 2: Push to GitHub
Run these commands (replace YOUR_REPO_URL with your GitHub URL):

```bash
git add .
git commit -m "Initial commit - Portfolio website"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
```

### Step 3: Deploy on Vercel
1. Go to https://vercel.com
2. Click "Sign Up" → Login with GitHub
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel auto-detects Vite settings:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click "Deploy"
7. Wait ~2 minutes → Your site is live!

**Benefits:**
- ✅ Auto-deploys on every git push
- ✅ Free SSL certificate
- ✅ Custom domain support
- ✅ Preview deployments for pull requests

---

## Method 3: Netlify (Alternative)

1. Push to GitHub (same as Method 2, Step 2)
2. Go to https://netlify.com
3. Sign up with GitHub
4. "Add new site" → "Import an existing project"
5. Select your repository
6. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
7. Click "Deploy site"

---

## Your Build is Ready!

Your production build is in the `dist` folder. You can:
- Upload `dist` folder contents to any static hosting
- Use any of the methods above
- Deploy manually to your own server

---

## Need Help?

If you encounter any issues:
1. Make sure you're logged in: `vercel login`
2. Check your build works: `npm run build`
3. Verify all files are committed: `git status`

