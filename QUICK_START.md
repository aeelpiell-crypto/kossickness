# 🚀 QUICK START - Deploy ke Vercel DALAM 5 MENIT

Proyek Kos-Sickness Anda sudah 100% siap untuk production. Berikut cara cepat deploy ke Vercel:

## STEP 1: Siapkan GitHub (2 menit)

1. Buka https://github.com/new
2. Repository name: `kos-sickness`
3. Pilih **Public**
4. **Jangan centang** "Initialize this repository with a README"
5. Klik **Create repository**

## STEP 2: Push ke GitHub (1 menit)

Copy-paste perintah ini di terminal:

```bash
cd c:\xampp\htdocs\kossickness
git remote add origin https://github.com/YOUR_USERNAME/kos-sickness.git
git branch -M main
git push -u origin main
```

**Ganti `YOUR_USERNAME` dengan username GitHub Anda**

## STEP 3: Deploy ke Vercel (2 menit)

### Cara 1: Dashboard (Paling Mudah)
1. Buka https://vercel.com/new
2. Login dengan GitHub (jika belum)
3. Pilih repository `kos-sickness`
4. Di "Environment Variables", tambahkan:
   - `GROQ_API_KEY` = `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`
   - `DEMO_MODE` = `false`
   - `NODE_ENV` = `production`
5. Klik **Deploy**
6. **Done!** Tunggu 2-3 menit, aplikasi siap di: `https://kos-sickness.vercel.app`

### Cara 2: CLI (Alternatif)
```bash
npm install -g vercel
cd c:\xampp\htdocs\kossickness
vercel --env GROQ_API_KEY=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 --env DEMO_MODE=false --env NODE_ENV=production
```

## ✅ Verifikasi Deployment

1. Buka URL hasil deployment (misal: `https://kos-sickness.vercel.app`)
2. Test form dengan input:
   - "Kepala pusing, demam, badan lemas"
3. Pastikan Groq AI memberikan response ✅

## 🎉 Selesai!

Aplikasi sudah live di internet! Setiap kali Anda `git push`, Vercel otomatis rebuild & deploy.

---

**Ada masalah?** Lihat file `VERCEL_DEPLOYMENT.md` untuk troubleshooting detail.
