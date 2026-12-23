/**
 * Скрипт интерактивной презентации для торговых агентов «РОБОСТОК»
 * Адаптация под все типы экранов: ПК, планшеты, смартфоны (Touch & Swipe)
 */

document.addEventListener('DOMContentLoaded', () => {
  let currentSlide = 0;
  const slides = document.querySelectorAll('.slide');
  const totalSlides = slides.length;
  const progressBar = document.getElementById('progressBar');
  const slideCounter = document.getElementById('slideCounter');
  const modalGrid = document.getElementById('modalGrid');
  const btnJump = document.getElementById('btnJump');
  const btnCloseModal = document.getElementById('btnCloseModal');
  const jumpCardsContainer = document.getElementById('jumpGridContainer');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnFullscreen = document.getElementById('btnFullscreen');
  const slidesCanvas = document.querySelector('.slides-canvas');

  // Initialize Jump Grid Cards
  if (jumpCardsContainer) {
    jumpCardsContainer.innerHTML = '';
    slides.forEach((slide, idx) => {
      const titleEl = slide.querySelector('.slide-title');
      const titleText = titleEl ? titleEl.textContent.trim() : `Слайд ${idx + 1}`;
      
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'jump-card';
      card.innerHTML = `<span class="jump-num">${idx + 1}</span><span>${titleText}</span>`;
      card.addEventListener('click', () => {
        goToSlide(idx);
        closeModal();
      });
      jumpCardsContainer.appendChild(card);
    });
  }

  function updateSlideState() {
    slides.forEach((s, idx) => {
      if (idx === currentSlide) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });

    // Reset scroll on slide change
    if (slidesCanvas) {
      slidesCanvas.scrollTop = 0;
    }

    const progressPct = ((currentSlide + 1) / totalSlides) * 100;
    if (progressBar) progressBar.style.width = `${progressPct}%`;
    if (slideCounter) slideCounter.textContent = `${(currentSlide + 1).toString().padStart(2, '0')} / ${totalSlides.toString().padStart(2, '0')}`;

    // Store state in sessionStorage
    try {
      sessionStorage.setItem('robostok_deck_slide', currentSlide);
    } catch(e) {}
  }

  function nextSlide() {
    if (currentSlide < totalSlides - 1) {
      currentSlide++;
      updateSlideState();
    }
  }

  function prevSlide() {
    if (currentSlide > 0) {
      currentSlide--;
      updateSlideState();
    }
  }

  function goToSlide(idx) {
    if (idx >= 0 && idx < totalSlides) {
      currentSlide = idx;
      updateSlideState();
    }
  }

  function openModal() {
    if (modalGrid) modalGrid.classList.add('open');
  }

  function closeModal() {
    if (modalGrid) modalGrid.classList.remove('open');
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(err => {
          console.warn(`Fullscreen error: ${err.message}`);
        });
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

  // Event Listeners
  if (btnNext) btnNext.addEventListener('click', nextSlide);
  if (btnPrev) btnPrev.addEventListener('click', prevSlide);
  if (btnJump) btnJump.addEventListener('click', openModal);
  if (btnCloseModal) btnCloseModal.addEventListener('click', closeModal);
  if (btnFullscreen) btnFullscreen.addEventListener('click', toggleFullscreen);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (modalGrid && modalGrid.classList.contains('open')) {
      if (e.key === 'Escape') closeModal();
      return;
    }

    // Пробел на кнопке нажимает кнопку, а не листает слайды
    if (e.key === ' ' && e.target.closest && e.target.closest('button, a')) return;

    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(totalSlides - 1);
    } else if (e.key === 'g' || e.key === 'G' || e.key === 'п' || e.key === 'П') {
      e.preventDefault();
      openModal();
    } else if (e.key === 'f' || e.key === 'F' || e.key === 'а' || e.key === 'А') {
      e.preventDefault();
      toggleFullscreen();
    }
  });

  // Touch Swipe Handling (Optimized for iOS / Android / Tablets)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;

  document.addEventListener('touchstart', (e) => {
    if (!e.changedTouches || e.changedTouches.length === 0) return;
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
    touchStartTime = Date.now();
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    if (!e.changedTouches || e.changedTouches.length === 0) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;
    const duration = Date.now() - touchStartTime;

    // Detect horizontal swipe if moved > 45px and mostly horizontal in under 800ms
    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY) * 1.4 && duration < 800) {
      if (diffX < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }, { passive: true });

  // Расчёт времени: та же формула, что на сайте. Ёмкость × 0,9 × 0,9 ÷ (нагрузка + 30 Вт)
  const calcItems = document.querySelectorAll('.calc-checkbox-item');
  const calcTotalWattsEl = document.getElementById('calcTotalWatts');
  const results = document.querySelectorAll('[data-wh]');

  function duration(h) {
    if (h < 1) return `${Math.floor(h * 60)}\u00a0мин`;
    if (h < 10) return `${(Math.floor(h * 10) / 10).toFixed(1).replace('.', ',').replace(',0', '')}\u00a0ч`;
    return `${Math.floor(h)}\u00a0ч`;
  }

  function calculateAutonomy() {
    let watts = 0;
    calcItems.forEach(item => {
      if (item.classList.contains('checked')) watts += parseInt(item.dataset.watts, 10) || 0;
    });
    if (calcTotalWattsEl) calcTotalWattsEl.textContent = `${watts}\u00a0Вт`;
    results.forEach(el => {
      el.textContent = !watts ? '—' : duration(el.dataset.wh * 0.81 / (watts + 30));
    });
  }

  calcItems.forEach(item => {
    item.addEventListener('click', () => {
      item.setAttribute('aria-pressed', String(item.classList.toggle('checked')));
      calculateAutonomy();
    });
  });

  // Restore previous slide if available
  try {
    const savedSlide = sessionStorage.getItem('robostok_deck_slide');
    if (savedSlide !== null) {
      const idx = parseInt(savedSlide, 10);
      if (!isNaN(idx) && idx >= 0 && idx < totalSlides) {
        currentSlide = idx;
      }
    }
  } catch(e) {}

  updateSlideState();
  calculateAutonomy();
});
