/**
 * public/js/app.js
 * JavaScript utama untuk aplikasi Kos-Sickness
 * Menangani form submission, API calls, dan tampilan hasil
 */

// ============================================
// DOM ELEMENTS - Menyimpan referensi ke elemen HTML
// ============================================

const symptomForm = document.getElementById('symptomForm');
const symptomInput = document.getElementById('symptomInput');
const charCount = document.getElementById('charCount');
const analyzeBtn = document.getElementById('analyzeBtn');
const loadingState = document.getElementById('loadingState');
const resultSection = document.getElementById('resultSection');
const resultContent = document.getElementById('resultContent');
const errorSection = document.getElementById('errorSection');
const errorMessage = document.getElementById('errorMessage');

// Sidebar elements
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebarClose = document.getElementById('sidebarClose');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebarLinks = document.querySelectorAll('.sidebar-link');

// ============================================
// EVENT LISTENERS - Mendengarkan event dari user
// ============================================

/**
 * Sidebar toggle button click
 * Membuka/menutup sidebar saat tombol diklik
 */
sidebarToggle.addEventListener('click', toggleSidebar);

/**
 * Sidebar close button click
 * Menutup sidebar
 */
sidebarClose.addEventListener('click', closeSidebar);

/**
 * Sidebar overlay click
 * Menutup sidebar saat overlay diklik
 */
sidebarOverlay.addEventListener('click', closeSidebar);

/**
 * Sidebar links click
 * Menutup sidebar saat link diklik
 */
sidebarLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    // Update active state
    sidebarLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    
    // Close sidebar on mobile
    if (window.innerWidth < 768) {
      closeSidebar();
    }
  });
});

/**
 * Event listener untuk form submission
 * Dipicu ketika user mengklik tombol Analisis
 */
symptomForm.addEventListener('submit', handleFormSubmit);

/**
 * Event listener untuk menghitung karakter saat user mengetik
 * Menampilkan counter karakter real-time
 */
symptomInput.addEventListener('input', updateCharacterCount);

// ============================================
// FUNCTION: toggleSidebar
// Membuka/menutup sidebar saat toggle button diklik
// ============================================
function toggleSidebar() {
  sidebar.classList.toggle('active');
  sidebarOverlay.classList.toggle('active');
}

// ============================================
// FUNCTION: closeSidebar
// Menutup sidebar dan overlay
// ============================================
function closeSidebar() {
  sidebar.classList.remove('active');
  sidebarOverlay.classList.remove('active');
}

// ============================================
// FUNCTION: handleFormSubmit
// Menangani pengiriman form untuk analisis keluhan
// ============================================
async function handleFormSubmit(e) {
  e.preventDefault(); // Mencegah default form submission

  // Get nilai dari textarea
  const keluhan = symptomInput.value.trim();

  // Validasi input di level frontend
  if (!keluhan) {
    showError('Mohon jelaskan keluhan kesehatan Anda terlebih dahulu');
    return;
  }

  if (keluhan.length > 2000) {
    showError('Keluhan tidak boleh lebih dari 2000 karakter');
    return;
  }

  // Disable tombol dan tampilkan loading state
  disableForm();
  showLoadingState();
  hideError();
  hideResult();

  try {
    // Kirim request ke backend
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ keluhan })
    });

    // Parse response JSON
    const data = await response.json();

    // Handle response berdasarkan status code
    if (!response.ok) {
      throw new Error(data.error || 'Terjadi kesalahan saat menganalisis keluhan');
    }

    // Tampilkan hasil analisis
    displayResult(data.data);

  } catch (error) {
    // Tangkap dan tampilkan error
    console.error('Error:', error);
    showError(error.message || 'Terjadi kesalahan. Silakan coba lagi.');
  } finally {
    // Enable form dan sembunyikan loading state
    enableForm();
    hideLoadingState();
  }
}

// ============================================
// FUNCTION: updateCharacterCount
// Mengupdate counter karakter saat user mengetik
// ============================================
function updateCharacterCount() {
  const count = symptomInput.value.length;
  charCount.textContent = count;

  // Ubah warna counter jika mendekati batas
  if (count > 1800) {
    charCount.style.color = '#ef4444'; // Merah
  } else if (count > 1500) {
    charCount.style.color = '#f59e0b'; // Oranye
  } else {
    charCount.style.color = '#6b7280'; // Abu-abu
  }
}

// ============================================
// FUNCTION: displayResult
// Menampilkan hasil analisis dalam format yang rapi
// ============================================
function displayResult(analysis) {
  // Clear previous content
  resultContent.innerHTML = '';

  // Parse analisis berdasarkan separator "---"
  const sections = analysis.split('---').map(s => s.trim()).filter(s => s);

  // Iterasi setiap section dan buat elemen HTML
  sections.forEach((section, index) => {
    const lines = section.split('\n').filter(line => line.trim());
    if (lines.length === 0) return;

    // Ambil judul section (biasanya baris pertama dengan nomor)
    const titleLine = lines[0];
    const contentLines = lines.slice(1);

    // Create section container
    const sectionDiv = document.createElement('div');
    sectionDiv.className = 'analysis-section mb-4';

    // Tambahkan title dengan icon berdasarkan section number
    const title = document.createElement('h4');
    title.className = 'section-result-title';
    title.innerHTML = getIconForSection(index) + ' ' + escapeHtml(titleLine);
    sectionDiv.appendChild(title);

    // Tambahkan content
    contentLines.forEach(line => {
      const trimmedLine = line.trim();
      if (!trimmedLine) return;

      // Cek apakah line adalah list item (dimulai dengan -, *, atau angka.)
      if (trimmedLine.match(/^[\-\*\d+\.]/)) {
        // Hapus bullet point dan buat list item
        const itemText = trimmedLine.replace(/^[\-\*\d+\.]\s*/, '');
        const listItem = document.createElement('li');
        listItem.textContent = itemText;
        
        // Jika belum ada list, buat satu
        if (!sectionDiv.lastChild || sectionDiv.lastChild.tagName !== 'UL') {
          const ul = document.createElement('ul');
          sectionDiv.appendChild(ul);
        }
        sectionDiv.lastChild.appendChild(listItem);
      } else {
        // Buat paragraph biasa
        const p = document.createElement('p');
        p.textContent = trimmedLine;
        sectionDiv.appendChild(p);
      }
    });

    resultContent.appendChild(sectionDiv);
  });

  // Tampilkan result section
  showResult();
}

// ============================================
// FUNCTION: getIconForSection
// Mengembalikan icon berdasarkan nomor section
// ============================================
function getIconForSection(index) {
  const icons = [
    '<i class="bi bi-clipboard-check text-success"></i>', // Ringkasan
    '<i class="bi bi-search text-info"></i>', // Kemungkinan Penyebab
    '<i class="bi bi-exclamation-triangle text-warning"></i>', // Tingkat Risiko
    '<i class="bi bi-lightbulb text-primary"></i>', // Saran Penanganan
    '<i class="bi bi-capsule text-danger"></i>', // Obat Bebas
    '<i class="bi bi-hospital text-primary"></i>', // Kapan ke Dokter
    '<i class="bi bi-shield-exclamation text-danger"></i>' // Disclaimer
  ];

  return icons[index] || '<i class="bi bi-info-circle"></i>';
}

// ============================================
// FUNCTION: escapeHtml
// Mengamankan string dari XSS attack
// ============================================
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

// ============================================
// FUNCTION: showLoadingState
// Menampilkan loading spinner
// ============================================
function showLoadingState() {
  loadingState.style.display = 'block';
}

// ============================================
// FUNCTION: hideLoadingState
// Menyembunyikan loading spinner
// ============================================
function hideLoadingState() {
  loadingState.style.display = 'none';
}

// ============================================
// FUNCTION: showResult
// Menampilkan section hasil analisis
// ============================================
function showResult() {
  resultSection.style.display = 'block';
  // Scroll ke hasil
  resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// FUNCTION: hideResult
// Menyembunyikan section hasil analisis
// ============================================
function hideResult() {
  resultSection.style.display = 'none';
}

// ============================================
// FUNCTION: showError
// Menampilkan pesan error
// ============================================
function showError(message) {
  errorMessage.textContent = message;
  errorSection.style.display = 'block';
}

// ============================================
// FUNCTION: hideError
// Menyembunyikan pesan error
// ============================================
function hideError() {
  errorSection.style.display = 'none';
}

// ============================================
// FUNCTION: disableForm
// Menonaktifkan form saat loading
// ============================================
function disableForm() {
  symptomInput.disabled = true;
  analyzeBtn.disabled = true;
  analyzeBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sedang menganalisis...';
}

// ============================================
// FUNCTION: enableForm
// Mengaktifkan kembali form setelah loading selesai
// ============================================
function enableForm() {
  symptomInput.disabled = false;
  analyzeBtn.disabled = false;
  analyzeBtn.innerHTML = '<i class="bi bi-search"></i> Analisis Keluhan';
}

// ============================================
// INITIALIZATION - Inisialisasi aplikasi saat page load
// ============================================

/**
 * DOMContentLoaded event - Dipicu saat DOM selesai di-load
 * Fungsi ini menjalankan setup awal aplikasi
 */
document.addEventListener('DOMContentLoaded', function() {
  console.log('✅ Kos-Sickness aplikasi siap digunakan');
  
  // Focus ke textarea input
  symptomInput.focus();
  
  // Update karakter count saat page load
  updateCharacterCount();
});

// ============================================
// ADDITIONAL FEATURES
// ============================================

/**
 * Deteksi browser support untuk fitur-fitur tertentu
 */
function checkBrowserSupport() {
  // Check untuk Fetch API
  if (!window.fetch) {
    console.warn('⚠️ Browser Anda tidak support Fetch API. Beberapa fitur mungkin tidak bekerja.');
    return false;
  }
  return true;
}

// ============================================
// ERROR HANDLING
// ============================================

/**
 * Global error handler untuk unhandled promise rejections
 */
window.addEventListener('unhandledrejection', event => {
  console.error('Unhandled Promise Rejection:', event.reason);
});

/**
 * Global error handler untuk JavaScript errors
 */
window.addEventListener('error', event => {
  console.error('Global Error:', event.error);
});

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

/**
 * Keyboard shortcuts support
 * Ctrl/Cmd + Enter untuk submit form
 */
symptomInput.addEventListener('keydown', function(e) {
  // Ctrl + Enter atau Cmd + Enter untuk submit
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    symptomForm.dispatchEvent(new Event('submit'));
  }
});
