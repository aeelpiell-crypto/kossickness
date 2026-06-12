# 🏥 Kos-Sickness - Aplikasi Konsultasi Kesehatan AI

Kos-Sickness adalah aplikasi web modern berbasis AI yang dirancang khusus untuk membantu mahasiswa kos atau anak rantau melakukan analisis awal terhadap keluhan kesehatan yang mereka alami.

## 📋 Daftar Isi

- [Fitur](#fitur)
- [Teknologi](#teknologi)
- [Instalasi](#instalasi)
- [Konfigurasi](#konfigurasi)
- [Cara Penggunaan](#cara-penggunaan)
- [Struktur Project](#struktur-project)
- [API Endpoints](#api-endpoints)
- [Disclaimer](#disclaimer)
- [Kontribusi](#kontribusi)
- [Lisensi](#lisensi)

## ✨ Fitur

### Fitur Utama

- **🤖 AI Analysis**: Menggunakan Groq AI untuk analisis kesehatan yang cepat dan akurat
- **⚡ Instant Response**: Respons real-time dari AI dalam hitungan detik
- **👨‍🎓 Spesifik Mahasiswa Kos**: Dirancang khusus memahami kondisi kesehatan mahasiswa rantau
- **🔒 Privat & Aman**: Data Anda tidak disimpan di database, hanya diproses

### Analisis Komprehensif

Aplikasi memberikan analisis dalam 7 kategori:

1. **Ringkasan Keluhan** - Merangkum keluhan Anda
2. **Kemungkinan Penyebab** - Daftar kemungkinan penyebab gejala
3. **Tingkat Risiko** - Tingkat risiko kesehatan (Rendah/Sedang/Tinggi)
4. **Saran Penanganan Awal** - Langkah awal yang dapat dilakukan
5. **Obat Bebas yang Umum Digunakan** - Rekomendasi obat apotek
6. **Kapan Harus ke Dokter** - Kondisi yang memerlukan konsultasi dokter
7. **Disclaimer Medis** - Pernyataan penting tentang batasan analisis

## 🛠️ Teknologi

### Frontend

- **HTML5**: Markup semantik untuk struktur halaman
- **CSS3**: Styling modern dengan glassmorphism dan gradient
- **JavaScript (Vanilla)**: Tanpa framework, pure vanilla JS untuk performa optimal
- **Bootstrap 5**: Framework CSS untuk responsive design
- **Bootstrap Icons**: Icon library yang cantik dan modern

### Backend

- **Node.js**: Runtime JavaScript di server-side
- **Express.js**: Framework minimalis untuk HTTP server
- **Dotenv**: Manajemen environment variables

### AI & External Services

- **Groq API**: Model AI tercepat untuk natural language processing

## 📦 Instalasi

### Prasyarat

- Node.js (v14 atau lebih tinggi)
- npm (Node Package Manager)
- Groq API Key (dapatkan dari https://console.groq.com)

### Langkah-langkah Instalasi

1. **Clone atau Download Repository**

```bash
cd kos-sickness
```

2. **Install Dependencies**

```bash
npm install
```

3. **Konfigurasi Environment Variables**

Buat file `.env` atau edit file `.env` yang sudah ada:

```
GROQ_API_KEY=your_groq_api_key_here
PORT=3000
NODE_ENV=development
```

4. **Jalankan Server**

```bash
npm start
```

Atau dengan auto-reload saat development:

```bash
npm run dev
```

5. **Akses Aplikasi**

Buka browser dan akses: `http://localhost:3000`

## ⚙️ Konfigurasi

### Environment Variables

| Variable | Deskripsi | Default |
|----------|-----------|---------|
| `GROQ_API_KEY` | API Key untuk Groq API | - (Required) |
| `PORT` | Port server berjalan | 3000 |
| `NODE_ENV` | Environment mode | development |

### Mengubah Model AI

Untuk mengubah model Groq yang digunakan, edit file `services/groqService.js`:

```javascript
const MODEL_ID = 'mixtral-8x7b-32768'; // Ubah ke model lain
```

Model Groq yang tersedia:
- `mixtral-8x7b-32768` (Default - Recommended)
- `llama2-70b-4096`
- `gemma-7b-it`

## 🚀 Cara Penggunaan

### Langkah-langkah Menggunakan Aplikasi

1. **Buka Aplikasi**
   - Akses `http://localhost:3000` di browser

2. **Jelaskan Gejala Anda**
   - Tuliskan gejala atau keluhan kesehatan secara detail di textarea
   - Maksimal 2000 karakter
   - Semakin detail, semakin akurat analisisnya

3. **Klik Tombol Analisis**
   - Tekan tombol "🔍 Analisis Keluhan"
   - Loading spinner akan muncul selama proses analisis

4. **Baca Hasil Analisis**
   - Hasil akan ditampilkan dalam 7 kategori
   - Perhatikan terutama bagian "Kapan Harus ke Dokter"

5. **Analisis Ulang**
   - Klik tombol "🔄 Analisis Lagi" untuk menganalisis keluhan baru

### Tips Penggunaan Optimal

✅ **Jelaskan dengan Detail:**
- Kapan gejala mulai muncul
- Bagaimana intensity gejala (1-10)
- Gejala tambahan yang menyertai
- Riwayat penyakit sebelumnya jika relevan

❌ **Hindari:**
- Pertanyaan yang tidak terkait kesehatan
- Input yang terlalu singkat
- Copy-paste symptom dari internet tanpa penjelasan

## 📁 Struktur Project

```
kos-sickness/
├── 📄 server.js              # File server utama Express.js
├── 📄 package.json           # NPM configuration dan dependencies
├── 📄 .env                   # Environment variables (SECRET!)
├── 📄 README.md              # Dokumentasi ini
│
├── 📁 routes/
│   └── 📄 analyze.js         # Route untuk endpoint /api/analyze
│
├── 📁 services/
│   └── 📄 groqService.js     # Service untuk integrasi Groq API
│
└── 📁 public/                # Static files (client-side)
    ├── 📄 index.html         # Halaman utama HTML
    ├── 📁 css/
    │   └── 📄 style.css      # Stylesheet utama
    └── 📁 js/
        └── 📄 app.js         # JavaScript aplikasi
```

## 🔌 API Endpoints

### Health Check

**Endpoint**: `GET /api/health`

**Deskripsi**: Cek status server

**Response**:
```json
{
  "status": "OK",
  "message": "Kos-Sickness server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Analisis Keluhan

**Endpoint**: `POST /api/analyze`

**Deskripsi**: Menganalisis keluhan kesehatan menggunakan Groq AI

**Request Body**:
```json
{
  "keluhan": "Deskripsi keluhan kesehatan"
}
```

**Validasi Input**:
- Keluhan tidak boleh kosong
- Keluhan harus berupa string
- Maksimal 2000 karakter

**Response Success (200)**:
```json
{
  "success": true,
  "data": "Hasil analisis dari AI Groq..."
}
```

**Response Error**:
```json
{
  "success": false,
  "error": "Pesan error yang deskriptif"
}
```

**Status Code yang Mungkin**:
- `200` - Analisis berhasil
- `400` - Input tidak valid (keluhan kosong, terlalu panjang)
- `401` - API Key tidak valid
- `429` - Terlalu banyak request
- `500` - Server error

## 🎨 Desain & UI

### Color Palette

- **Primary Gradient**: Teal → Blue → Indigo
- **Accent Colors**: Green (Success), Yellow (Warning), Red (Danger)
- **Background**: Light gradient untuk contrast yang baik

### Responsive Design

- **Desktop** (≥992px): Layout 2 kolom (70% - 30%)
- **Tablet** (768px - 991px): Layout tetap 2 kolom, scaling
- **Mobile** (<768px): Layout stack 1 kolom

### Fitur Desain

- ✨ Glassmorphism effect untuk cards
- 🎯 Gradient backgrounds dan buttons
- ⚡ Smooth animations dan transitions
- 🎪 Bootstrap Icons untuk visual appeal
- 📱 Fully responsive untuk semua device

## ⚠️ Disclaimer

### Penting untuk Diketahui

**APLIKASI INI BUKAN ALAT DIAGNOSIS MEDIS**

- Informasi yang diberikan hanya untuk edukasi awal
- Tidak menggantikan konsultasi dokter profesional
- Gunakan hanya sebagai referensi awal sebelum berkonsultasi dengan dokter
- Jika gejala berat atau tidak membaik dalam 3-5 hari, segera ke dokter

### Kapan Harus Segera ke Dokter

🚨 **Darurat Medis** (Hubungi 119 atau ambulans):
- Kesulitan bernapas
- Nyeri dada yang parah
- Kehilangan kesadaran
- Perdarahan yang tidak terkendali

⚡ **Kunjungi Dokter Segera** (Dalam 24 jam):
- Demam tinggi (>38.5°C)
- Gejala tidak membaik setelah 3 hari
- Gejala semakin parah

## 🔒 Keamanan & Privacy

- ✅ Data input tidak disimpan di database
- ✅ Hanya diproses oleh Groq API
- ✅ HTTPS recommended untuk production
- ✅ API Key disimpan di environment variables (bukan di source code)
- ✅ Input di-escape untuk mencegah XSS attacks

## 🐛 Troubleshooting

### Problem: "API Key tidak valid"

**Solusi:**
1. Cek API Key di https://console.groq.com
2. Pastikan API Key benar di file `.env`
3. Restart server setelah mengubah `.env`

### Problem: "Terjadi kesalahan saat menganalisis keluhan"

**Solusi:**
1. Cek koneksi internet
2. Cek status Groq API di https://status.groq.com
3. Cek console browser (F12) untuk error details

### Problem: Loading spinner tidak pernah hilang

**Solusi:**
1. Buka console browser (F12)
2. Cek network tab untuk melihat request
3. Restart browser dan server

### Problem: CSS/JS tidak loading

**Solusi:**
1. Refresh browser (Ctrl + Shift + R untuk hard refresh)
2. Pastikan server berjalan dengan baik
3. Cek console untuk error messages

## 📊 Performance Tips

- Gunakan browser modern (Chrome, Firefox, Edge, Safari)
- Jangan input keluhan terlalu panjang (optimal: 200-500 karakter)
- Groq API sangat cepat, tunggu hingga 3 detik untuk hasil
- Jangan spam request, ikuti rate limits

## 🤝 Kontribusi

Kami menerima kontribusi dari komunitas. Untuk berkontribusi:

1. Fork repository ini
2. Buat branch feature Anda (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📝 Lisensi

Project ini dilisensikan di bawah MIT License - lihat file LICENSE untuk detail.

## 📞 Support & Feedback

Untuk pertanyaan, bug reports, atau saran:

- Buka issue di GitHub
- Email: support@kos-sickness.id
- Chat: Hubungi melalui website

## 🙏 Acknowledgements

- **Groq**: Untuk AI API yang powerful dan cepat
- **Bootstrap**: Untuk framework CSS yang reliable
- **Font Awesome & Bootstrap Icons**: Untuk icon library
- **Community**: Untuk feedback dan support

---

**Dibuat dengan ❤️ untuk mahasiswa Indonesia**

Kos-Sickness © 2024 - Kesehatan untuk Semua Mahasiswa
