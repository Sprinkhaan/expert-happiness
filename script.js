(() => {
  const dialog = document.querySelector('.lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const image = dialog.querySelector('.lightbox-stage img');
  const caption = dialog.querySelector('.lightbox-caption');
  const count = dialog.querySelector('.lightbox-count');
  let photos = [];
  let index = 0;
  let opener;

  function updateCaption() {
    const label = photos[index].querySelector('img').alt;
    image.alt = label;
    caption.textContent = label;
    count.textContent = `${index + 1} / ${photos.length}`;
  }

  function showPhoto(position) {
    index = (position + photos.length) % photos.length;
    image.src = photos[index].href;
    updateCaption();
  }

  document.querySelectorAll('.gallery-grid').forEach((grid) => {
    const galleryPhotos = Array.from(grid.querySelectorAll('[data-photo]'));
    galleryPhotos.forEach((photo, position) => {
      photo.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        photos = galleryPhotos;
        opener = photo;
        showPhoto(position);
        dialog.showModal();
      });
    });
  });

  dialog.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => showPhoto(index + Number(button.dataset.step)));
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    opener?.focus();
  });
  document.addEventListener('site:languagechange', () => {
    if (dialog.open) updateCaption();
  });
})();
