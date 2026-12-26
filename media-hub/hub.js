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

  // Open Google Drive folders directly in the native Google Drive app on Android & iOS
  // with automatic graceful fallback to the web link if the app isn't installed.
  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isIOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  document.querySelectorAll('[data-drive-folder]').forEach((link) => {
    const folderId = link.getAttribute('data-drive-folder');
    if (!folderId) return;

    const webUrl = `https://drive.google.com/drive/folders/${folderId}?usp=sharing`;

    if (isAndroid) {
      const fallback = encodeURIComponent(webUrl);
      const intentUrl =
        `intent://drive.google.com/drive/folders/${folderId}` +
        `#Intent;scheme=https;package=com.google.android.apps.docs;` +
        `S.browser_fallback_url=${fallback};end`;
      link.setAttribute('href', intentUrl);
      link.removeAttribute('target');
    } else if (isIOS) {
      const appUrl = `googledrive://https://drive.google.com/drive/folders/${folderId}`;
      link.removeAttribute('target');
      link.addEventListener('click', (e) => {
        e.preventDefault();
        let leftPage = false;
        const onLeave = () => {
          leftPage = true;
          clearTimeout(fallbackTimer);
          document.removeEventListener('visibilitychange', onVis);
          window.removeEventListener('pagehide', onLeave);
          window.removeEventListener('blur', onLeave);
        };
        const onVis = () => {
          if (document.hidden) onLeave();
        };
        document.addEventListener('visibilitychange', onVis);
        window.addEventListener('pagehide', onLeave);
        window.addEventListener('blur', onLeave);

        const fallbackTimer = setTimeout(() => {
          document.removeEventListener('visibilitychange', onVis);
          window.removeEventListener('pagehide', onLeave);
          window.removeEventListener('blur', onLeave);
          if (!leftPage && !document.hidden) {
            window.location.href = webUrl;
          }
        }, 1400);

        window.location.href = appUrl;
      });
    }
  });
})();
