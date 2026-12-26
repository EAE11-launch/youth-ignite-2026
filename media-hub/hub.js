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

  // Force Google Drive folders to open directly inside the native Google Drive app on mobile.
  // - Android: full ACTION_VIEW Intent targeting com.google.android.apps.docs (no web fallback override)
  // - iOS: valid RFC-3986 googledrive://drive.google.com/... direct href (no JS redirect/timeout overriding the app prompt)
  // - Desktop: keeps standard https://drive.google.com/... link in a new tab
  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isIOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  document.querySelectorAll('[data-drive-folder]').forEach((link) => {
    const folderId = link.getAttribute('data-drive-folder');
    if (!folderId) return;

    if (isAndroid) {
      const intentUrl =
        `intent://drive.google.com/drive/folders/${folderId}` +
        `#Intent;scheme=https;action=android.intent.action.VIEW;` +
        `category=android.intent.category.BROWSABLE;` +
        `package=com.google.android.apps.docs;end`;
      link.setAttribute('href', intentUrl);
      link.removeAttribute('target');
    } else if (isIOS) {
      const appUrl = `googledrive://drive.google.com/drive/folders/${folderId}`;
      link.setAttribute('href', appUrl);
      link.removeAttribute('target');
    }
  });
})();
