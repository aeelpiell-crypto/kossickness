# 🔗 PUSH KE GITHUB - STEP BY STEP

Proyek Anda sudah siap di Git lokal. Sekarang push ke GitHub!

---

## STEP 1: Buat GitHub Repository

1. Buka: https://github.com/new
2. **Repository name:** `kos-sickness`
3. **Description:** (optional) "AI Health Consultation App for Students"
4. Pilih: **Public** ✅
5. **JANGAN centang** "Initialize this repository with a README"
6. Klik: **Create repository**

💡 **Setelah membuat repository, GitHub akan menampilkan halaman dengan instruksi.**

---

## STEP 2: Ambil URL dari GitHub

Setelah membuat repository, Anda akan melihat perintah seperti ini:

```
git remote add origin https://github.com/YOUR_USERNAME/kos-sickness.git
git branch -M main
git push -u origin main
```

**Ganti `YOUR_USERNAME` dengan username GitHub Anda!**

---

## STEP 3: Copy & Paste Perintah di Terminal

Buka Terminal/PowerShell dan jalankan:

```bash
cd c:\xampp\htdocs\kossickness
```

Kemudian copy perintah dari GitHub (3 baris di atas) dan paste satu-satu:

```bash
git remote add origin https://github.com/YOUR_USERNAME/kos-sickness.git
```

```bash
git branch -M main
```

```bash
git push -u origin main
```

---

## ✅ Verifikasi di GitHub

1. Refresh halaman GitHub: https://github.com/YOUR_USERNAME/kos-sickness
2. Anda akan melihat semua files sudah terupload:
   - 📁 public/
   - 📁 routes/
   - 📁 services/
   - 📄 server.js
   - 📄 package.json
   - 📄 vercel.json
   - dll...

---

## 🚀 Next: Deploy ke Vercel

Setelah GitHub berhasil, buka file `QUICK_START.md` dan ikuti STEP 3 untuk deploy ke Vercel!

---

## ❓ Masalah saat Push?

### Jika muncul error "authentication failed"

1. Buka: https://github.com/settings/tokens
2. Klik **Generate new token** (classic)
3. Check: `repo` checkbox
4. Klik **Generate token**
5. Copy token yang dihasilkan
6. Saat diminta password, paste token tersebut

### Jika muncul error "already exists"

Berarti repository sudah ada. Coba pakai nama lain untuk repository.

---

## 📝 Cheat Sheet

| Perintah | Fungsi |
|----------|--------|
| `git remote -v` | Lihat URL GitHub |
| `git status` | Lihat status files |
| `git push origin main` | Push ulang jika ada changes |
| `git log` | Lihat commit history |

---

**Good luck! 🎉 Setelah push ke GitHub, aplikasi Anda siap di-deploy ke Vercel!**
