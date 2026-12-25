const viewer = document.querySelector('#media-viewer');
const viewerBody = viewer.querySelector('.media-viewer-body');
const viewerTitle = viewer.querySelector('#media-viewer-title');
const isArabic = document.documentElement.lang === 'ar';
const zoomButton = viewer.querySelector('.media-viewer-zoom');
const downloadLink = viewer.querySelector('.media-viewer-download');
let viewerTrigger;

document.addEventListener('click', event => {
  const trigger = event.target.closest('button[data-media]');
  if (!trigger || viewer.open) return;
  const images = JSON.parse(trigger.dataset.media);
  viewerTrigger = trigger;
  viewerTitle.textContent = trigger.dataset.mediaTitle;
  viewer.dataset.kind = trigger.dataset.mediaKind;
  viewer.dataset.single = String(images.length === 1);
  downloadLink.hidden = !trigger.dataset.mediaDownload;
  if (trigger.dataset.mediaDownload) {
    downloadLink.href = trigger.dataset.mediaDownload;
    downloadLink.download = trigger.dataset.mediaDownload.split('/').pop();
  } else {
    downloadLink.removeAttribute('href');
  }
  viewer.classList.remove('is-zoomed');
  zoomButton.setAttribute('aria-pressed', 'false');
  viewerBody.replaceChildren();
  images.forEach((page, index) => {
    const figure = document.createElement('figure');
    figure.className = 'media-viewer-page';
    const img = document.createElement('img');
    img.width = page.width;
    img.height = page.height;
    img.alt = page.alt || `${trigger.dataset.mediaTitle}${images.length > 1 ? `, ${isArabic ? 'صفحة' : 'page'} ${index + 1}` : ''}`;
    img.addEventListener('error', () => {
      const message = document.createElement('p');
      message.className = 'media-viewer-error';
      message.setAttribute('role', 'status');
      message.textContent = isArabic ? 'تعذّر عرض الصورة. أغلق العرض وحاول مرة أخرى.' : 'The image could not load. Close the viewer and try again.';
      img.replaceWith(message);
    }, { once: true });
    img.src = page.src;
    figure.append(img);
    viewerBody.append(figure);
  });
  document.documentElement.classList.add('viewer-open');
  viewer.showModal();
  viewerBody.scrollTop = 0;
});

viewer.querySelector('.media-viewer-close').addEventListener('click', () => viewer.close());
zoomButton.addEventListener('click', () => {
  const zoomed = viewer.classList.toggle('is-zoomed');
  zoomButton.setAttribute('aria-pressed', String(zoomed));
  viewerBody.scrollTop = 0;
  viewerBody.scrollLeft = 0;
});
viewer.addEventListener('click', event => {
  if (event.target !== viewer) return;
  const bounds = viewer.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
});
viewer.addEventListener('close', () => {
  downloadLink.hidden = true;
  downloadLink.removeAttribute('href');
  document.documentElement.classList.remove('viewer-open');
  viewerBody.replaceChildren();
  if (viewerTrigger?.isConnected) viewerTrigger.focus({ preventScroll: true });
});
