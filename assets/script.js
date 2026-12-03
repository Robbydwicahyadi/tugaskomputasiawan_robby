// Data Karya Mahasiswa (6 Proyek)
    const projectsData = [
      {
        id: 1,
        title: "Portal Akademik ST Bhinneka Mobile",
        category: "pemrograman",
        categoryLabel: "Pemrograman",
        bannerClass: "banner-pemrograman",
        shortDesc: "Aplikasi mobile kampus berbasis Flutter dengan Navigation Drawer, TabBar materi, dan pengingat deadline.",
        fullDesc: "Aplikasi mobile akademik yang dirancang menggunakan Flutter Material 3. Dilengkapi fitur Navigation Drawer (Home, Profile, Courses, Settings), TabBar interaktif, Bottom Sheet untuk unduh/bagikan materi, serta Banner notifikasi deadline tugas.",
        tech: "Flutter, Dart, Material Design 3"
      },
      {
        id: 2,
        title: "Website Portofolio & Katalog Interaktif",
        category: "web",
        categoryLabel: "Web",
        bannerClass: "banner-web",
        shortDesc: "Website responsif modern yang di-hosting di Vercel dengan fitur penyaringan kategori real-time.",
        fullDesc: "Website portofolio pribadi yang dibangun dari nol menggunakan HTML5, CSS3 Grid/Flexbox, dan JavaScript ES6. Terintegrasi dengan GitHub dan Vercel untuk deployment otomatis setiap kali ada pembaruan commit.",
        tech: "HTML5, CSS3, JavaScript, GitHub, Vercel"
      },
      {
        id: 3,
        title: "Redesign UI/UX Sistem Informasi Kampus",
        category: "desain",
        categoryLabel: "Desain",
        bannerClass: "banner-desain",
        shortDesc: "Perancangan ulang antarmuka dashboard mahasiswa agar lebih bersih, aksesibel, dan mobile-friendly.",
        fullDesc: "Studi kasus perancangan ulang tampilan LMS dan portal akademik kampus menggunakan pendekatan User-Centered Design. Menghasilkan design system lengkap meliputi palet warna, komponen kartu, dan prototipe interaktif.",
        tech: "Figma, UI/UX Research, Prototyping"
      },
      {
        id: 4,
        title: "Sistem Manajemen Inventaris Barang Lab",
        category: "pemrograman",
        categoryLabel: "Pemrograman",
        bannerClass: "banner-pemrograman",
        shortDesc: "Program pencatatan peminjaman perangkat laboratorium komputer lengkap dengan laporan otomatis.",
        fullDesc: "Aplikasi berbasis algoritma struktur data untuk mencatat stok perangkat keras laboratorium, validasi status peminjaman mahasiswa, serta rekapitulasi riwayat penggunaan alat praktikum.",
        tech: "Python, Struktur Data, JSON Storage"
      },
      {
        id: 5,
        title: "Landing Page UMKM Kuliner Medan",
        category: "web",
        categoryLabel: "Web",
        bannerClass: "banner-web",
        shortDesc: "Halaman promosi digital untuk produk kuliner lokal lengkap dengan katalog menu dan tombol pesan cepat.",
        fullDesc: "Website katalog produk UMKM yang mempermudah pelanggan melihat daftar menu makanan dan minuman berdasarkan kategori, lengkap dengan integrasi pemesanan langsung ke WhatsApp.",
        tech: "HTML5, CSS3, Vanilla JavaScript"
      },
      {
        id: 6,
        title: "Poster & Identitas Visual Seminar Teknologi",
        category: "desain",
        categoryLabel: "Desain",
        bannerClass: "banner-desain",
        shortDesc: "Desain materi publikasi acara seminar nasional informatika dengan gaya tipografi modern.",
        fullDesc: "Pembuatan paket identitas visual untuk kegiatan kemahasiswaan, mencakup desain poster utama, banner panggung, sertifikat digital, dan template konten media sosial.",
        tech: "Figma, Adobe Illustrator, Layouting"
      }
    ];

const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("projectModal");
const themeToggle = document.getElementById("themeToggle");
let currentFilter = "all";

    // Render Kartu Proyek
function renderProjects() {
      const keyword = searchInput.value.toLowerCase().trim();
      const filtered = projectsData.filter(item => {
        const matchCategory = currentFilter === "all" || item.category === currentFilter;
        const matchKeyword = item.title.toLowerCase().includes(keyword) || item.shortDesc.toLowerCase().includes(keyword);
        return matchCategory && matchKeyword;
      });

      if (filtered.length === 0) {
        projectsGrid.innerHTML = `<p style="color:var(--text-secondary);">Tidak ada karya yang sesuai dengan filter atau pencarian Anda.</p>`;
        return;
      }

      projectsGrid.innerHTML = filtered.map(project => `
        <article class="project-card">
          <div class="project-banner ${project.bannerClass}">
            <span class="cat-tag">${project.categoryLabel}</span>
            <strong style="font-size:1.05rem;">0${project.id}</strong>
          </div>
          <div class="project-body">
            <h3>${project.title}</h3>
            <p>${project.shortDesc}</p>
            <div class="project-footer">
              <span class="tech-stack">${project.tech.split(",")[0]}</span>
              <button class="detail-btn" type="button" data-project-id="${project.id}" aria-label="Lihat detail ${project.title}">Lihat Detail</button>
            </div>
          </div>
        </article>
      `).join("");
    }

// Event Filter Kategori
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    currentFilter = btn.dataset.filter;
    renderProjects();
  });
});

// Event Pencarian
searchInput.addEventListener("input", renderProjects);

// Modal Detail Proyek
function openProjectModal(id) {
      const item = projectsData.find(p => p.id === id);
      if (!item) return;
      document.getElementById("modalCategory").textContent = item.categoryLabel;
      document.getElementById("modalTitle").textContent = item.title;
      document.getElementById("modalDesc").textContent = item.fullDesc;
      document.getElementById("modalTech").textContent = item.tech;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      document.getElementById("closeModal").focus();
}

function closeProjectModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

projectsGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-project-id]");
  if (button) openProjectModal(Number(button.dataset.projectId));
});

document.getElementById("closeModal").addEventListener("click", closeProjectModal);
modal.addEventListener("click", e => {
  if (e.target === modal) closeProjectModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeProjectModal();
});

// Toggle Dark Mode
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") document.body.classList.add("dark-mode");

function updateThemeButton() {
  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "☀️ Mode Terang" : "🌙 Mode Gelap";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("portfolio-theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
  updateThemeButton();
});

updateThemeButton();
filterButtons.forEach(btn => btn.setAttribute("aria-pressed", String(btn.classList.contains("active"))));
modal.setAttribute("aria-hidden", "true");

// Inisialisasi awal
renderProjects();
  
