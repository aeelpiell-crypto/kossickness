/**
 * services/groqService.js
 * Service untuk integrasi dengan Groq API
 * Menangani permintaan analisis keluhan kesehatan
 */

const axios = require('axios');

// Konfigurasi Groq API
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const MODEL_ID = 'llama-3.1-8b-instant'; // Model yang stabil dan cepat
const DEMO_MODE = process.env.DEMO_MODE === 'true'; // Mode demo untuk testing

/**
 * Fungsi untuk menganalisis keluhan kesehatan menggunakan Groq API
 * @param {string} keluhan - Deskripsi keluhan pasien
 * @returns {Promise<string>} - Hasil analisis dari Groq
 */
async function analyzeHealthComplaint(keluhan) {
  try {
    // Validasi input
    if (!keluhan || keluhan.trim().length === 0) {
      throw new Error('Keluhan tidak boleh kosong');
    }

    if (keluhan.length > 2000) {
      throw new Error('Keluhan maksimal 2000 karakter');
    }

    // Jika mode demo, return mock response
    if (DEMO_MODE) {
      console.log('🧪 Demo Mode aktif - Menggunakan mock response');
      return generateMockAnalysis(keluhan);
    }

    // Sistem prompt untuk AI
    const systemPrompt = `Kamu adalah asisten informasi kesehatan mahasiswa kos yang berpengalaman dan profesional.
Tugasmu adalah menganalisis keluhan kesehatan dan memberikan informasi edukatif.
PENTING: Kamu TIDAK memberikan diagnosis pasti, hanya analisis awal untuk edukasi.
Selalu ingatkan bahwa informasi ini bukan pengganti konsultasi dokter.
Gunakan bahasa Indonesia yang mudah dipahami mahasiswa dan berikan jawaban yang terstruktur.`;

    // User prompt dengan format yang diinginkan
    const userPrompt = `Analisis keluhan kesehatan berikut dan berikan jawaban dalam format yang sangat jelas dan terstruktur:

Keluhan: ${keluhan}

Berikan jawaban DENGAN TITIK PEMISAH yang jelas untuk setiap bagian (gunakan "---" sebagai pemisah):

1. RINGKASAN KELUHAN
   [Ringkas keluhan pasien dalam 1-2 kalimat]
---
2. KEMUNGKINAN PENYEBAB
   [Sebutkan 3-4 kemungkinan penyebab]
---
3. TINGKAT RISIKO
   [Berikan penilaian: RENDAH, SEDANG, atau TINGGI dengan penjelasan singkat]
---
4. SARAN PENANGANAN AWAL
   [Sebutkan 4-5 saran penanganan awal]
---
5. OBAT BEBAS YANG UMUM DIGUNAKAN
   [Sebutkan 2-3 obat yang bisa dibeli di apotek tanpa resep]
---
6. KAPAN HARUS KE DOKTER
   [Sebutkan kondisi yang memerlukan kunjungan ke dokter]
---
7. DISCLAIMER MEDIS
   [Berikan pernyataan bahwa ini hanya untuk edukasi dan bukan diagnosis dokter]

Pastikan setiap bagian dimulai dengan angka dan judul yang jelas.`;

    // Debug: Log API details
    console.log('📡 Groq API Request Details:');
    console.log('  URL:', GROQ_API_URL);
    console.log('  Model:', MODEL_ID);
    console.log('  API Key:', GROQ_API_KEY ? `${GROQ_API_KEY.substring(0, 10)}...` : 'NOT SET');

    // Membuat request ke Groq API
    const response = await axios.post(
      GROQ_API_URL,
      {
        model: MODEL_ID,
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: userPrompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1500
      },
      {
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    // Ekstrak hasil dari response
    if (response.data && response.data.choices && response.data.choices.length > 0) {
      const result = response.data.choices[0].message.content;
      return result;
    } else {
      throw new Error('Respons dari Groq API tidak valid');
    }

  } catch (error) {
    // Error handling dengan lebih detail
    if (error.response) {
      console.error('❌ Groq API Response Error:');
      console.error('  Status:', error.response.status);
      console.error('  Data:', JSON.stringify(error.response.data, null, 2));
      
      if (error.response.status === 400) {
        throw new Error(`Bad Request: ${JSON.stringify(error.response.data)}`);
      } else if (error.response.status === 401) {
        throw new Error('API Key Groq tidak valid atau sudah kadaluarsa');
      } else if (error.response.status === 429) {
        throw new Error('Terlalu banyak request. Silakan coba lagi dalam beberapa saat');
      } else {
        throw new Error(`API Error ${error.response.status}: ${error.response.statusText}`);
      }
    } else if (error.message.includes('Keluhan') || error.message.includes('maksimal')) {
      throw error;
    } else if (error.code === 'ECONNREFUSED') {
      throw new Error('Tidak bisa terhubung ke API Groq. Periksa koneksi internet Anda');
    } else {
      console.error('❌ Groq API Error:', error.message);
      throw new Error('Terjadi kesalahan saat menganalisis keluhan: ' + error.message);
    }
  }
}

/**
 * Fungsi untuk generate mock analysis (untuk demo mode)
 * Menghasilkan response yang realistis tanpa memerlukan API Key Groq
 * @param {string} keluhan - Deskripsi keluhan pasien
 * @returns {string} - Mock analisis yang terstruktur
 */
function generateMockAnalysis(keluhan) {
  // Deteksi keywords di keluhan untuk generate response yang relevan
  const keluhanLower = keluhan.toLowerCase();
  
  // Mock response berdasarkan keywords
  let analysis = '';
  
  if (keluhanLower.includes('kepala') || keluhanLower.includes('migrain')) {
    analysis = `1. RINGKASAN KELUHAN
Anda mengalami sakit kepala disertai dengan demam dan kelelahan. Gejala ini menunjukkan kemungkinan infeksi atau flu.
---
2. KEMUNGKINAN PENYEBAB
- Flu atau pilek (paling umum pada mahasiswa)
- Infeksi virus
- Stres dan kurang istirahat
- Dehidrasi akibat aktivitas berlebih
---
3. TINGKAT RISIKO
SEDANG - Demam 38°C masih dalam batas wajar untuk infeksi viral ringan. Perlu dimonitor setiap 6 jam.
---
4. SARAN PENANGANAN AWAL
- Istirahat minimal 7-8 jam setiap hari
- Minum air putih minimal 2-3 liter per hari
- Kompres air hangat di dahi untuk meredakan sakit kepala
- Hindari aktivitas berat minimal 3 hari
- Konsumsi makanan bergizi seperti kaldu ayam, buah-buahan
---
5. OBAT BEBAS YANG UMUM DIGUNAKAN
- Paracetamol 500mg (3x sehari saat perlu, maksimal 4 gram/hari)
- Ibuprofen 200mg (2-3x sehari saat perlu)
- Vitamin C untuk meningkatkan imunitas
---
6. KAPAN HARUS KE DOKTER
- Demam tidak turun setelah 3 hari minum obat
- Demam melebihi 39°C
- Sakit kepala sangat parah atau terdapat kaku leher
- Mengalami sesak napas atau nyeri dada
- Kondisi semakin memburuk
---
7. DISCLAIMER MEDIS
⚠️ PENTING: Analisis ini HANYA untuk edukasi awal dan BUKAN diagnosis dokter. Gejala Anda mungkin berbeda dari yang kami analisis. Jika gejala tidak membaik dalam 3 hari atau semakin parah, segera berkonsultasi dengan dokter profesional di klinik kesehatan kampus atau rumah sakit terdekat.`;
  } else if (keluhanLower.includes('perut') || keluhanLower.includes('diare') || keluhanLower.includes('mual')) {
    analysis = `1. RINGKASAN KELUHAN
Anda mengalami gangguan pada sistem pencernaan yang ditandai dengan mual dan kemungkinan perut tidak nyaman.
---
2. KEMUNGKINAN PENYEBAB
- Infeksi gastroenteritis (keracunan makanan)
- Stres dan kecemasan
- Pola makan tidak teratur
- Kurang minum air putih
---
3. TINGKAT RISIKO
SEDANG - Jika disertai diare dan mual, perlu monitor cairan tubuh untuk mencegah dehidrasi.
---
4. SARAN PENANGANAN AWAL
- Istirahat di tempat tidur
- Minum air putih atau elektrolit (oralit) sedikit-sedikit tapi sering
- Makan makanan ringan seperti nasi putih, roti, atau pisang
- Hindari makanan pedas, berminyak, dan sulit dicerna
- Pertahankan kebersihan pribadi dan lingkungan
---
5. OBAT BEBAS YANG UMUM DIGUNAKAN
- Bismuth subsalicylate (Norit) untuk diare
- Mebendazol jika dicurigai cacingan
- Oralit untuk rehidrasi
---
6. KAPAN HARUS KE DOKTER
- Diare tidak berhenti setelah 2 hari
- Terdapat darah dalam tinja
- Mengalami dehidrasi parah (pusing, mulut kering, jarang buang air kecil)
- Mual dan muntah terus-menerus
---
7. DISCLAIMER MEDIS
⚠️ PENTING: Informasi ini hanya untuk edukasi dan bukan pengganti konsultasi dokter. Segera ke dokter jika gejala berlangsung lebih dari 2 hari atau kondisi memburuk.`;
  } else {
    analysis = `1. RINGKASAN KELUHAN
Anda mengalami keluhan kesehatan yang perlu perhatian lebih lanjut untuk diagnosis yang akurat.
---
2. KEMUNGKINAN PENYEBAB
- Berbagai faktor internal dan eksternal bisa menjadi penyebab
- Diperlukan pemeriksaan lebih lanjut oleh profesional medis
- Riwayat kesehatan keluarga juga berpengaruh
- Gaya hidup dan pola istirahat perlu dievaluasi
---
3. TINGKAT RISIKO
SEDANG - Sebaiknya konsultasikan dengan dokter untuk diagnosis yang lebih pasti.
---
4. SARAN PENANGANAN AWAL
- Catat kapan gejala mulai muncul dan seberapa sering
- Amati faktor pemicu (makanan, stress, aktivitas)
- Istirahat cukup dan konsumsi nutrisi seimbang
- Hindari self-medication tanpa konsultasi dokter
- Pantau perkembangan gejala setiap hari
---
5. OBAT BEBAS YANG UMUM DIGUNAKAN
- Sebaiknya konsultasi dokter terlebih dahulu sebelum mengonsumsi obat
- Jangan sembarangan menggunakan obat dari teman
- Baca aturan pakai dengan teliti
---
6. KAPAN HARUS KE DOKTER
- Jika gejala berlangsung lebih dari 3 hari
- Jika gejala memburuk
- Jika mengganggu aktivitas sehari-hari
- Untuk diagnosis yang akurat dan penanganan yang tepat
---
7. DISCLAIMER MEDIS
⚠️ PENTING: Analisis ini hanya untuk edukasi awal saja dan BUKAN diagnosis medis. Anda sangat disarankan untuk berkonsultasi dengan dokter profesional untuk mendapatkan diagnosis yang akurat dan penanganan yang sesuai dengan kondisi Anda. Jangan mengabaikan keluhan kesehatan Anda.`;
  }
  
  return analysis;
}

// Export fungsi
module.exports = {
  analyzeHealthComplaint
};
