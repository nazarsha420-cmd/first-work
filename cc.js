const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextBtn = document.querySelector('.carousel-btn.next');
const prevBtn = document.querySelector('.carousel-btn.prev');
const dotsContainer = document.querySelector('.carousel-dots');

let currentIndex = 0;
let slideInterval;
let startX = 0;
let isDragging = false;

function updateSlidePosition() {
  const slideWidth = slides[0].getBoundingClientRect().width;
  track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
  updateDots();
}

function updateDots() {
  dotsContainer.innerHTML = '';
  slides.forEach((_, idx) => {
    const dot = document.createElement('div');
    if (idx === currentIndex) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentIndex = idx;
      updateSlidePosition();
      resetAutoplay();
    });
    dotsContainer.appendChild(dot);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlidePosition();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlidePosition();
}

function startAutoplay() {
  slideInterval = setInterval(nextSlide, 5000);
}

function stopAutoplay() {
  clearInterval(slideInterval);
}

function resetAutoplay() {
  stopAutoplay();
  startAutoplay();
}

// Event Listeners
nextBtn.addEventListener('click', () => {
  nextSlide();
  resetAutoplay();
});

prevBtn.addEventListener('click', () => {
  prevSlide();
  resetAutoplay();
});

// Swipe Support
track.addEventListener('touchstart', e => {
  startX = e.touches[0].clientX;
  isDragging = true;
  stopAutoplay();
});

track.addEventListener('touchmove', e => {
  if (!isDragging) return;
  const moveX = e.touches[0].clientX;
  const diff = moveX - startX;

  if (Math.abs(diff) > 50) {
    if (diff > 0) {
      prevSlide();
    } else {
      nextSlide();
    }
    isDragging = false;
    resetAutoplay();
  }
});

track.addEventListener('touchend', () => {
  isDragging = false;
});

updateSlidePosition();
startAutoplay();
window.addEventListener('resize', updateSlidePosition);
