/**
 * server.js
 * File utama server Express untuk aplikasi Kos-Sickness
 * Menangani konfigurasi server, middleware, dan routing
 */

require('dotenv').config(); // Load environment variables
const express = require('express');
const path = require('path');

// Import routes
const analyzeRoute = require('./routes/analyze');

// Inisialisasi Express app
const app = express();
const PORT = process.env.PORT || 3000;

/**
 * MIDDLEWARE CONFIGURATION
 * Konfigurasi middleware untuk parsing data dan serving static files
 */

// Middleware untuk parsing JSON
app.use(express.json({ limit: '1mb' }));

// Middleware untuk parsing URL-encoded data
app.use(express.urlencoded({ limit: '1mb', extended: true }));

// Middleware untuk serving static files (HTML, CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

/**
 * CORS HEADERS
 * Menambahkan headers untuk CORS (Cross-Origin Resource Sharing)
 */
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
});

/**
 * ROUTES
 * Mendefinisikan semua route aplikasi
 */

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Kos-Sickness server is running',
    timestamp: new Date().toISOString()
  });
});

// Route untuk analisis keluhan kesehatan
app.use('/api/analyze', analyzeRoute);

// Route untuk serving index.html (default route)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route untuk semua halaman lain (fallback ke index.html untuk SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

/**
 * ERROR HANDLING
 * Middleware untuk menangani error global
 */
app.use((err, req, res, next) => {
  console.error('Global Error Handler:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Terjadi kesalahan server'
  });
});

/**
 * SERVER STARTUP
 * Memulai server pada port yang ditentukan
 */
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   🏥 KOS-SICKNESS SERVER               ║
║   AI Health Consultation for Students   ║
╚════════════════════════════════════════╝

✅ Server running on: http://localhost:${PORT}
📡 Environment: ${process.env.NODE_ENV || 'development'}
🔑 API Key configured: ${process.env.GROQ_API_KEY ? 'Yes' : 'No'}

💡 Endpoints:
   - GET  /api/health        - Check server status
   - POST /api/analyze       - Analyze health complaint

🌐 Frontend: http://localhost:${PORT}/

Press CTRL+C to stop the server
  `);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n⛔ Server shutting down...');
  process.exit(0);
});

module.exports = app;
