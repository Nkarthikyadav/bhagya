// ============ ENVELOPE OPEN ============
const envelopeScreen = document.getElementById('envelope-screen');
const sealBtn = document.getElementById('seal-btn');
const site = document.getElementById('site');

sealBtn.addEventListener('click', () => {
  envelopeScreen.classList.add('opening');
  setTimeout(() => {
    envelopeScreen.classList.add('hidden');
    site.hidden = false;
    startAmbientHearts();
    initReveal();
  }, 550);
}, { once: true });

// ============ QUOTE CAROUSEL ============
const quotes = Array.from(document.querySelectorAll('.quote'));
const dotsWrap = document.getElementById('quote-dots');
let quoteIndex = 0;
let quoteTimer = null;

quotes.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', `Show quote ${i + 1}`);
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => showQuote(i, true));
  dotsWrap.appendChild(dot);
});
const dots = Array.from(dotsWrap.children);

function showQuote(i, manual) {
  quotes[quoteIndex].classList.remove('active');
  dots[quoteIndex].classList.remove('active');
  quoteIndex = i;
  quotes[quoteIndex].classList.add('active');
  dots[quoteIndex].classList.add('active');
  if (manual) restartQuoteTimer();
}

function nextQuote() {
  showQuote((quoteIndex + 1) % quotes.length, false);
}

function restartQuoteTimer() {
  clearInterval(quoteTimer);
  quoteTimer = setInterval(nextQuote, 4200);
}
restartQuoteTimer();

// ============ SCROLL REVEAL ============
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(item => io.observe(item));
}

// ============ AMBIENT FLOATING HEARTS ============
function startAmbientHearts() {
  const ambient = document.getElementById('ambient');
  if (!ambient || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const symbols = ['\u2764', '\u2661', '\u2765'];
  setInterval(() => {
    if (document.hidden) return;
    const heart = document.createElement('span');
    heart.className = 'drift';
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.setProperty('--x-shift', (Math.random() * 80 - 40) + 'px');
    heart.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    const duration = 9 + Math.random() * 6;
    heart.style.animationDuration = duration + 's';
    ambient.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
  }, 900);
}

// ============ SURPRISE BUTTON ============
const surpriseBtn = document.getElementById('surprise-btn');
surpriseBtn.addEventListener('click', () => {
  burstHearts();
  surpriseBtn.textContent = 'i love you, bhagammmaaa';
  surpriseBtn.disabled = true;
});

function burstHearts() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;
  const count = 24;
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.textContent = '\u2764';
    heart.style.position = 'fixed';
    heart.style.left = '50%';
    heart.style.bottom = '10%';
    heart.style.fontSize = (1 + Math.random() * 1.4) + 'rem';
    heart.style.color = '#C9A15A';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '60';
    heart.style.transition = 'transform 1.4s cubic-bezier(.16,.8,.4,1), opacity 1.4s ease';
    document.body.appendChild(heart);

    const angle = (Math.random() * 140 - 70) * (Math.PI / 180);
    const distance = 120 + Math.random() * 220;
    const x = Math.sin(angle) * distance;
    const y = -Math.abs(Math.cos(angle) * distance) - 100;

    requestAnimationFrame(() => {
      heart.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 180 - 90}deg)`;
      heart.style.opacity = '0';
    });

    setTimeout(() => heart.remove(), 1500);
  }
}
