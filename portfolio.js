const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const mobileMenu = document.querySelector('.mobile-nav');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

function syncTheme() {
  const light = root.dataset.appearance === 'light';
  const label = light ? 'Switch to dark mode' : 'Switch to light mode';
  themeToggle.setAttribute('aria-label', label);
  themeToggle.title = label;
  document.querySelector('meta[name="theme-color"]').content = light ? '#F8F6FC' : '#100E19';
}

themeToggle.addEventListener('click', () => {
  const choice = root.dataset.appearance === 'light' ? 'dark' : 'light';
  root.dataset.appearance = choice;
  try {
    localStorage.setItem('varsha-appearance', choice);
  } catch {
    // The preference is still applied for this page.
  }
  syncTheme();
});

addEventListener('pageshow', () => {
  try {
    const saved = localStorage.getItem('varsha-appearance');
    if (saved === 'light' || saved === 'dark') root.dataset.appearance = saved;
  } catch {
    // Keep the active theme when storage is unavailable.
  }
  syncTheme();
});
syncTheme();
themeToggle.hidden = false;

mobileMenu.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !mobileMenu.open) return;
  event.preventDefault();
  mobileMenu.open = false;
  mobileMenu.querySelector('summary').focus();
});

document.addEventListener('pointerdown', event => {
  if (mobileMenu.open && !mobileMenu.contains(event.target)) mobileMenu.open = false;
});

const mesh = document.querySelector('.hero-mesh');
const progressBar = document.querySelector('.progress');
let frame = 0;

function updateScroll() {
  frame = 0;
  const distance = root.scrollHeight - innerHeight;
  const progress = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
  progressBar.style.setProperty('--progress', progress);
  mesh?.style.setProperty('--parallax', `${reducedMotion.matches ? 0 : Math.min(scrollY * .14, 78)}px`);
}

function scheduleScroll() {
  if (!frame) frame = requestAnimationFrame(updateScroll);
}

addEventListener('scroll', scheduleScroll, { passive: true });
addEventListener('resize', scheduleScroll);
addEventListener('pageshow', scheduleScroll);
reducedMotion.addEventListener('change', scheduleScroll);
scheduleScroll();

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!reducedMotion.matches) entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}

document.querySelectorAll('.magnetic').forEach(button => {
  button.addEventListener('pointermove', event => {
    if (!finePointer.matches || reducedMotion.matches || event.pointerType !== 'mouse') return;
    const box = button.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - .5;
    const y = (event.clientY - box.top) / box.height - .5;
    button.style.setProperty('--mx', `${x * 8}px`);
    button.style.setProperty('--my', `${y * 8}px`);
  }, { passive: true });

  function reset() {
    button.style.removeProperty('--mx');
    button.style.removeProperty('--my');
  }
  button.addEventListener('pointerleave', reset);
  finePointer.addEventListener('change', reset);
  reducedMotion.addEventListener('change', reset);
});
