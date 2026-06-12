# 📋 Panduan Setup Kos-Sickness

Panduan lengkap untuk setup database dan deploy ke Vercel.

---

## 🗄️ SETUP DATABASE DI phpMyAdmin

### Langkah 1: Buka phpMyAdmin

1. Pastikan XAMPP sudah running
2. Buka browser: **http://localhost/phpmyadmin**
3. Login dengan default credentials:
   - Username: `root`
   - Password: (kosongkan)

### Langkah 2: Import Database

1. Di halaman phpMyAdmin, klik tab **Import**
2. Klik **Browse** dan pilih file `database.sql` dari folder project
3. Pastikan charset adalah **UTF-8**
4. Klik **Go** untuk import

### Langkah 3: Verify Database

Setelah import, verifikasi:
1. Di sidebar kiri, klik dropdown "Database"
2. Pilih `kos_sickness` 
3. Lihat tabel-tabel yang sudah dibuat:
   - ✅ users
   - ✅ consultations
   - ✅ health_history
   - ✅ medications
   - ✅ symptoms_catalog
   - ✅ feedback
   - ✅ api_usage_logs

---

## 🔐 Konfigurasi Database di Backend

### Langkah 1: Install MySQL Package

```bash
npm install mysql2 dotenv
```

### Langkah 2: Update .env File

Edit `.env` file dan tambahkan:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=kos_sickness
DB_PORT=3306

# API Configuration
GROQ_API_KEY=your_groq_api_key_here
DEMO_MODE=false

# Server Configuration
PORT=3000
NODE_ENV=development
```

### Langkah 3: Create Database Connection Module

File sudah disediakan, pastikan backend bisa connect ke database dengan test:

```bash
npm test  # Akan test connection ke database
```

---

## 🚀 DEPLOY KE VERCEL

### Prasyarat

- Account GitHub
- Account Vercel (gratis)
- Project sudah ter-push ke GitHub

### Langkah 1: Prepare Project for Vercel

1. **Initialize Git** (jika belum):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Kos-Sickness app ready for Vercel"
   ```

2. **Push ke GitHub**:
   ```bash
   git remote add origin https://github.com/your-username/kos-sickness.git
   git branch -M main
   git push -u origin main
   ```

### Langkah 2: Connect ke Vercel

1. Buka **https://vercel.com**
2. Login dengan akun GitHub
3. Klik **New Project**
4. Pilih repository `kos-sickness`
5. Klik **Import**

### Langkah 3: Configure Environment Variables

1. Di Vercel Dashboard, buka project
2. Klik **Settings** → **Environment Variables**
3. Tambahkan:
   ```
   GROQ_API_KEY = your_groq_api_key
   DB_HOST = your_database_host
   DB_USER = your_database_user
   DB_PASSWORD = your_database_password
   DB_NAME = kos_sickness
   NODE_ENV = production
   ```

4. Klik **Save**

### Langkah 4: Deploy

1. Klik **Deployments** tab
2. Klik **Deploy** untuk mulai deploy
3. Tunggu sampai deployment selesai (biasanya 2-5 menit)
4. Setelah selesai, klik link untuk akses aplikasi live

---

## 📦 Production Checklist

Sebelum deploy, pastikan:

- ✅ `.env` file di .gitignore (jangan commit credentials)
- ✅ `database.sql` sudah di-import
- ✅ Groq API Key sudah dikonfigurasi
- ✅ Database credentials sudah disimpan di Vercel
- ✅ Node dependencies sudah di-install
- ✅ `npm start` berjalan tanpa error
- ✅ Semua routes berfungsi di localhost

---

## 🔧 Troubleshooting

### Problem: Database Connection Error

**Solusi:**
1. Verifikasi credentials di `.env`
2. Pastikan XAMPP/MySQL running
3. Test connection ke database

### Problem: Vercel Deploy Failed

**Solusi:**
1. Check error logs di Vercel dashboard
2. Pastikan semua dependencies ter-install
3. Pastikan environment variables sudah set
4. Check `vercel.json` config

### Problem: API Request Timeout di Production

**Solusi:**
1. Optimalkan database queries
2. Add caching di Vercel
3. Check Groq API rate limits

---

## 📚 Struktur Project Final

```
kos-sickness/
├── 📄 server.js              # Backend utama
├── 📄 package.json           # Dependencies
├── 📄 .env                   # Config (jangan commit!)
├── 📄 .gitignore             # Git ignore rules
├── 📄 vercel.json            # Vercel config
├── 📄 database.sql           # SQL schema
├── 📄 SETUP.md               # Panduan ini
├── 📄 README.md              # Dokumentasi
│
├── 📁 routes/
│   └── 📄 analyze.js         # Endpoint analisis
│
├── 📁 services/
│   ├── 📄 groqService.js     # Groq AI integration
│   └── 📄 dbService.js       # Database operations (optional)
│
├── 📁 public/
│   ├── 📄 index.html         # Frontend
│   ├── 📁 css/
│   │   └── 📄 style.css
│   └── 📁 js/
│       └── 📄 app.js
│
└── 📁 node_modules/          # Dependencies (jangan commit!)
```

---

## 🎯 Next Steps

1. **Import database** ke phpMyAdmin
2. **Setup .env** dengan credentials
3. **Test locally**: `npm start`
4. **Push ke GitHub**
5. **Deploy di Vercel**

---

## 📞 Support

Jika ada pertanyaan atau masalah:
- Check README.md untuk dokumentasi lengkap
- Review console logs untuk error details
- Check Vercel docs untuk hosting issues

**Happy deploying! 🚀**
