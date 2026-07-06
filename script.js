/* ============================================================
   Z_webby05 — script.js
   Fitur: Navbar scroll, hamburger menu, scroll reveal,
          active nav link, back-to-top, form handler
   ============================================================ */

/* ========== 1. NAVBAR: SCROLL EFFECT ========== */
// Tambah class 'scrolled' saat halaman di-scroll ke bawah
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });


/* ========== 2. HAMBURGER MENU (MOBILE) ========== */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Tutup menu saat salah satu link diklik
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Tutup menu saat klik di luar area navbar
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }
});


/* ========== 3. ACTIVE NAV LINK (HIGHLIGHT SAAT SCROLL) ========== */
// Deteksi section yang sedang terlihat dan highlight menu yang sesuai
const sections    = document.querySelectorAll('section[id]');
const navLinkEls  = document.querySelectorAll('.nav-link');

function setActiveNavLink() {
  const scrollY = window.scrollY + 100; // offset navbar height

  sections.forEach(section => {
    const sectionTop    = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId     = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinkEls.forEach(link => {
        link.classList.remove('active');
        // Cocokkan href link dengan id section
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', setActiveNavLink, { passive: true });


/* ========== 4. SCROLL REVEAL ANIMATION ========== */
// Elemen dengan class 'reveal' akan muncul saat masuk viewport
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Stop observing setelah animasi muncul (hemat resource)
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,       // Muncul saat 12% elemen terlihat
    rootMargin: '0px 0px -40px 0px' // Sedikit offset bawah
  }
);

revealEls.forEach(el => revealObserver.observe(el));


/* ========== 5. BACK TO TOP BUTTON ========== */
const backToTopBtn = document.getElementById('backToTop');

function handleBackToTop() {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}

window.addEventListener('scroll', handleBackToTop, { passive: true });

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ========== 6. CONTACT FORM HANDLER ========== */
// Simulasi pengiriman pesan (redirect ke WhatsApp dengan pesan terisi)
const contactForm = document.getElementById('contactForm');
const formStatus  = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const layanan = document.getElementById('layanan').value;
  const message = document.getElementById('message').value.trim();

  // Validasi sederhana
  if (!name || !message) {
    formStatus.textContent = '⚠️ Nama dan pesan wajib diisi!';
    formStatus.className   = 'form-status error';
    return;
  }

  // Buat pesan WhatsApp otomatis dari form
  const layananMap = {
    'company_profile' : 'Company Profile',
    'katalog_produk'  : 'Katalog Produk',
    'landing_page'    : 'Landing Page',
    'toko_online'     : 'Toko Online',
    ''                : 'Belum dipilih'
  };

  const waMessage =
    `Halo Z_webby05! 👋\n\n` +
    `Nama    : ${name}\n` +
    `Email   : ${email || '-'}\n` +
    `Layanan : ${layananMap[layanan] || layanan}\n\n` +
    `Pesan:\n${message}`;

  const waUrl = `https://wa.me/6281249040161?text=${encodeURIComponent(waMessage)}`;

  // Tampilkan pesan sukses
  formStatus.textContent = '✅ Mengarahkan ke WhatsApp...';
  formStatus.className   = 'form-status success';

  // Buka WhatsApp setelah jeda singkat
  setTimeout(() => {
    window.open(waUrl, '_blank');
    contactForm.reset();
    setTimeout(() => {
      formStatus.textContent = '';
      formStatus.className   = 'form-status';
    }, 3000);
  }, 600);
});


/* ========== 7. SMOOTH SCROLL UNTUK ANCHOR LINKS ========== */
// Offset otomatis untuk navbar fixed
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const navbarHeight = navbar.offsetHeight;
    const targetPos    = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

    window.scrollTo({ top: targetPos, behavior: 'smooth' });
  });
});


/* ========== 8. ANIMASI ANGKA STATISTIK (COUNTER) ========== */
// Hitung naik angka statistik di hero saat pertama kali terlihat
function animateCounter(el, target, duration = 1500) {
  let start     = 0;
  const step    = target / (duration / 16); // ~60fps
  const timer   = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + '+';
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + '+';
    }
  }, 16);
}

// Ambil semua elemen stat-num dan ekstrak angka dari teks
const statNums = document.querySelectorAll('.stat-num');

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const rawVal = el.textContent.replace(/\D/g, ''); // ambil angka saja
        const target = parseInt(rawVal, 10);
        if (!isNaN(target)) animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

statNums.forEach(el => counterObserver.observe(el));


/* ========== 9. PORTFOLIO CARD: TILT EFFECT (OPSIONAL) ========== */
// Efek 3D tilt ringan saat hover kartu portfolio (desktop only)
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.portfolio-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -5;  // max ±5deg
      const rotateY = ((x - cx) / cx) *  5;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}


/* ========== 10. INISIALISASI SAAT HALAMAN LOAD ========== */
document.addEventListener('DOMContentLoaded', () => {
  handleNavbarScroll();   // cek scroll awal
  handleBackToTop();      // cek posisi awal
  setActiveNavLink();     // set active link awal

  // Semua hero fade-in elements sudah dianimasikan via CSS (animation-delay)
  console.log('%cZ_webby05 ✓ Siap!', 'color:#00d4ff; font-weight:bold; font-size:14px;');
});
