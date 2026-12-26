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

  // Friendly Google Drive redirect assurance modal + direct native Google Drive app handoff
  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isIOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function buildDriveHref(folderId) {
    if (isAndroid) {
      return (
        `intent://drive.google.com/drive/folders/${folderId}` +
        `#Intent;scheme=https;action=android.intent.action.VIEW;` +
        `category=android.intent.category.BROWSABLE;` +
        `package=com.google.android.apps.docs;end`
      );
    }
    if (isIOS) {
      return `googledrive://drive.google.com/drive/folders/${folderId}`;
    }
    return `https://drive.google.com/drive/folders/${folderId}?usp=sharing`;
  }

  const modal = document.getElementById('drive-safe-modal');
  const modalGo = document.getElementById('drive-modal-go');
  const modalCopy = document.getElementById('drive-modal-copy');
  const modalCancel = document.getElementById('drive-modal-cancel');

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  if (modal && modalGo) {
    if (modalCancel) modalCancel.addEventListener('click', closeModal);
    if (modalCopy) {
      let copyResetTimer = null;
      const copyLabel = modalCopy.querySelector('span');
      modalCopy.addEventListener('click', async () => {
        const url = modalCopy.getAttribute('data-drive-copy');
        if (!url) return;
        await copyText(url, 'Vids.YI Drive link copied!');
        if (copyLabel) {
          copyLabel.textContent = 'Copied!';
          clearTimeout(copyResetTimer);
          copyResetTimer = setTimeout(() => {
            copyLabel.textContent = 'Copy Link';
          }, 1800);
        }
      });
    }
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    modalGo.addEventListener('click', () => {
      // Close modal cleanly right after the native link click triggers
      setTimeout(closeModal, 300);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  document.querySelectorAll('[data-drive-folder]').forEach((link) => {
    const folderId = link.getAttribute('data-drive-folder');
    if (!folderId) return;

    const webUrl = `https://drive.google.com/drive/folders/${folderId}?usp=sharing`;
    const targetHref = buildDriveHref(folderId);
    link.setAttribute('href', targetHref);
    if (isAndroid || isIOS) link.removeAttribute('target');

    if (modal && modalGo) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        modalGo.setAttribute('href', targetHref);
        if (modalCopy) modalCopy.setAttribute('data-drive-copy', webUrl);
        if (isAndroid || isIOS) {
          modalGo.removeAttribute('target');
        } else {
          modalGo.setAttribute('target', '_blank');
        }
        modal.hidden = false;
        modalGo.focus();
      });
    }
  });
})();
