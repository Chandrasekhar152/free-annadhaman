# Free Annadhaman - Deployment Guide

This guide will help you deploy the Free Annadhaman website for free using Vercel (frontend) and Render (backend).

## Prerequisites

1. **GitHub Account**: Create one at https://github.com if you don't have it
2. **Vercel Account**: Sign up at https://vercel.com (use GitHub to sign in)
3. **Render Account**: Sign up at https://render.com (use GitHub to sign in)

---

## Step 1: Push Code to GitHub

### 1.1 Initialize Git Repository

Open terminal in the project root (`C:\Users\saran\Desktop\Annadhanam`) and run:

```bash
git init
git add .
git commit -m "Initial commit - Free Annadhaman platform"
```

### 1.2 Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `free-annadhaman`
3. Description: "Free Annadhaman - Platform to discover free food locations"
4. Keep it **Public** (required for free hosting)
5. Click "Create repository"

### 1.3 Push to GitHub

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/free-annadhaman.git
git branch -M main
git push -u origin main
```

---

## Step 2: Deploy Backend to Render

### 2.1 Create MySQL Database on Render

1. Go to https://dashboard.render.com
2. Click "New +" → "MySQL"
3. Name: `annadhaman-db`
4. Database: `annadhanam`
5. User: `annadhanam_user`
6. Region: Choose closest to you
7. Click "Create Database"
8. **Save the connection details** (Internal Database URL)

### 2.2 Deploy Backend Service

1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Select `free-annadhaman` repository
4. Configure:
   - **Name**: `annadhaman-api`
   - **Root Directory**: `server`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`

5. Add Environment Variables:
   ```
   PORT=5000
   DB_HOST=<from Render MySQL internal host>
   DB_USER=annadhanam_user
   DB_PASSWORD=<from Render MySQL>
   DB_NAME=annadhanam
   JWT_SECRET=your_super_secret_jwt_key_change_this
   ```

6. Click "Create Web Service"

### 2.3 Initialize Database

Once deployed, go to the "Shell" tab in Render and run:

```bash
node init_db.js
node init_schema.js
```

---

## Step 3: Deploy Frontend to Vercel

### 3.1 Update API URL

Before deploying, update the API URL in `client/src/api.js`:

Replace `http://localhost:5000/api` with your Render backend URL:
```javascript
baseURL: 'https://annadhaman-api.onrender.com/api'
```

Commit this change:
```bash
git add client/src/api.js
git commit -m "Update API URL for production"
git push
```

### 3.2 Deploy to Vercel

1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

4. Click "Deploy"

### 3.3 Your Live URLs

- **Frontend**: `https://free-annadhaman.vercel.app`
- **Backend**: `https://annadhaman-api.onrender.com`

---

## Step 4: Automatic Deployments

✅ **Automatic Updates Enabled!**

Now whenever you push changes to GitHub:
- **Vercel** will automatically rebuild and deploy the frontend
- **Render** will automatically rebuild and deploy the backend

To make changes:
```bash
# Make your code changes
git add .
git commit -m "Description of changes"
git push
```

Wait 2-3 minutes and your live site will be updated! 🚀

---

## Important Notes

### Free Tier Limitations

**Vercel (Frontend)**:
- ✅ Unlimited bandwidth
- ✅ Automatic HTTPS
- ✅ Fast global CDN
- ⚠️ 100 GB bandwidth/month (more than enough)

**Render (Backend)**:
- ✅ 750 hours/month free
- ✅ Automatic HTTPS
- ⚠️ **Spins down after 15 minutes of inactivity** (first request may be slow)
- ⚠️ MySQL database is **NOT free** - see alternatives below

### MySQL Database Alternatives

Since Render's MySQL isn't free, use one of these:

**Option 1: Railway (Recommended)**
- Free MySQL database
- 500 hours/month
- https://railway.app

**Option 2: PlanetScale**
- Free MySQL-compatible database
- 5GB storage
- https://planetscale.com

**Option 3: Supabase**
- Free PostgreSQL (you'll need to modify schema)
- https://supabase.com

---

## Troubleshooting

### Backend not connecting to database
- Check environment variables in Render dashboard
- Verify database credentials
- Check Render logs for errors

### Frontend can't reach backend
- Verify API URL in `client/src/api.js`
- Check CORS settings in `server/index.js`
- Ensure backend is deployed and running

### Changes not reflecting
- Check GitHub - ensure code is pushed
- Check Vercel/Render deployment logs
- Clear browser cache

---

## Next Steps

1. **Custom Domain** (Optional):
   - Buy a domain from Namecheap/GoDaddy
   - Add to Vercel: Settings → Domains
   - Example: `www.freeannadhaman.com`

2. **Environment Variables**:
   - Add Razorpay keys to Render
   - Never commit API keys to GitHub

3. **Monitoring**:
   - Check Vercel Analytics
   - Monitor Render logs

---

## Support

If you face any issues:
1. Check deployment logs in Vercel/Render
2. Verify all environment variables
3. Test API endpoints directly

Good luck with your deployment! 🎉
