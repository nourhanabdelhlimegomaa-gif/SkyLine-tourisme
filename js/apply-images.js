/**
 * SkyLine Travel - تطبيق الصور (محلي + احتياطي)
 */
(function () {
  'use strict';

  function getImageUrl(key) {
    if (!key || !window.SKYLINE_IMAGES) return window.SKYLINE_IMAGES?.fallback || 'assets/images/fallback.jpg';
    return window.SKYLINE_IMAGES[key] || window.SKYLINE_IMAGES.fallback;
  }

  function resolveKey(img) {
    if (img.dataset.skylineImg) return img.dataset.skylineImg;
    const alt = img.getAttribute('alt')?.trim();
    if (alt && window.SKYLINE_IMG_MAP?.[alt]) return SKYLINE_IMG_MAP[alt];
    return null;
  }

  function enhanceImg(img) {
    if (!img || img.tagName !== 'IMG') return;

    const key = resolveKey(img);
    const url = key ? getImageUrl(key) : null;

    if (url && (!img.getAttribute('src') || img.getAttribute('src') === '' || img.src.includes('unsplash') || img.src.includes('pexels'))) {
      img.src = url;
    } else if (!img.getAttribute('src') || img.getAttribute('src') === '') {
      img.src = getImageUrl('fallback');
    }

    if (!img.loading) img.loading = 'lazy';
    img.decoding = 'async';

    if (!img.dataset.fallbackBound) {
      img.dataset.fallbackBound = '1';
      img.addEventListener('error', function handleImgError() {
        const fb = getImageUrl('fallback');
        if (this.src !== fb && !this.dataset.fallbackUsed) {
          this.dataset.fallbackUsed = '1';
          this.src = fb;
        }
      });
    }
  }

  function applyAllImages() {
    document.querySelectorAll('img').forEach(enhanceImg);
  }

  function init() {
    applyAllImages();
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.tagName === 'IMG') enhanceImg(node);
          node.querySelectorAll?.('img').forEach(enhanceImg);
        });
      });
    });
    if (document.body) observer.observe(document.body, { childList: true, subtree: true });
  }

  document.addEventListener('skyline:langChange', applyAllImages);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.SkylineApplyImages = { applyAllImages, enhanceImg, getImageUrl };
})();
