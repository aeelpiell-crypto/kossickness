# ✅ HOSTING & DATABASE CHECKLIST

Checklist lengkap untuk deploy Kos-Sickness ke production.

---

## 🗄️ DATABASE SETUP

### ☐ Import Database SQL

**File yang diperlukan:** `database.sql`

**Langkah:**
1. Buka phpMyAdmin: `http://localhost/phpmyadmin`
2. Tab "Import"
3. Browse file: `database.sql`
4. Klik "Go"

**Tabel yang dibuat:**
- ✅ users
- ✅ consultations
- ✅ health_history
- ✅ medications
- ✅ symptoms_catalog
- ✅ feedback
- ✅ api_usage_logs

**Verify:**
```bash
# Akses database
mysql -u root -p kos_sickness
SHOW TABLES;
```

---

## 🔐 ENVIRONMENT CONFIGURATION

### ☐ Update .env File

Edit file `.env` dengan data berikut:

```env
# ===== DATABASE =====
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=kos_sickness
DB_PORT=3306

# ===== GROQ API =====
GROQ_API_KEY=your_groq_api_key_here
DEMO_MODE=false

# ===== SERVER =====
PORT=3000
NODE_ENV=development

# ===== PRODUCTION ONLY =====
# NODE_ENV=production
# DB_HOST=your_production_host
# DB_USER=your_production_user
```

**Important:** Jangan commit `.env` ke GitHub!

---

## 🚀 HOSTING OPTIONS

### ☐ OPTION 1: VERCEL (RECOMMENDED)

**Best for:** Serverless, scalable, free

**Files needed:**
- ✅ `vercel.json` - Already created
- ✅ `package.json` - Already configured
- ✅ `.gitignore` - Already created

**Steps:**
```bash
# 1. Initialize git
git init
git add .
git commit -m "Initial commit"

# 2. Push to GitHub
git remote add origin https://github.com/USERNAME/kos-sickness.git
git push -u origin main

# 3. Import di Vercel.com
# - Login → New Project → Select Repository → Deploy

# 4. Set environment variables di Vercel dashboard
# Settings → Environment Variables → Add:
GROQ_API_KEY=xxx
DB_HOST=xxx
DB_USER=xxx
DB_PASSWORD=xxx
DB_NAME=kos_sickness
NODE_ENV=production

# 5. Vercel auto-deploys on git push
```

**Result:** 
```
URL: https://kos-sickness.vercel.app
Auto-deploy: Yes
Scaling: Automatic
Cost: Free (generous limits)
```

---

### ☐ OPTION 2: RAILWAY

**Best for:** Full app + database hosting

**Steps:**
```bash
# 1. Install Railway CLI
npm install -g @railway/cli

# 2. Login
railway login

# 3. Create project
railway init

# 4. Add MySQL database
railway add --plugin mysql

# 5. Set environment variables
railway variables set GROQ_API_KEY=xxx

# 6. Deploy
git push  # Auto-deploys from GitHub

# 7. Get URL
railway open
```

**Result:**
```
URL: https://your-app.railway.app
Database: MySQL included
Scaling: Manual/Auto
Cost: $5/month credit (usually free)
```

---

### ☐ OPTION 3: VPS SELF-HOSTED

**Best for:** Full control, custom setup

**Example dengan DigitalOcean:**
```bash
# 1. Create Droplet ($5-6/month)
# - Ubuntu 22.04 LTS
# - 1GB RAM, 25GB SSD

# 2. SSH ke server
ssh root@your_ip

# 3. Setup environment
apt update && apt upgrade -y
apt install -y nodejs npm mysql-server nginx

# 4. Clone project
git clone https://github.com/USERNAME/kos-sickness.git
cd kos-sickness
npm install

# 5. Setup MySQL
mysql -u root < database.sql

# 6. Setup .env dengan production values

# 7. Start with PM2
npm install -g pm2
pm2 start server.js --name "kos-sickness"
pm2 startup
pm2 save

# 8. Configure Nginx reverse proxy
nano /etc/nginx/sites-available/default
# Point to Node.js port 3000

# 9. Enable HTTPS
apt install -y certbot python3-certbot-nginx
certbot --nginx -d yourdomain.com
```

**Result:**
```
URL: https://yourdomain.com
Database: Self-managed MySQL
Scaling: Manual (upgrade server)
Cost: $5-6/month
Control: Full
```

---

## 📦 FILES CHECKLIST

### ☐ Created Files
- ✅ `database.sql` - Database schema
- ✅ `vercel.json` - Vercel configuration
- ✅ `.gitignore` - Git ignore rules
- ✅ `SETUP.md` - Setup guide
- ✅ `DEPLOYMENT.md` - Deployment guide
- ✅ `Procfile` - Heroku configuration

### ☐ Updated Files
- ✅ `server.js` - Backend server
- ✅ `package.json` - Dependencies
- ✅ `public/index.html` - Sidebar added
- ✅ `public/css/style.css` - Sidebar styling
- ✅ `public/js/app.js` - Sidebar functionality
- ✅ `.env` - Configuration template

### ☐ Documentation
- ✅ `README.md` - Main documentation
- ✅ `SETUP.md` - Database setup
- ✅ `DEPLOYMENT.md` - Deployment guide
- ✅ `DEPLOYMENT_CHECKLIST.md` - This file

---

## 🧪 TESTING

### ☐ Local Testing

```bash
# 1. Install dependencies
npm install

# 2. Start server
npm start
# Should show: ✅ Server running on: http://localhost:3000

# 3. Test endpoints
curl http://localhost:3000/api/health
# Response: {"status":"OK","message":"..."}

# 4. Test form submission
# - Open http://localhost:3000
# - Fill form
# - Submit
# - Should see analysis result
```

### ☐ Database Testing

```bash
# 1. Connect to database
mysql -u root -p kos_sickness

# 2. Verify tables
SHOW TABLES;

# 3. Check data
SELECT * FROM medications;
SELECT * FROM symptoms_catalog;

# 4. Exit
EXIT;
```

---

## 🚀 DEPLOYMENT WORKFLOW

### Step 1: Local Preparation
```bash
☐ Update .env dengan production values
☐ Test npm start locally
☐ Test API endpoints locally
☐ Verify database connection
```

### Step 2: Git Preparation
```bash
☐ git add .
☐ git commit -m "Ready for production"
☐ git push origin main
```

### Step 3: Vercel Deployment (Recommended)
```bash
☐ Login to vercel.com
☐ New Project → Select Repository
☐ Environment Variables → Add all secrets
☐ Deploy
☐ Test production URL
☐ Verify all features working
```

### Step 4: Post-Deployment
```bash
☐ Update DNS (if custom domain)
☐ Monitor application (first 24 hours)
☐ Setup error tracking (Sentry)
☐ Setup monitoring (New Relic)
☐ Document production URL
☐ Backup database setup
```

---

## 📊 PRODUCTION SETUP SUMMARY

| Component | Local | Vercel | Railway | VPS |
|-----------|-------|--------|---------|-----|
| Node.js | ✅ | ✅ | ✅ | ✅ |
| Database | ✅ | External | Included | ✅ |
| SSL/HTTPS | ❌ | ✅ | ✅ | Manual |
| Auto-deploy | ❌ | ✅ | ✅ | Manual |
| Scaling | Manual | Auto | Manual | Manual |
| Cost | Free | Free* | $5/mo | $5/mo |
| Setup Time | 5 min | 10 min | 15 min | 1 hour |

*Vercel free tier memiliki generous limits

---

## 🎯 NEXT STEPS

1. **TODAY:**
   - [ ] Import database.sql ke phpMyAdmin
   - [ ] Update .env dengan real credentials
   - [ ] Test npm start

2. **TOMORROW:**
   - [ ] Initialize git & push ke GitHub
   - [ ] Deploy ke Vercel
   - [ ] Test production URL

3. **THIS WEEK:**
   - [ ] Setup custom domain
   - [ ] Setup monitoring
   - [ ] Setup backups
   - [ ] Monitor performance

4. **ONGOING:**
   - [ ] Monitor error logs
   - [ ] Optimize performance
   - [ ] Security updates
   - [ ] Feature development

---

## 📞 QUICK REFERENCE

### Command Reference
```bash
# Development
npm install          # Install dependencies
npm start           # Start server
npm run dev         # Start with nodemon

# Database
mysql -u root kos_sickness  # Connect to DB
mysql < database.sql        # Import schema

# Git
git init            # Initialize git
git add .           # Stage files
git commit -m ""    # Commit
git push            # Push to GitHub

# Deployment
vercel deploy       # Deploy to Vercel (CLI)
railway up          # Deploy to Railway
pm2 start server.js # Start with PM2 (VPS)
```

### URLs Reference
```
Local: http://localhost:3000
Vercel: https://your-project.vercel.app
Railway: https://your-project.railway.app
Custom: https://yourdomain.com
```

---

## ✅ FINAL CHECKLIST

- [ ] Database imported & verified
- [ ] .env configured with production values
- [ ] npm start works locally
- [ ] All endpoints tested
- [ ] Git initialized & pushed to GitHub
- [ ] Vercel project connected
- [ ] Environment variables set in Vercel
- [ ] Deployment successful
- [ ] Production URL accessible
- [ ] All features tested in production
- [ ] SSL certificate active (HTTPS)
- [ ] Monitoring setup active

---

**🎉 Congratulations! Your app is ready for production!**

For questions, refer to:
- SETUP.md - Database setup details
- DEPLOYMENT.md - Detailed deployment steps
- README.md - General documentation
