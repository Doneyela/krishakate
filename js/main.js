// Main gallery/modal script with ZOOM SUPPORT
document.addEventListener('DOMContentLoaded', function () {

  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  const btnClose = document.getElementById('modal-close');
  const btnPrev = document.getElementById('modal-prev');
  const btnNext = document.getElementById('modal-next');

  const zoomInBtn = document.getElementById('zoom-in');
  const zoomOutBtn = document.getElementById('zoom-out');
  const zoomResetBtn = document.getElementById('zoom-reset');

  let currentGroup = [];
  let currentIndex = 0;

  // Zoom state
  let scale = 1;
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let translateX = 0;
  let translateY = 0;

  function applyTransform(){
    modalImg.style.transform =
      `translate(${translateX}px, ${translateY}px) scale(${scale})`;
  }

  function resetZoom(){
    scale = 1;
    translateX = 0;
    translateY = 0;
    applyTransform();
  }

  function openModal(groupArray, index) {
    currentGroup = groupArray;
    currentIndex = index;

    resetZoom();

    const item = currentGroup[currentIndex];
    modalImg.src = item.src;
    modalImg.alt = item.alt || '';

    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    modalImg.src = '';
  }

  function showPrev() {
    if (currentGroup.length <= 1) return;
    currentIndex = (currentIndex - 1 + currentGroup.length) % currentGroup.length;
    openModal(currentGroup, currentIndex);
  }

  function showNext() {
    if (currentGroup.length <= 1) return;
    currentIndex = (currentIndex + 1) % currentGroup.length;
    openModal(currentGroup, currentIndex);
  }

  // Group images by thumbs container
  document.querySelectorAll('.thumbs').forEach(group => {
    const images = Array.from(group.querySelectorAll('img'));
    images.forEach((img, index) => {
      img.addEventListener('click', () => {
        const groupArray = images.map(i => ({
          src: i.src,
          alt: i.alt
        }));
        openModal(groupArray, index);
      });
    });
  });

  // Modal controls
  btnClose && btnClose.addEventListener('click', closeModal);
  btnPrev && btnPrev.addEventListener('click', showPrev);
  btnNext && btnNext.addEventListener('click', showNext);

  // Zoom buttons
  zoomInBtn && zoomInBtn.addEventListener('click', () => {
    scale += 0.15;
    applyTransform();
  });

  zoomOutBtn && zoomOutBtn.addEventListener('click', () => {
    scale = Math.max(0.5, scale - 0.15);
    applyTransform();
  });

  zoomResetBtn && zoomResetBtn.addEventListener('click', resetZoom);

  // Mouse wheel zoom
  modalImg.addEventListener('wheel', e => {
    e.preventDefault();
    scale += e.deltaY < 0 ? 0.1 : -0.1;
    scale = Math.min(Math.max(0.5, scale), 3);
    applyTransform();
  });

  // Drag to move
  modalImg.addEventListener('mousedown', e => {
    isDragging = true;
    startX = e.clientX - translateX;
    startY = e.clientY - translateY;
  });

  document.addEventListener('mousemove', e => {
    if (!isDragging) return;
    translateX = e.clientX - startX;
    translateY = e.clientY - startY;
    applyTransform();
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Close when clicking outside image
  modal && modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });

});
