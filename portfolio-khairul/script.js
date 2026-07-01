/* ── HAMBURGER MENU ── */
const toggle = document.getElementById('navToggle');
const links  = document.getElementById('navLinks');

toggle.addEventListener('click', () => {
  links.classList.toggle('open');
});

links.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => links.classList.remove('open'));
});

/* ── HERO NAME ANIMATION ── */
const name      = "Khairul Athallah";
const container = document.getElementById('heroName');

const fragment = document.createDocumentFragment();
let letterIndex = 0;

// Wrap each WORD in its own span (white-space:nowrap via CSS)
// so line breaks only happen between words, never inside a word
name.split(' ').forEach((word, wIndex, arr) => {
  const wordSpan = document.createElement('span');
  wordSpan.className = 'word';

  word.split('').forEach((char) => {
    const span = document.createElement('span');
    span.className = 'letter';
    span.textContent = char;
    const delay = 0.4 + letterIndex * 0.045;
    span.style.animation = `fadeUp 0.45s ${delay}s cubic-bezier(.22,.68,0,1.2) forwards`;
    wordSpan.appendChild(span);
    letterIndex++;
  });

  fragment.appendChild(wordSpan);

  // Add space between words (not after last word)
  if (wIndex < arr.length - 1) {
    const sp = document.createElement('span');
    sp.className = 'space';
    fragment.appendChild(sp);
    letterIndex++;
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