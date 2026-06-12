# 🚀 Panduan Deployment ke Vercel

Aplikasi Kos-Sickness sudah siap untuk di-deploy ke Vercel. Ikuti langkah-langkah berikut:

## 📋 Prerequisites
- Akun GitHub (gratis di https://github.com)
- Akun Vercel (gratis di https://vercel.com)
- Git sudah terinstall

## ✅ Langkah-Langkah Deployment

### 1️⃣ Buat GitHub Repository

1. Buka https://github.com/new
2. Isi nama repository: `kos-sickness` (atau nama lain)
3. Deskripsi: "AI Health Consultation App for Students"
4. Pilih **Public** (agar Vercel bisa access)
5. **Jangan** inisialisasi dengan README (sudah ada)
6. Klik **Create repository**

### 2️⃣ Push Project ke GitHub

Setelah membuat repository, copy perintah dari GitHub dan jalankan di terminal:

```bash
cd c:\xampp\htdocs\kossickness

# Ubah remote ke GitHub repository Anda
git remote add origin https://github.com/YOUR_USERNAME/kos-sickness.git
git branch -M main
git push -u origin main
```

**Ganti:**
- `YOUR_USERNAME` dengan username GitHub Anda
- `kos-sickness` dengan nama repository Anda

### 3️⃣ Deploy dengan Vercel

#### Opsi A: Melalui Dashboard Vercel (Paling Mudah)

1. Buka https://vercel.com/dashboard
2. Login/Signup dengan GitHub
3. Klik **Add New** → **Project**
4. Pilih repository `kos-sickness` Anda
5. Vercel akan auto-detect sebagai Node.js project
6. Klik **Deploy**

#### Opsi B: Menggunakan Vercel CLI

```bash
# Install Vercel CLI (jika belum)
npm install -g vercel

# Deploy dari project directory
cd c:\xampp\htdocs\kossickness
vercel
```

### 4️⃣ Konfigurasi Environment Variables di Vercel

**Sangat PENTING:**

1. Di dashboard Vercel, buka project Anda
2. Klik **Settings** → **Environment Variables**
3. Tambahkan variables:

| Variable | Value | Scope |
|----------|-------|-------|
| `GROQ_API_KEY` | `gsk_9zvAIc...` | Production |
| `DEMO_MODE` | `false` | Production |
| `NODE_ENV` | `production` | Production |
| `PORT` | `3000` | Production |

4. Klik **Save**
5. Pergi ke **Deployments** dan klik **Redeploy** pada deployment terbaru

### 5️⃣ Verifikasi Deployment

1. Setelah deploy selesai, Vercel akan memberikan URL seperti:
   ```
   https://kos-sickness.vercel.app
   ```

2. Klik URL untuk membuka aplikasi

3. Test form submission untuk memastikan:
   - ✅ Frontend loading dengan baik
   - ✅ Form bisa di-submit
   - ✅ AI analysis berfungsi (memerlukan API Key yang valid)
   - ✅ Sidebar navigation aktif

## 🔑 Penting: Kelola API Key dengan Aman

**JANGAN** pernah commit `.env` file ke GitHub!

✅ Yang sudah dilakukan:
- `.env` sudah di-add ke `.gitignore`
- `.env.example` dibuat sebagai template
- Hanya environment variables di Vercel yang digunakan di production

## 📱 URL Production

Setelah deployment berhasil, aplikasi akan accessible di:
```
https://kos-sickness.vercel.app
```

## 🔄 Auto Deployment

Setiap kali Anda push ke GitHub:
```bash
git add .
git commit -m "Update description"
git push origin main
```

Vercel akan **otomatis rebuild dan deploy** aplikasi!

## ❌ Troubleshooting

### Deployment Gagal?

1. **Check Build Logs di Vercel Dashboard:**
   - Settings → Deployments → klik deployment yang gagal
   - Lihat error di bagian Build Output

2. **Common Issues:**
   - ❌ `GROQ_API_KEY tidak terdefinisi` → Add environment variable
   - ❌ `Port sudah digunakan` → Vercel handle ini otomatis
   - ❌ `Module not found` → Jalankan `npm install` locally dan push ulang

### API tidak berfungsi?
- Verifikasi `GROQ_API_KEY` valid di environment variables
- Check apakah `DEMO_MODE=false`
- Test di https://console.groq.com untuk memastikan API key bekerja

## 📚 Resources

- Dokumentasi Vercel: https://vercel.com/docs
- Groq API Docs: https://console.groq.com/docs/api-reference
- GitHub Push Help: https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository

## ✨ Status

- ✅ Project lokal sudah siap
- ✅ Git repository sudah initialized
- ✅ .env.example sudah dibuat
- ✅ vercel.json sudah dikonfigurasi
- ⏳ Waiting untuk GitHub push
- ⏳ Waiting untuk Vercel deployment

---

Apakah Anda sudah siap push ke GitHub? Saya bisa bantu!
