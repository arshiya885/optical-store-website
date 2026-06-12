/* Arshique Luxe Vision — shared header/footer + interactions */

const NAV = [
  { href: 'index.html', label: 'Home' },
  { href: 'products.html', label: 'Products' },
  { href: 'about.html', label: 'About' },
  { href: 'reviews.html', label: 'Reviews' },
  { href: 'contact.html', label: 'Contact' },
];

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com/arsh123_af', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/public-profile/settings', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>' },
  { label: 'Email', href: 'mailto:arshiyafatima8897@gmail.com', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>' },
];

function renderHeader(current) {
  const navHtml = NAV.slice(1).map(n =>
    `<a href="${n.href}" class="${current===n.href?'active':''}">${n.label}</a>`
  ).join('');
  const mobileHtml = NAV.map(n =>
    `<a href="${n.href}" class="${current===n.href?'active':''}">${n.label}</a>`
  ).join('');

  return `
  <div class="topbar">
    <div class="container">
      <p>Free eye exam with every frame purchase · Lenses ready in 24 hours</p>
      <div class="meta">
        <a href="tel:+918897909991">+91 88979 09991</a>
        <span>Lingampally, Hyderabad</span>
      </div>
    </div>
  </div>
  <header class="site-header">
    <div class="container">
      <a href="index.html" class="logo" aria-label="Arshique Luxe Vision">
        <img src="assets/logo-arshique.png" alt="Arshique Luxe Vision">
      </a>
      <nav class="nav">${navHtml}</nav>
      <div style="display:flex; gap:.5rem; align-items:center;">
        <a href="contact.html" class="cta-pill">Book exam</a>
        <button class="menu-btn" id="menuBtn" aria-label="Open menu">☰</button>
      </div>
    </div>
    <div class="mobile-nav" id="mobileNav">${mobileHtml}</div>
  </header>`;
}

function renderFooter() {
  const exploreHtml = NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('');
  const socialsHtml = SOCIALS.map(s =>
    `<a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}">${s.icon}</a>`
  ).join('');

  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="logo"><img src="assets/logo-arshique.png" alt="Arshique Luxe Vision"></div>
          <p class="tag">Independent opticians serving Lingampally for over a decade. Premium frames, precision lenses, and warm, unhurried care.</p>
          <div class="socials">${socialsHtml}</div>
        </div>
        <div class="foot-col">
          <h5>Explore</h5>
          <ul>${exploreHtml}</ul>
        </div>
        <div class="foot-col">
          <h5>Visit</h5>
          <ul>
            <li>Taranagar, Lingampally</li>
            <li>Hyderabad, Telangana</li>
            <li><a href="tel:+918897909991">+91 88979 09991</a></li>
            <li><a href="mailto:arshiyafatima8897@gmail.com">arshiyafatima8897@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div class="copyright">
        <p>© 2026 Arshique Luxe Vision — All rights reserved.</p>
        <div style="display:flex; gap:1.5rem;">
          <a href="about.html">About</a>
          <a href="contact.html">Contact</a>
        </div>
      </div>
    </div>
  </footer>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const current = (location.pathname.split('/').pop() || 'index.html');
  const headerEl = document.getElementById('site-header');
  const footerEl = document.getElementById('site-footer');
  if (headerEl) headerEl.innerHTML = renderHeader(current);
  if (footerEl) footerEl.innerHTML = renderFooter();

  const btn = document.getElementById('menuBtn');
  const mob = document.getElementById('mobileNav');
  if (btn && mob) btn.addEventListener('click', () => mob.classList.toggle('open'));

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! We will reach out within one business day.');
      form.reset();
    });
  }
});
