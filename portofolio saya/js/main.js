'use strict';

const portfolioData = {
  projects: [
    { number: '01', type: 'Proyek 01', title: 'Sistem Tandon Air Pintar', description: 'Sistem ini dirancang untuk membantu pemantauan tandon di hunian bersama, mengurangi risiko air meluap, dan mendukung penghematan air maupun listrik.', image: 'assets/images/tandon.png', demo: 'https://drive.google.com/drive/folders/1vhpVrGhyZjbA8m7R_Bnqc0nDmK-g7bE0?usp=drive_link', source: 'https://colab.research.google.com/drive/1W-stlbbvij2sS-LjVwu3eY5cDr4l9eog?usp=sharing' },
    { number: '02', type: 'Proyek 02', title: 'Pengalamatan IP', image: 'assets/images/topologi.png', description: 'Latihan pengalamatan IP untuk memahami konfigurasi jaringan dan memeriksa konektivitas saat mengakses situs web.', demo: 'https://drive.google.com/drive/folders/1E1H0yVg4U0TcsezJj4KgJjBlptFYOl_u?usp=drive_link', source: 'https://drive.google.com/file/d/1ja4DmX8tv70dkvnrKxEcnG8HhdEfng51/view?usp=drive_link' },
    { number: '03', type: 'Proyek 03', title: 'Analisis Data Produk dengan Himpunan', description: 'Menerapkan operasi himpunan, prinsip inklusi-eksklusi, dan himpunan kuasa pada data menu serta produk belanja harian melalui perhitungan manual dan program Python.', image: 'assets/images/himpunan.png', demo: 'https://drive.google.com/file/d/1IbXn25MxB237yXkRQYSR51gLbvb0FfRJ/view?usp=sharing', source: 'https://drive.google.com/file/d/1K1HXKATCGTF4lidYZ_-jDBla6KOxy5UM/view?usp=drive_link' }
  ],
  roles: ['Pengembangan Web', 'Jaringan Komputer', 'Administrasi Sistem'],
  typingDelay: 95
};

function createProjectCard(project) {
  const article = document.createElement('article');
  article.className = 'project-card reveal';
  const meta = document.createElement('div');
  meta.className = 'project-card__meta';
  const number = document.createElement('span');
  number.textContent = project.number;
  const type = document.createElement('span');
  type.textContent = project.type;
  meta.append(number, type);
  if (project.image) {
    const preview = document.createElement('img');
    preview.className = 'project-card__preview';
    preview.src = project.image;
    preview.alt = `Ilustrasi ${project.title}`;
    preview.loading = 'lazy';
    article.append(meta, preview);
  } else {
    article.append(meta);
  }
  const body = document.createElement('div');
  body.className = 'project-card__body';
  const title = document.createElement('h3');
  title.textContent = project.title;
  const description = document.createElement('p');
  description.textContent = project.description;
  const links = document.createElement('div');
  links.className = 'project-card__links';
  for (const [label, href] of [['Demo', project.demo], ['Source code', project.source]]) {
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = `${label} ↗`;
    links.append(link);
  }
  body.append(title, description, links);
  article.append(body);
  return article;
}

const projectGrid = document.querySelector('#project-grid');
if (projectGrid) portfolioData.projects.forEach((project) => projectGrid.append(createProjectCard(project)));

const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const storedTheme = (() => {
  try { return localStorage.getItem('portfolio-theme'); }
  catch (error) { return null; }
})();
if (storedTheme === 'dark' || storedTheme === 'light') root.dataset.theme = storedTheme;
if (themeButton) themeButton.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = nextTheme;
  themeButton.setAttribute('aria-label', `Aktifkan tema ${nextTheme === 'dark' ? 'terang' : 'gelap'}`);
  try { localStorage.setItem('portfolio-theme', nextTheme); }
  catch (error) { /* Tema tetap berfungsi selama halaman ini terbuka. */ }
});

const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('#nav-links');
if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    navLinks.classList.toggle('is-open', open);
  });
  navLinks.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      navLinks.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Buka menu');
    }
  });
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');
if (reducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
}

const typingNode = document.querySelector('.typing');
if (typingNode && !reducedMotion && portfolioData.roles.length > 1) {
  let roleIndex = 0;
  let letterIndex = portfolioData.roles[0].length;
  let deleting = true;
  const typeNextCharacter = () => {
    const role = portfolioData.roles[roleIndex];
    letterIndex += deleting ? -1 : 1;
    typingNode.textContent = role.slice(0, letterIndex);
    let delay = deleting ? 45 : portfolioData.typingDelay;
    if (letterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % portfolioData.roles.length;
      delay = 300;
    } else if (letterIndex === portfolioData.roles[roleIndex].length) {
      deleting = true;
      delay = 1500;
    }
    window.setTimeout(typeNextCharacter, delay);
  };
  window.setTimeout(typeNextCharacter, 1800);
}

const yearNode = document.querySelector('#year');
if (yearNode) yearNode.textContent = String(new Date().getFullYear());

const emailButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');
if (emailButton && copyStatus) emailButton.addEventListener('click', async () => {
  const email = emailButton.dataset.email || '';
  if (!email || email.includes('[GANTI')) {
    copyStatus.textContent = 'Alamat email belum dicantumkan pada informasi kontak.';
    return;
  }
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = 'Email berhasil disalin.';
  } catch (error) {
    copyStatus.textContent = 'Email tidak dapat disalin otomatis. Silakan salin: ' + email;
  }
});

const contactForm = document.querySelector('#contact-form');
let lastSubmissionAt = 0;
if (contactForm) {
  const statusNode = document.querySelector('#form-status');
  const fields = [
    { input: contactForm.elements.namedItem('name'), error: document.querySelector('#name-error'), validate: (value) => value.trim().length >= 2 && /^[\p{L}\p{M}\s.'-]+$/u.test(value.trim()), message: 'Masukkan nama dengan panjang 2 sampai 80 karakter.' },
    { input: contactForm.elements.namedItem('email'), error: document.querySelector('#email-error'), validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) && value.length <= 254, message: 'Masukkan alamat email yang valid.' },
    { input: contactForm.elements.namedItem('message'), error: document.querySelector('#message-error'), validate: (value) => value.trim().length >= 10 && value.trim().length <= 2000, message: 'Pesan harus berisi 10 sampai 2000 karakter.' }
  ];
  fields.forEach(({ input, error }) => {
    if (input && error) input.addEventListener('input', () => { error.textContent = ''; input.removeAttribute('aria-invalid'); });
  });
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!statusNode) return;
    const trap = contactForm.elements.namedItem('website');
    if (trap && trap.value) { statusNode.textContent = 'Pesan tidak dapat diproses.'; return; }
    let valid = true;
    fields.forEach(({ input, error, validate, message }) => {
      if (!input || !error) { valid = false; return; }
      const passes = validate(input.value);
      error.textContent = passes ? '' : message;
      input.toggleAttribute('aria-invalid', !passes);
      if (!passes) valid = false;
    });
    if (!valid) { statusNode.textContent = 'Mohon periksa kembali informasi pada kolom yang ditandai.'; return; }
    if (contactForm.action.includes('[GANTI_ID_FORM]')) {
      statusNode.textContent = 'Validasi berhasil. Formulir belum terhubung. Silakan hubungi saya melalui tautan kontak yang tersedia.';
      return;
    }
    if (Date.now() - lastSubmissionAt < 30000) { statusNode.textContent = 'Tunggu 30 detik sebelum mengirim pesan berikutnya.'; return; }
    statusNode.textContent = 'Mengirim pesan…';
    try {
      const response = await fetch(contactForm.action, { method: 'POST', body: new FormData(contactForm), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(`Layanan form merespons ${response.status}`);
      lastSubmissionAt = Date.now();
      contactForm.reset();
      statusNode.textContent = 'Pesan terkirim. Terima kasih sudah menghubungi!';
    } catch (error) {
      statusNode.textContent = 'Pesan belum berhasil dikirim. Silakan coba kembali atau hubungi saya melalui tautan sosial.';
    }
  });
}
