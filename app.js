const manifestDefaults = {
  versionCode: 31,
  versionName: '2.20',
  releasedAt: '2026-12-10',
  apkUrl: './ALP-Connect.apk',
  apkSizeMb: '15.0 MB',
  completionPercent: 82,
  buildDays: 5,
};

let activeManifest = structuredClone(manifestDefaults);
let currentRefCode = '';
let lastCopyMessage = '';
const copyTimers = new WeakMap();

function normalizeRefCode(raw) {
  return String(raw ?? '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 18);
}

function buildDeepLinkIntent(refCode) {
  const path = refCode ? `join?ref=${encodeURIComponent(refCode)}` : 'open';
  return `intent://${path}#Intent;scheme=alpconnect;package=com.alpastrology.alpconnect;S.browser_fallback_url=${encodeURIComponent(window.location.href)};end`;
}

function buildShareLink(refCode) {
  const url = new URL(window.location.href);
  if (refCode) {
    url.searchParams.set('ref', refCode);
  } else {
    url.searchParams.delete('ref');
  }
  return url.toString();
}

function applyReferralState(code) {
  currentRefCode = normalizeRefCode(code);
  const box = document.getElementById('ref-box');
  const activeRow = document.getElementById('ref-active-row');
  const noCodeDetails = document.getElementById('ref-no-code');
  const codeText = document.getElementById('ref-code-display');
  const openBtn = document.getElementById('open-app-btn');
  const dlHelper = document.getElementById('download-notice');
  const refInput = document.getElementById('ref-preview-input');
  const shareUrlEl = document.getElementById('share-url-preview');

  if (refInput && refInput.value !== currentRefCode) {
    refInput.value = currentRefCode;
  }

  if (box && activeRow && noCodeDetails) {
    box.classList.toggle('ref-box--active', Boolean(currentRefCode));
    activeRow.hidden = !currentRefCode;
    noCodeDetails.hidden = Boolean(currentRefCode);
  }

  if (codeText) {
    codeText.textContent = currentRefCode;
  }

  if (openBtn) {
    openBtn.href = buildDeepLinkIntent(currentRefCode);
    openBtn.textContent = currentRefCode
      ? `1. Open App (code ${currentRefCode})`
      : '1. I have ALP Connect';
  }

  if (shareUrlEl) {
    shareUrlEl.textContent = buildShareLink(currentRefCode);
  }

  if (dlHelper && currentRefCode) {
    dlHelper.innerHTML = `Teacher code <code>${currentRefCode}</code> active. Download &amp; install APK, or tap <strong>Open App</strong> if installed.`;
  }
}

async function copyElementText(button, target, explicitText = null) {
  const text = explicitText ?? (target?.matches('input, textarea') ? target.value : target?.innerText?.trim());
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    reportCopyState(button, true);
  } catch {
    reportCopyState(button, legacyClipboardCopy(text));
  }
}

function legacyClipboardCopy(text) {
  const prevFocus = document.activeElement;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    prevFocus?.focus?.({ preventScroll: true });
  }
}

function reportCopyState(button, ok) {
  const tip = button?.nextElementSibling;
  if (!button || !tip) return;
  clearTimeout(copyTimers.get(button));
  button.removeAttribute('data-copied');
  button.removeAttribute('data-failed');

  let message = ok ? 'Copied' : 'Copy failed';
  if (message === lastCopyMessage) message += '\u00A0';
  lastCopyMessage = message;

  tip.textContent = '';
  void button.offsetWidth;
  button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  requestAnimationFrame(() => {
    tip.textContent = message;
  });

  copyTimers.set(
    button,
    setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      tip.textContent = '';
    }, 2000),
  );
}

function setupLightbox() {
  const dialog = document.getElementById('screen-dialog');
  const dialogImg = document.getElementById('dialog-img');
  const dialogTitle = document.getElementById('dialog-title');

  for (const trigger of document.querySelectorAll('[data-zoom]')) {
    trigger.addEventListener('click', () => {
      const img = trigger.querySelector('img');
      if (!dialog || !dialogImg || !dialogTitle || !img) return;
      dialogImg.src = img.currentSrc || img.src;
      dialogImg.alt = img.alt;
      dialogTitle.textContent = trigger.dataset.caption || img.alt;
      dialog.showModal();
    });
  }

  document.getElementById('dialog-close-btn')?.addEventListener('click', () => dialog?.close());
}

async function loadVersionManifest() {
  try {
    const res = await fetch('./version.json', {
      cache: 'no-cache',
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return;
    const data = await res.json();
    activeManifest = { ...manifestDefaults, ...data };
  } catch {
    // Fallback
  }

  for (const btn of document.querySelectorAll('[data-apk-download]')) {
    btn.href = activeManifest.apkUrl;
    btn.download = `ALP-Connect-v${activeManifest.versionName}.apk`;
  }

  const dlLabel = document.getElementById('hero-dl-label');
  if (dlLabel) {
    dlLabel.textContent = `2. Get APK v${activeManifest.versionName} (${activeManifest.apkSizeMb})`;
  }
  const statusVer = document.getElementById('status-version-text');
  if (statusVer) {
    statusVer.textContent = `v${activeManifest.versionName} (Build ${activeManifest.versionCode})`;
  }
  const targetPct = Math.max(0, Math.min(100, Number(activeManifest.completionPercent) || 72));

  const pctEl = document.getElementById('overall-pct-text');
  if (pctEl) pctEl.textContent = `${targetPct}%`;

  const progressPctEl = document.getElementById('progress-pct-text');
  if (progressPctEl) progressPctEl.textContent = `${targetPct}%`;

  const benchScoreEl = document.getElementById('bench-score-val');
  if (benchScoreEl) benchScoreEl.innerHTML = `${targetPct}<small>%</small>`;

  const progressFillEl = document.getElementById('progress-meter-fill');
  if (progressFillEl) progressFillEl.style.setProperty('--pct', `${targetPct}%`);

  animateRings(targetPct);
}

function animateRingElement(ringVisual, ringSr, labelEl, targetPct) {
  if (!ringVisual) return;
  if (ringSr) {
    ringSr.setAttribute('value', String(targetPct));
    ringSr.setAttribute('aria-valuetext', `${targetPct} percent core built`);
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsAtProperty = typeof CSS !== 'undefined' && typeof CSS.registerProperty === 'function';

  if (reduced) {
    ringVisual.style.setProperty('--ring-val', String(targetPct));
    if (labelEl) labelEl.textContent = `${targetPct}%`;
    return;
  }

  ringVisual.style.setProperty('--ring-val', '0');
  const duration = 950;
  const start = performance.now();

  if (supportsAtProperty) {
    requestAnimationFrame(() => {
      ringVisual.style.setProperty('--ring-val', String(targetPct));
    });
  }

  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const current = Math.round(targetPct * eased);
    if (!supportsAtProperty) {
      ringVisual.style.setProperty('--ring-val', String(targetPct * eased));
    }
    if (labelEl) labelEl.textContent = `${current}%`;
    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      ringVisual.style.setProperty('--ring-val', String(targetPct));
      if (labelEl) labelEl.textContent = `${targetPct}%`;
    }
  }
  requestAnimationFrame(step);
}

function animateRings(targetPct) {
  const heroRing = document.getElementById('hero-ring');
  const heroSr = document.getElementById('hero-ring-sr');
  const heroLabel = document.getElementById('overall-pct-text');
  animateRingElement(heroRing, heroSr, heroLabel, targetPct);

  const cardRing = document.getElementById('progress-ring');
  const cardSr = document.getElementById('progress-ring-sr');
  const cardLabel = document.getElementById('progress-pct-text');
  if (!cardRing) return;

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            animateRingElement(cardRing, cardSr, cardLabel, targetPct);
            obs.disconnect();
          }
        }
      },
      { threshold: 0.25 },
    );
    obs.observe(cardRing);
  } else {
    animateRingElement(cardRing, cardSr, cardLabel, targetPct);
  }
}

function setupDownloadActionFeedback() {
  const hint = document.getElementById('download-notice');
  for (const btn of document.querySelectorAll('[data-apk-download]')) {
    btn.addEventListener('click', async () => {
      if (currentRefCode) {
        await navigator.clipboard?.writeText(currentRefCode).catch(() => {});
      }
      if (hint) {
        hint.textContent = currentRefCode
          ? `Downloading v${activeManifest.versionName} (code ${currentRefCode} copied). Tap Update — do NOT uninstall.`
          : `Downloading ALP-Connect-v${activeManifest.versionName}.apk. Tap Update — do NOT uninstall so login stays saved.`;
      }
    });
  }
}

function setupCopyWiring() {
  if ('CommandEvent' in window) {
    document.addEventListener(
      'command',
      (event) => {
        if (!event.command.startsWith('--copy')) return;
        const explicit = event.command === '--copy-ref-url' ? buildShareLink(currentRefCode) : null;
        copyElementText(event.source, event.target, explicit);
      },
      true,
    );
  } else {
    document.addEventListener('click', (event) => {
      const btn = event.target.closest('button[command^="--copy"]');
      if (!btn) return;
      const cmd = btn.getAttribute('command');
      const target = document.getElementById(btn.getAttribute('commandfor'));
      const explicit = cmd === '--copy-ref-url' ? buildShareLink(currentRefCode) : null;
      if (target || explicit) copyElementText(btn, target, explicit);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  applyReferralState(params.get('ref') || params.get('code') || '');

  document.getElementById('ref-preview-input')?.addEventListener('input', (e) => applyReferralState(e.target.value));
  document.getElementById('ref-sample-btn')?.addEventListener('click', () => applyReferralState('DRSP418'));
  document.getElementById('ref-clear-btn')?.addEventListener('click', () => applyReferralState(''));

  setupCopyWiring();
  setupLightbox();
  setupDownloadActionFeedback();
  loadVersionManifest();
});
