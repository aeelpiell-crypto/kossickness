/**
 * routes/analyze.js
 * Route untuk endpoint analisis keluhan kesehatan
 * Menerima POST request dengan keluhan dan mengembalikan analisis dari Groq
 */

const express = require('express');
const router = express.Router();
const groqService = require('../services/groqService');

/**
 * POST /api/analyze
 * Endpoint untuk menganalisis keluhan kesehatan
 * 
 * Body:
 * {
 *   "keluhan": "deskripsi keluhan pasien"
 * }
 * 
 * Response Success (200):
 * {
 *   "success": true,
 *   "data": "hasil analisis dari Groq"
 * }
 * 
 * Response Error:
 * {
 *   "success": false,
 *   "error": "pesan error"
 * }
 */
router.post('/', async (req, res) => {
  try {
    // Ekstrak keluhan dari request body
    const { keluhan } = req.body;

    // Validasi input di level route
    if (!keluhan) {
      return res.status(400).json({
        success: false,
        error: 'Keluhan tidak boleh kosong'
      });
    }

    if (typeof keluhan !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Keluhan harus berupa teks'
      });
    }

    if (keluhan.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Keluhan tidak boleh hanya spasi'
      });
    }

    if (keluhan.length > 2000) {
      return res.status(400).json({
        success: false,
        error: 'Keluhan maksimal 2000 karakter'
      });
    }

    // Panggil service untuk analisis
    const analisis = await groqService.analyzeHealthComplaint(keluhan);

    // Kembalikan hasil analisis
    return res.status(200).json({
      success: true,
      data: analisis
    });

  } catch (error) {
    // Error handling
    console.error('Error in analyze route:', error);

    // Tentukan status code berdasarkan jenis error
    let statusCode = 500;
    let errorMessage = error.message || 'Terjadi kesalahan saat menganalisis keluhan';

    if (error.message.includes('API Key') || error.message.includes('tidak valid')) {
      statusCode = 401;
    } else if (error.message.includes('Terlalu banyak request')) {
      statusCode = 429;
    } else if (error.message.includes('tidak boleh kosong') || error.message.includes('maksimal')) {
      statusCode = 400;
    }

    return res.status(statusCode).json({
      success: false,
      error: errorMessage
    });
  }
});

module.exports = router;
