# 🚀 Deployment Guide - Kos-Sickness

Panduan lengkap untuk deploy aplikasi Kos-Sickness ke berbagai platform hosting.

---

## 📋 Pre-Deployment Checklist

Sebelum deploy, pastikan hal-hal berikut sudah done:

### Code Quality
- ✅ Semua fitur sudah ditest
- ✅ Tidak ada console.log yang tertinggal
- ✅ Error handling sudah implemented
- ✅ README.md dan dokumentasi lengkap

### Security
- ✅ Sensitive data di `.env` (bukan di source code)
- ✅ `.env` sudah di `.gitignore`
- ✅ HTTPS enforce di production
- ✅ API Keys ter-secure
- ✅ Input validation implemented
- ✅ CORS properly configured

### Performance
- ✅ Database indexes sudah ada
- ✅ Static files ter-minify (CSS, JS)
- ✅ Images ter-optimize
- ✅ API response times optimal

### Database
- ✅ Database schema sudah finalized
- ✅ Backup strategy ter-plan
- ✅ Production database terpisah dari development

---

## 🌐 OPTION 1: Deploy ke VERCEL (RECOMMENDED)

**Vercel adalah platform gratis untuk Node.js apps. Perfect untuk startup!**

### Keuntungan Vercel:
- ✅ Free tier yang generous
- ✅ Auto-deployment dari GitHub
- ✅ Serverless functions
- ✅ Global CDN
- ✅ Unlimited bandwidth
- ✅ Custom domains gratis

### Langkah-Langkah:

#### 1. Setup GitHub
```bash
# Initialize git (jika belum)
git init

# Add all files
git add .

# Commit
git commit -m "feat: Kos-Sickness app ready for production"

# Create repository di GitHub

# Add remote
git remote add origin https://github.com/USERNAME/kos-sickness.git
git branch -M main
git push -u origin main
```

#### 2. Deploy di Vercel
```
1. Buka https://vercel.com
2. Login dengan GitHub account
3. Klik "New Project"
4. Select "kos-sickness" repository
5. Vercel akan auto-detect Node.js
6. Klik "Deploy"
```

#### 3. Setup Environment Variables
```
Di Vercel Dashboard:
1. Klik Project
2. Settings → Environment Variables
3. Tambahkan:
   - GROQ_API_KEY
   - DB_HOST
   - DB_USER
   - DB_PASSWORD
   - DB_NAME
   - NODE_ENV=production
```

#### 4. Verify Deployment
```bash
# Vercel akan memberikan URL seperti:
# https://kos-sickness.vercel.app

# Test endpoint:
curl https://kos-sickness.vercel.app/api/health
```

---

## 🌐 OPTION 2: Deploy ke RAILWAY

**Railway juga bagus untuk Node.js + Database.**

### Keuntungan Railway:
- ✅ Free tier dengan $5/bulan credit
- ✅ Full support untuk PostgreSQL, MySQL
- ✅ Easy database setup
- ✅ Built-in CLI tools

### Langkah-Langkah:

```bash
# 1. Install Railway CLI
npm install -g @railway/cli

# 2. Login ke Railway
railway login

# 3. Create new project
railway init

# 4. Add environment
railway add --plugin postgres  # atau mysql

# 5. Deploy
railway up

# 6. Get URL
railway open  # Buka di browser
```

---

## 🌐 OPTION 3: Deploy ke HEROKU

**Heroku discontinued free tier, tapi masih option untuk production.**

### Setup:
```bash
# 1. Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# 2. Login
heroku login

# 3. Create app
heroku create kos-sickness

# 4. Add environment variables
heroku config:set GROQ_API_KEY=your_key
heroku config:set DB_HOST=your_host
heroku config:set DB_USER=your_user
heroku config:set DB_PASSWORD=your_password

# 5. Deploy
git push heroku main

# 6. Monitor logs
heroku logs --tail
```

---

## 🌐 OPTION 4: Deploy ke VPS (Self-Hosted)

**Jika ingin full control, hosting sendiri di VPS.**

### Provider VPS Recommended:
- DigitalOcean (simple, reliable)
- Linode (good performance)
- AWS EC2 (scalable)
- Vultr (affordable)

### Setup di VPS:

```bash
# 1. SSH ke VPS
ssh root@your_ip

# 2. Update system
apt update && apt upgrade -y

# 3. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt install -y nodejs

# 4. Install MySQL
apt install -y mysql-server

# 5. Setup MySQL
mysql -u root -p
  > CREATE DATABASE kos_sickness;
  > CREATE USER 'app_user'@'localhost' IDENTIFIED BY 'strong_password';
  > GRANT ALL PRIVILEGES ON kos_sickness.* TO 'app_user'@'localhost';
  > FLUSH PRIVILEGES;

# 6. Clone project
git clone https://github.com/USERNAME/kos-sickness.git
cd kos-sickness

# 7. Install dependencies
npm install

# 8. Setup .env
nano .env  # Edit dengan credentials

# 9. Start server (dengan PM2 untuk background)
npm install -g pm2
pm2 start server.js --name "kos-sickness"
pm2 startup
pm2 save

# 10. Setup Nginx reverse proxy
apt install nginx
# Configure nginx untuk proxy requests ke Node.js
```

---

## 📊 Monitoring & Maintenance

### Setup Monitoring:

```bash
# 1. Monitor logs
pm2 logs

# 2. Monitor performance
pm2 monit

# 3. Setup alerts
# Gunakan service seperti:
# - Sentry (error tracking)
# - NewRelic (APM)
# - LogRocket (session replay)
```

### Database Backup:

```bash
# Daily backup script
# Edit crontab:
crontab -e

# Add:
0 2 * * * mysqldump -u app_user -p'password' kos_sickness > /backups/kos_sickness_$(date +\%Y\%m\%d).sql
```

---

## 🔐 Production Security Checklist

- [ ] All secrets in environment variables
- [ ] HTTPS enforced (SSL certificate)
- [ ] Rate limiting implemented
- [ ] Input validation strict
- [ ] CORS properly configured
- [ ] Security headers added
- [ ] Database user has minimal permissions
- [ ] Regular security audits
- [ ] Logs monitored for anomalies
- [ ] Backup strategy active

---

## 📈 Scaling Considerations

Ketika traffic meningkat:

1. **Database**: 
   - Add read replicas
   - Optimize queries
   - Add caching (Redis)

2. **Backend**:
   - Load balancing
   - Horizontal scaling
   - API versioning

3. **Frontend**:
   - CDN for static assets
   - Image optimization
   - Lazy loading

---

## 🆘 Troubleshooting Production

### Issue: Application Crashing
```bash
# Check logs
pm2 logs kos-sickness

# Restart
pm2 restart kos-sickness

# Monitor
pm2 monit
```

### Issue: High CPU Usage
```bash
# Identify bottleneck
top  # Check process
pm2 profile start

# Optimize
# - Database queries
# - API response times
# - Remove blocking operations
```

### Issue: Database Connection Failed
```bash
# Check MySQL service
sudo service mysql status

# Verify credentials in .env
# Test connection
mysql -h localhost -u user -p
```

---

## 📞 Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Railway Docs**: https://railway.app/docs
- **Heroku Docs**: https://devcenter.heroku.com
- **Node.js Docs**: https://nodejs.org/docs
- **Express.js Docs**: https://expressjs.com

---

## ✅ Setelah Deploy

1. **Test endpoints**: Pastikan semua API working
2. **Monitor metrics**: Check performance
3. **Setup alerts**: Notifikasi jika ada issue
4. **Document**: Update dokumentasi production
5. **Celebrate**: 🎉 Aplikasi live!

---

**Good luck deploying Kos-Sickness! 🚀**
