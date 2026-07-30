/* ── HAMBURGER MENU ── */
const toggle = document.getElementById('navToggle');
const links  = document.getElementById('navLinks');

toggle.addEventListener('click', () => {
  links.classList.toggle('open');
});

// Close on nav link click (mobile)
links.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => links.classList.remove('open'));
});

/* ── HERO NAME ANIMATION ── */
const name      = "Khairul Athallah";
const container = document.getElementById('heroName');

// Split into letters, preserve space
const fragment = document.createDocumentFragment();
name.split('').forEach((char, i) => {
  if (char === ' ') {
    const sp = document.createElement('span');
    sp.className = 'space';
    fragment.appendChild(sp);
  } else {
    const span = document.createElement('span');
    span.className = 'letter';
    span.textContent = char;
    // Stagger: start at 0.4s, each letter 0.045s apart
    const delay = 0.4 + i * 0.045;
    span.style.animation = `fadeUp 0.45s ${delay}s cubic-bezier(.22,.68,0,1.2) forwards`;
    fragment.appendChild(span);
  }
});

// Blinking cursor
const cursor = document.createElement('span');
cursor.className = 'hero-cursor';
fragment.appendChild(cursor);
container.appendChild(fragment);

// Fade out cursor after animation completes
const totalDuration = (0.4 + (name.length - 1) * 0.045 + 0.45 + 0.8) * 1000;
setTimeout(() => {
  cursor.style.animation  = 'none';
  cursor.style.opacity    = '0';
  cursor.style.transition = 'opacity 0.4s';
}, totalDuration);

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

/* ── ACTIVE NAV HIGHLIGHT ── */
const sections = document.querySelectorAll('section[id]');
const navAs    = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAs.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + entry.target.id
          ? 'var(--black)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));
