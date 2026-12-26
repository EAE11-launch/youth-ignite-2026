/* Youth Ignite 2026 Media Team Hub — Lightweight Copy Link Helper */
'use strict';

(function () {
  const toast = document.getElementById('copy-toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(label || 'Link copied!');
        return;
      }
    } catch {}
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(label || 'Link copied!');
    } catch {
      showToast('Could not copy link.');
    }
    document.body.removeChild(ta);
  }

  const copyHubBtn = document.getElementById('btn-copy-hub');
  if (copyHubBtn) {
    copyHubBtn.addEventListener('click', () => {
      copyText(window.location.href.split('#')[0], 'Media Team Hub link copied!');
    });
  }

  document.querySelectorAll('[data-copy-url]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const url = btn.getAttribute('data-copy-url');
      if (url) copyText(url, 'Link copied!');
    });
  });
})();
