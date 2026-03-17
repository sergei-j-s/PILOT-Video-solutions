const DOT_ACTIVE = 'images/dot-active.svg';
const DOT_INACTIVE = 'images/dot-inactive.svg';

const track = document.getElementById('heroTrack');
const dots = document.querySelectorAll('.pag-dot');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const TOTAL = dots.length;
let current = 0;
let autoplayTimer = null;
let isDragging = false;
let dragStartX = 0;
let dragDelta = 0;
let videoPlaying = false;

function goTo(index) {
  current = (index + TOTAL) % TOTAL;
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((dot, i) => {
    dot.querySelector('img').src = i === current ? DOT_ACTIVE : DOT_INACTIVE;
  });
  document.dispatchEvent(new CustomEvent('heroSlideChanged'));
}

function startAutoplay() {
  if (videoPlaying) return;
  stopAutoplay();
  autoplayTimer = setInterval(() => goTo(current + 1), 5000);
}

function stopAutoplay() {
  clearInterval(autoplayTimer);
}

prevBtn.addEventListener('click', () => { goTo(current - 1); startAutoplay(); });
nextBtn.addEventListener('click', () => { goTo(current + 1); startAutoplay(); });

dots.forEach((dot) => {
  dot.addEventListener('click', () => { goTo(Number(dot.dataset.index)); startAutoplay(); });
});

track.addEventListener('pointerdown', (e) => {
  isDragging = true;
  dragStartX = e.clientX;
  dragDelta = 0;
  track.style.transition = 'none';
  stopAutoplay();
});

document.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  dragDelta = e.clientX - dragStartX;
  const offset = -(current * 100) + (dragDelta / track.parentElement.offsetWidth) * 100;
  track.style.transform = `translateX(${offset}%)`;
});

document.addEventListener('pointerup', () => {
  if (!isDragging) return;
  isDragging = false;
  track.style.transition = '';
  const threshold = track.parentElement.offsetWidth * 0.2;
  if (dragDelta < -threshold) {
    goTo(current + 1);
  } else if (dragDelta > threshold) {
    goTo(current - 1);
  } else {
    goTo(current);
  }
  startAutoplay();
});

track.addEventListener('mouseenter', stopAutoplay);
track.addEventListener('mouseleave', startAutoplay);

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') { goTo(current - 1); startAutoplay(); }
  if (e.key === 'ArrowRight') { goTo(current + 1); startAutoplay(); }
});

document.addEventListener('heroVideoStarted', () => {
  videoPlaying = true;
  stopAutoplay();
});

document.addEventListener('heroVideoStopped', () => {
  videoPlaying = false;
  startAutoplay();
});

startAutoplay();
