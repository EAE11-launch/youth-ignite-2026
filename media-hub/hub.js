/* ==========================================================================
   YOUTH IGNITE 2026 — MEDIA TEAM COMMAND HUB INTERACTIVITY
   Subtle camp particles, scroll reveals, and 1-tap link copying
   ========================================================================== */

'use strict';

(function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Subtle Fire-Orange & Electric-Cyan Floating Particles */
  const canvas = document.getElementById('hub-particles');
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    const particles = [];
    const COUNT = 38;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn(initial) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isOrange = Math.random() < 0.52;
      return {
        x: isOrange ? Math.random() * (w * 0.58) : w * 0.42 + Math.random() * (w * 0.58),
        y: initial ? Math.random() * h : h + 15 + Math.random() * 40,
        r: 0.9 + Math.random() * 2.0,
        vy: -(0.11 + Math.random() * 0.3),
        vx: (Math.random() - 0.5) * 0.16,
        alpha: 0.13 + Math.random() * 0.36,
        phase: Math.random() * Math.PI * 2,
        color: isOrange ? '255, 118, 36' : '16, 206, 240',
      };
    }

    resize();
    for (let i = 0; i < COUNT; i++) particles.push(spawn(true));
    window.addEventListener('resize', resize);

    function tick(ts) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy;
        p.x += p.vx + Math.sin(ts * 0.0007 + p.phase) * 0.11;
        if (p.y < -20 || p.x < -30 || p.x > w + 30) {
          particles[i] = spawn(false);
          continue;
        }
        const twinkle = 0.65 + 0.35 * Math.sin(ts * 0.0018 + p.phase);
        const a = p.alpha * twinkle;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
        grad.addColorStop(0, `rgba(${p.color}, ${a})`);
        grad.addColorStop(0.5, `rgba(${p.color}, ${a * 0.3})`);
        grad.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* 2. Copy Link Buttons + Toast Feedback */
  const toast = document.getElementById('copy-toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(label || 'Link copied to clipboard!');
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
      showToast(label || 'Link copied to clipboard!');
    } catch {
      showToast('Copy failed — long-press link to copy.');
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
      if (url) copyText(url, 'Schedule link copied!');
    });
  });

  /* 3. Smooth Scroll Reveal */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !prefersReduced) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
