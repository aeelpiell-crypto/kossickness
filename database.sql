-- ============================================
-- DATABASE: kos_sickness
-- Aplikasi Konsultasi Kesehatan AI untuk Mahasiswa Kos
-- ============================================

-- Buat Database
CREATE DATABASE IF NOT EXISTS kos_sickness;
USE kos_sickness;

-- ============================================
-- Tabel: users
-- Menyimpan data pengguna aplikasi
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  phone VARCHAR(15),
  age INT,
  gender ENUM('male', 'female', 'other'),
  institution VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE,
  INDEX idx_email (email),
  INDEX idx_created_at (created_at)
);

-- ============================================
-- Tabel: consultations
-- Menyimpan riwayat konsultasi kesehatan
-- ============================================
CREATE TABLE IF NOT EXISTS consultations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  complaint TEXT NOT NULL,
  analysis_result LONGTEXT NOT NULL,
  risk_level ENUM('rendah', 'sedang', 'tinggi') NOT NULL,
  possible_causes JSON,
  treatment_suggestions JSON,
  medications JSON,
  doctor_visit_indicators JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_created_at (created_at),
  INDEX idx_risk_level (risk_level)
);

-- ============================================
-- Tabel: health_history
-- Menyimpan riwayat kesehatan pengguna
-- ============================================
CREATE TABLE IF NOT EXISTS health_history (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  consultation_id INT,
  symptoms VARCHAR(500) NOT NULL,
  duration_days INT,
  severity ENUM('mild', 'moderate', 'severe') NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (consultation_id) REFERENCES consultations(id) ON DELETE SET NULL,
  INDEX idx_user_id (user_id),
  INDEX idx_created_at (created_at)
);

-- ============================================
-- Tabel: medications
-- Daftar obat yang dapat direkomendasikan
-- ============================================
CREATE TABLE IF NOT EXISTS medications (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  generic_name VARCHAR(100),
  type VARCHAR(50),
  dosage VARCHAR(50),
  description TEXT,
  warning TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE,
  UNIQUE KEY idx_name (name)
);

-- ============================================
-- Tabel: symptoms_catalog
-- Katalog gejala kesehatan yang umum
-- ============================================
CREATE TABLE IF NOT EXISTS symptoms_catalog (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  severity_level VARCHAR(50),
  common_causes JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY idx_name (name)
);

-- ============================================
-- Tabel: feedback
-- Feedback dari pengguna tentang hasil analisis
-- ============================================
CREATE TABLE IF NOT EXISTS feedback (
  id INT PRIMARY KEY AUTO_INCREMENT,
  consultation_id INT NOT NULL,
  user_id INT NOT NULL,
  accuracy_rating INT COMMENT '1-5 rating',
  usefulness_rating INT COMMENT '1-5 rating',
  comments TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (consultation_id) REFERENCES consultations(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_consultation_id (consultation_id)
);

-- ============================================
-- Tabel: api_usage_logs
-- Log penggunaan API untuk monitoring
-- ============================================
CREATE TABLE IF NOT EXISTS api_usage_logs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  endpoint VARCHAR(100),
  method VARCHAR(10),
  status_code INT,
  response_time_ms INT,
  user_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_endpoint (endpoint),
  INDEX idx_created_at (created_at),
  INDEX idx_status_code (status_code)
);

-- ============================================
-- INSERT: Sample Medications
-- ============================================
INSERT INTO medications (name, generic_name, type, dosage, description, warning) VALUES
('Paracetamol', 'Paracetamol', 'Analgesik', '500mg', 'Untuk menurunkan demam dan meredakan nyeri', 'Jangan melebihi 4g per hari'),
('Ibuprofen', 'Ibuprofen', 'NSAID', '200mg', 'Untuk mengurangi peradangan dan nyeri', 'Hindari jika alergi atau memiliki gangguan lambung'),
('Vitamin C', 'Ascorbic Acid', 'Vitamin', '500mg', 'Untuk meningkatkan sistem imunitas', 'Aman dikonsumsi sesuai dosis'),
('Oralit', 'Oral Rehydration Solution', 'Elektrolit', 'Sachet', 'Untuk rehidrasi pada diare', 'Gunakan sesuai petunjuk kemasan');

-- ============================================
-- INSERT: Sample Symptoms
-- ============================================
INSERT INTO symptoms_catalog (name, description, severity_level, common_causes) VALUES
('Sakit Kepala', 'Nyeri di bagian kepala', 'moderate', '["flu", "stress", "dehydration", "migrain"]'),
('Demam', 'Peningkatan suhu tubuh di atas normal', 'moderate', '["infeksi", "flu", "pneumonia", "malaria"]'),
('Batuk', 'Refleks untuk membersihkan saluran pernapasan', 'moderate', '["flu", "pilek", "asma", "bronkitis"]'),
('Mual', 'Rasa ingin muntah', 'mild', '["keracunan makanan", "gastritis", "stress", "kehamilan"]'),
('Diare', 'Buang air besar dengan frekuensi tinggi', 'moderate', '["keracunan makanan", "infeksi", "alergi makanan"]'),
('Lemas', 'Kelelahan dan kurang energi', 'mild', '["kurang tidur", "anemia", "dehidrasi", "malnutrisi"]');

-- ============================================
-- Tabel untuk Analytics
-- ============================================
CREATE TABLE IF NOT EXISTS consultation_analytics (
  id INT PRIMARY KEY AUTO_INCREMENT,
  date DATE UNIQUE,
  total_consultations INT DEFAULT 0,
  total_users INT DEFAULT 0,
  avg_response_time_ms INT,
  top_symptom VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- CREATE INDEXES untuk performance
-- ============================================
CREATE INDEX idx_consultations_user_created ON consultations(user_id, created_at);
CREATE INDEX idx_health_history_user_created ON health_history(user_id, created_at);
CREATE INDEX idx_feedback_created ON feedback(created_at);
CREATE INDEX idx_api_logs_user_created ON api_usage_logs(user_id, created_at);

-- ============================================
-- Database Creation Complete
-- ============================================
-- Database berhasil dibuat dengan struktur lengkap
-- Siap untuk digunakan dengan backend aplikasi
