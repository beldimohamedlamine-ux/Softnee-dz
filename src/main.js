import { PROJECTS } from './data/projects.js';
import { initI18n, t } from './i18n/engine.js';

document.documentElement.classList.add('js-ready');
initI18n();

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ROOT_PREFIX = document.body?.dataset?.rootPrefix || '.';

function resolveAssetPath(p) {
  if (!p) return '';
  if (ROOT_PREFIX === '.' || !p.startsWith('./')) return p;
  return `${ROOT_PREFIX}/${p.slice(2)}`;
}

/* --------------------------------------------------------------------------
   Shared Roving Focus Helper for ARIA Role="tablist"
   -------------------------------------------------------------------------- */
function bindTablistRovingFocus(tabs, onActivate) {
  const tabList = Array.from(tabs);
  tabList.forEach((tab, idx) => {
    tab.addEventListener('click', () => onActivate(tab, idx));
    tab.addEventListener('keydown', (event) => {
      let nextIdx = null;
      if (event.key === 'ArrowRight') nextIdx = (idx + 1) % tabList.length;
      else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + tabList.length) % tabList.length;
      else if (event.key === 'Home') nextIdx = 0;
      else if (event.key === 'End') nextIdx = tabList.length - 1;

      if (nextIdx !== null) {
        event.preventDefault();
        tabList[nextIdx].focus();
        onActivate(tabList[nextIdx], nextIdx);
      }
    });
  });
}

function buildMediaNode(mediaItem, { autoplayVideo = false, preferInline = false } = {}) {
  if (mediaItem.type === 'video') {
    const video = document.createElement('video');
    const chosenSrc = preferInline
      ? (mediaItem.inlineSrc || mediaItem.src)
      : (mediaItem.fullSrc || mediaItem.src);
    video.src = resolveAssetPath(chosenSrc);
    video.poster = resolveAssetPath(mediaItem.poster);
    video.width = mediaItem.width || 1920;
    video.height = mediaItem.height || 1080;
    video.preload = 'metadata';
    video.muted = mediaItem.muted !== false;
    video.loop = mediaItem.loop !== false;
    video.playsInline = true;
    video.controls = mediaItem.controls !== false;
    video.setAttribute('aria-label', mediaItem.alt || mediaItem.caption || 'Démonstration vidéo Softneer');
    if (autoplayVideo && !prefersReducedMotion) {
      video.autoplay = true;
    }
    if (mediaItem.subtitlesFr) {
      const track = document.createElement('track');
      track.kind = 'subtitles';
      track.srclang = 'fr';
      track.label = 'Français';
      track.src = resolveAssetPath(mediaItem.subtitlesFr);
      track.default = true;
      video.appendChild(track);
    }
    return video;
  }

  const picture = document.createElement('picture');
  if (mediaItem.avif) {
    const avifSource = document.createElement('source');
    avifSource.srcset = resolveAssetPath(mediaItem.avif);
    avifSource.type = 'image/avif';
    picture.appendChild(avifSource);
  }
  if (mediaItem.webp) {
    const webpSource = document.createElement('source');
    webpSource.srcset = resolveAssetPath(mediaItem.webp);
    webpSource.type = 'image/webp';
    picture.appendChild(webpSource);
  }
  const img = document.createElement('img');
  img.src = resolveAssetPath(mediaItem.fallback || mediaItem.webp);
  img.alt = mediaItem.alt || '';
  img.width = mediaItem.width || 1906;
  img.height = mediaItem.height || 1066;
  picture.appendChild(img);
  return picture;
}

/* --------------------------------------------------------------------------
   1. Mobile Menu Drawer (Shared across all pages)
   -------------------------------------------------------------------------- */
const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');

if (menuToggle && mobileDrawer) {
  const closeDrawer = () => {
    mobileDrawer.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu de navigation');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Ouvrir le menu de navigation' : 'Fermer le menu de navigation'
    );
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileDrawer.hidden) {
      closeDrawer();
      menuToggle.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   1b. Desktop Nested Dropdown Navigation (Produits -> Web Apps / Sites Web)
   -------------------------------------------------------------------------- */
document.querySelectorAll('[data-nav-dropdown]').forEach((dropdown) => {
  const trigger = dropdown.querySelector('.nav-dropdown-trigger');
  const submenuWraps = dropdown.querySelectorAll('[data-nav-submenu]');

  const syncExpanded = (open) => {
    trigger?.setAttribute('aria-expanded', String(open));
  };

  dropdown.addEventListener('mouseenter', () => {
    dropdown.removeAttribute('data-dismissed');
    syncExpanded(true);
  });

  dropdown.addEventListener('mouseleave', () => {
    dropdown.removeAttribute('data-dismissed');
    dropdown.removeAttribute('data-open');
    syncExpanded(false);
    submenuWraps.forEach((wrap) => {
      wrap.removeAttribute('data-open');
      wrap.querySelector('.nav-dropdown-item')?.setAttribute('aria-expanded', 'false');
    });
  });

  dropdown.addEventListener('focusin', () => {
    dropdown.removeAttribute('data-dismissed');
    syncExpanded(true);
  });

  dropdown.addEventListener('focusout', () => {
    requestAnimationFrame(() => {
      if (!dropdown.contains(document.activeElement)) {
        dropdown.removeAttribute('data-open');
        syncExpanded(false);
        submenuWraps.forEach((wrap) => {
          wrap.removeAttribute('data-open');
          wrap.querySelector('.nav-dropdown-item')?.setAttribute('aria-expanded', 'false');
        });
      }
    });
  });

  trigger?.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    const isCurrentlyOpen = dropdown.getAttribute('data-open') === 'true';
    dropdown.removeAttribute('data-dismissed');
    if (isCurrentlyOpen) {
      dropdown.removeAttribute('data-open');
      syncExpanded(false);
      submenuWraps.forEach((wrap) => {
        wrap.removeAttribute('data-open');
        wrap.querySelector('.nav-dropdown-item')?.setAttribute('aria-expanded', 'false');
      });
    } else {
      dropdown.setAttribute('data-open', 'true');
      syncExpanded(true);
    }
  });

  submenuWraps.forEach((wrap) => {
    const subTrigger = wrap.querySelector('.nav-dropdown-item');
    wrap.addEventListener('mouseenter', () => subTrigger?.setAttribute('aria-expanded', 'true'));
    wrap.addEventListener('mouseleave', () => subTrigger?.setAttribute('aria-expanded', 'false'));
    wrap.addEventListener('focusin', () => subTrigger?.setAttribute('aria-expanded', 'true'));
    wrap.addEventListener('focusout', () => {
      requestAnimationFrame(() => {
        if (!wrap.contains(document.activeElement)) {
          subTrigger?.setAttribute('aria-expanded', 'false');
        }
      });
    });

    subTrigger?.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const willOpen = wrap.getAttribute('data-open') !== 'true';
      submenuWraps.forEach((other) => {
        if (other !== wrap) {
          other.removeAttribute('data-open');
          other.querySelector('.nav-dropdown-item')?.setAttribute('aria-expanded', 'false');
        }
      });
      dropdown.setAttribute('data-open', 'true');
      dropdown.removeAttribute('data-dismissed');
      syncExpanded(true);
      if (willOpen) {
        wrap.setAttribute('data-open', 'true');
        subTrigger.setAttribute('aria-expanded', 'true');
      } else {
        wrap.removeAttribute('data-open');
        subTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.addEventListener('click', (event) => {
    if (!dropdown.contains(event.target)) {
      dropdown.removeAttribute('data-open');
      syncExpanded(false);
      submenuWraps.forEach((wrap) => {
        wrap.removeAttribute('data-open');
        wrap.querySelector('.nav-dropdown-item')?.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const activeInside = dropdown.contains(document.activeElement);
    const isHovered = dropdown.matches(':hover') || dropdown.getAttribute('data-open') === 'true';
    if (activeInside || isHovered) {
      dropdown.setAttribute('data-dismissed', 'true');
      dropdown.removeAttribute('data-open');
      syncExpanded(false);
      submenuWraps.forEach((wrap) => {
        wrap.removeAttribute('data-open');
        wrap.querySelector('.nav-dropdown-item')?.setAttribute('aria-expanded', 'false');
      });
      if (activeInside) trigger?.focus();
    }
  });
});

/* --------------------------------------------------------------------------
   1c. Architectural CSS 3D Tilt Controller ([data-tilt-3d])
   -------------------------------------------------------------------------- */
const canTilt3D = !prefersReducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (canTilt3D) {
  document.querySelectorAll('[data-tilt-3d]').forEach((el) => {
    const mode = el.getAttribute('data-tilt-3d');
    const maxTilt = mode === 'subtle' ? 2.2 : 4;
    let rafId = null;

    el.addEventListener('pointerenter', () => {
      el.classList.add('is-tilting');
    });

    el.addEventListener('pointermove', (event) => {
      if (event.target?.tagName === 'VIDEO') {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
        return;
      }

      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

      const rx = ((0.5 - py) * 2 * maxTilt).toFixed(2);
      const ry = ((px - 0.5) * 2 * maxTilt).toFixed(2);
      const mx = (px * 100).toFixed(1);
      const my = (py * 100).toFixed(1);

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.setProperty('--rx', `${rx}deg`);
        el.style.setProperty('--ry', `${ry}deg`);
        el.style.setProperty('--mx', `${mx}%`);
        el.style.setProperty('--my', `${my}%`);
      });
    });

    el.addEventListener('pointerleave', () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--mx', '50%');
      el.style.setProperty('--my', '50%');
    });
  });
}

/* --------------------------------------------------------------------------
   1d. Hero Presentation Background Video (Continuous Loop)
   -------------------------------------------------------------------------- */
const heroBgVideo = document.getElementById('hero-bg-video');
if (heroBgVideo) {
  heroBgVideo.play().catch(() => {});
}

/* --------------------------------------------------------------------------
   2. Scroll Reveal (Shared across all pages)
   -------------------------------------------------------------------------- */
const revealEls = document.querySelectorAll('.reveal');
if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );
  revealEls.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   3. Hero Compact Left-Sliding Diapo with Touch Swipe (index.html — HRM+)
   -------------------------------------------------------------------------- */
const HERO_SLIDE_META = [
  { badgeClass: 'status-badge--production', badgeLabel: 'En production' },
  { badgeClass: 'status-badge--production', badgeLabel: 'Loi 90-11 & 15-04' },
  { badgeClass: 'status-badge--production', badgeLabel: 'Exports .pptx & Excel' },
  { badgeClass: 'status-badge--production', badgeLabel: 'ZKTeco · LF 2022' }
];

const heroSliderTrack = document.getElementById('hero-slider-track');
const heroTitleTrack = document.getElementById('hero-title-track');
const heroBadgeEl = document.getElementById('hero-diapo-badge');
const heroDots = document.querySelectorAll('[data-hero-dot]');
const heroPrevBtn = document.getElementById('hero-prev-btn');
const heroNextBtn = document.getElementById('hero-next-btn');
const heroAutoToggle = document.getElementById('hero-auto-toggle');
const heroAutoLabel = document.getElementById('hero-auto-label');
const heroShell = document.getElementById('hero-diapo-shell');
const heroDemoVideo = document.getElementById('hero-demo-video');

const HERO_SLIDE_COUNT = HERO_SLIDE_META.length;
const HERO_SLIDE_MS = 5500;
let heroIndex = 0;
let heroTrackPos = 0;
let heroAutoEnabled = !prefersReducedMotion;
let heroPausedByInteraction = false;
let heroProgress = 0;
let heroLastTick = performance.now();
let heroSnapping = false;

function updateHeroDotProgress(percent) {
  heroDots.forEach((dot, idx) => {
    const fill = dot.querySelector('.diapo-dot-fill');
    if (fill) {
      fill.style.width = idx === heroIndex ? `${percent}%` : '0%';
    }
  });
}

function syncHeroMetaAndDots() {
  const meta = HERO_SLIDE_META[heroIndex];
  if (heroBadgeEl && meta) {
    heroBadgeEl.className = `status-badge ${meta.badgeClass} depth-layer`;
    heroBadgeEl.textContent = meta.badgeLabel;
  }
  heroDots.forEach((dot, i) => {
    const active = i === heroIndex;
    dot.classList.toggle('is-active', active);
    dot.setAttribute('aria-selected', String(active));
  });
  if (heroSliderTrack) {
    Array.from(heroSliderTrack.children).forEach((slide, idx) => {
      const vid = slide.querySelector('video');
      if (!vid) return;
      if (idx === heroIndex && !prefersReducedMotion && !slide.hasAttribute('aria-hidden')) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }
}

function applyHeroTransform(pos, instant = false) {
  if (!heroSliderTrack) return;
  heroSliderTrack.classList.toggle('no-transition', instant);
  heroTitleTrack?.classList.toggle('no-transition', instant);
  const offset = `translate3d(-${pos * 100}%, 0, 0)`;
  heroSliderTrack.style.transform = offset;
  if (heroTitleTrack) heroTitleTrack.style.transform = offset;
}

function goToHeroSlide(targetIdx, { forceLeftWrap = false } = {}) {
  if (!heroSliderTrack || heroSnapping) return;
  heroProgress = 0;

  if (forceLeftWrap && heroIndex === HERO_SLIDE_COUNT - 1 && targetIdx === 0) {
    heroIndex = 0;
    heroTrackPos = HERO_SLIDE_COUNT;
    syncHeroMetaAndDots();
    updateHeroDotProgress(0);
    applyHeroTransform(heroTrackPos, false);

    if (prefersReducedMotion) {
      heroTrackPos = 0;
      applyHeroTransform(0, true);
    } else {
      heroSnapping = true;
    }
    return;
  }

  heroIndex = (targetIdx + HERO_SLIDE_COUNT) % HERO_SLIDE_COUNT;
  heroTrackPos = heroIndex;
  syncHeroMetaAndDots();
  updateHeroDotProgress(0);
  applyHeroTransform(heroTrackPos, prefersReducedMotion);
}

if (heroSliderTrack) {
  const firstSlide = heroSliderTrack.firstElementChild;
  if (firstSlide) {
    const cloneSlide = firstSlide.cloneNode(true);
    cloneSlide.setAttribute('aria-hidden', 'true');
    const cloneVid = cloneSlide.querySelector('video');
    if (cloneVid) {
      cloneVid.removeAttribute('id');
      cloneVid.removeAttribute('autoplay');
    }
    heroSliderTrack.appendChild(cloneSlide);
  }

  const firstTitle = heroTitleTrack?.firstElementChild;
  if (firstTitle && heroTitleTrack) {
    const cloneTitle = firstTitle.cloneNode(true);
    cloneTitle.setAttribute('aria-hidden', 'true');
    heroTitleTrack.appendChild(cloneTitle);
  }

  heroSliderTrack.addEventListener('transitionend', (event) => {
    if (event.target !== heroSliderTrack || !heroSnapping) return;
    heroSnapping = false;
    heroTrackPos = 0;
    applyHeroTransform(0, true);
  });

  if (prefersReducedMotion && heroDemoVideo) {
    heroDemoVideo.removeAttribute('autoplay');
    heroDemoVideo.pause();
    if (heroAutoLabel) heroAutoLabel.textContent = 'Manuel';
    if (heroAutoToggle) heroAutoToggle.setAttribute('aria-pressed', 'false');
  }

  heroPrevBtn?.addEventListener('click', () => {
    goToHeroSlide((heroIndex - 1 + HERO_SLIDE_COUNT) % HERO_SLIDE_COUNT);
  });

  heroNextBtn?.addEventListener('click', () => {
    const nextIdx = (heroIndex + 1) % HERO_SLIDE_COUNT;
    goToHeroSlide(nextIdx, { forceLeftWrap: heroIndex === HERO_SLIDE_COUNT - 1 });
  });

  // Mobile touch swipe support
  let swipeStartX = 0;
  let swipeStartY = 0;
  heroSliderTrack.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    swipeStartX = e.touches[0].clientX;
    swipeStartY = e.touches[0].clientY;
  }, { passive: true });

  heroSliderTrack.addEventListener('touchend', (e) => {
    if (!e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - swipeStartX;
    const dy = e.changedTouches[0].clientY - swipeStartY;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        const nextIdx = (heroIndex + 1) % HERO_SLIDE_COUNT;
        goToHeroSlide(nextIdx, { forceLeftWrap: heroIndex === HERO_SLIDE_COUNT - 1 });
      } else {
        goToHeroSlide((heroIndex - 1 + HERO_SLIDE_COUNT) % HERO_SLIDE_COUNT);
      }
    }
  }, { passive: true });

  bindTablistRovingFocus(heroDots, (dot) => {
    const idx = Number(dot.getAttribute('data-hero-dot'));
    goToHeroSlide(idx);
  });

  heroAutoToggle?.addEventListener('click', () => {
    heroAutoEnabled = !heroAutoEnabled;
    heroAutoToggle.setAttribute('aria-pressed', String(heroAutoEnabled));
    if (heroAutoLabel) heroAutoLabel.textContent = heroAutoEnabled ? 'Auto' : 'Pause';
    if (!heroAutoEnabled) updateHeroDotProgress(0);
  });

  heroShell?.addEventListener('mouseenter', () => { heroPausedByInteraction = true; });
  heroShell?.addEventListener('mouseleave', () => {
    heroPausedByInteraction = false;
    heroLastTick = performance.now();
  });
  heroShell?.addEventListener('focusin', () => { heroPausedByInteraction = true; });
  heroShell?.addEventListener('focusout', () => {
    heroPausedByInteraction = false;
    heroLastTick = performance.now();
  });

  const tickHeroDiapo = (now) => {
    const dt = now - heroLastTick;
    heroLastTick = now;

    if (heroAutoEnabled && !heroPausedByInteraction && !heroSnapping && !document.hidden) {
      heroProgress += (dt / HERO_SLIDE_MS) * 100;
      if (heroProgress >= 100) {
        const nextIdx = (heroIndex + 1) % HERO_SLIDE_COUNT;
        goToHeroSlide(nextIdx, { forceLeftWrap: heroIndex === HERO_SLIDE_COUNT - 1 });
      } else {
        updateHeroDotProgress(heroProgress);
      }
    }
    requestAnimationFrame(tickHeroDiapo);
  };
  requestAnimationFrame(tickHeroDiapo);
}

/* --------------------------------------------------------------------------
   4. Pure Frameless Media Popup Helper (With accessible SR close + focus restore)
   -------------------------------------------------------------------------- */
function setupPureMediaDialog(dialogEl, stageEl) {
  if (!dialogEl || !stageEl) return null;
  let triggerEl = null;

  const close = () => {
    if (dialogEl.open) dialogEl.close();
  };

  const srCloseBtn = dialogEl.querySelector('[data-dialog-sr-close]');
  srCloseBtn?.addEventListener('click', close);

  dialogEl.addEventListener('click', (event) => {
    if (event.target === srCloseBtn) return;
    const rect = stageEl.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (event.target === dialogEl || clickedOutside) {
      close();
    }
  });

  dialogEl.addEventListener('close', () => {
    const activeVideo = stageEl.querySelector('video');
    if (activeVideo) activeVideo.pause();
    stageEl.innerHTML = '';
    if (triggerEl && typeof triggerEl.focus === 'function') {
      triggerEl.focus();
    }
  });

  return (mediaItem, callerEl = null) => {
    if (!mediaItem) return;
    triggerEl = callerEl || document.activeElement;
    stageEl.innerHTML = '';

    if (mediaItem.type === 'video') {
      const video = buildMediaNode(
        {
          ...mediaItem,
          muted: !mediaItem.withAudio,
          loop: !mediaItem.withAudio,
          controls: true
        },
        { autoplayVideo: false, preferInline: false }
      );
      stageEl.appendChild(video);
      dialogEl.showModal();
      video.play().catch(() => {});
    } else {
      stageEl.appendChild(buildMediaNode(mediaItem));
      dialogEl.showModal();
    }
  };
}

const openPureLightbox = setupPureMediaDialog(
  document.getElementById('media-lightbox'),
  document.getElementById('lightbox-stage')
);

function openLightbox(items, startIndex = 0, triggerEl = null) {
  if (!openPureLightbox || !items.length) return;
  openPureLightbox(items[startIndex] || items[0], triggerEl);
}

function openHrmFullAudio(triggerEl) {
  openLightbox(
    [
      {
        type: 'video',
        src: './public/assets/videos/hrm-full-demo.mp4',
        subtitlesFr: './public/assets/videos/hrm-full-demo.fr.vtt',
        poster: './public/assets/images/optimized/hrm-poster-sha256.webp',
        width: 1920,
        height: 1080,
        withAudio: true,
        alt: 'Vidéo complète de présentation de l’application HRM+'
      }
    ],
    0,
    triggerEl
  );
}

document.getElementById('hero-full-modal-btn')?.addEventListener('click', (e) => openHrmFullAudio(e.currentTarget));
document.getElementById('hrm-audio-btn')?.addEventListener('click', (e) => openHrmFullAudio(e.currentTarget));

/* --------------------------------------------------------------------------
   5. Produits Page — HRM+ Split Accordion Stepper & Nexére Lightbox
   -------------------------------------------------------------------------- */
const HRM_MEDIA_VIEWS = {
  loop: {
    type: 'video',
    inlineSrc: './public/assets/videos/hrm-ui-loop-720p.mp4',
    src: './public/assets/videos/hrm-ui-loop.mp4',
    poster: './public/assets/images/optimized/hrm-poster-workflow.webp',
    width: 1280,
    height: 720,
    muted: true,
    loop: true,
    url: 'hrm-plus.softneer.dz/workflow-n1-art156',
    caption: 'Extrait issu de l’application HRM+ : validation hiérarchique N+1/RH, export Art. 156 avec scellé SHA-256 et alertes CNAS.'
  },
  sha256: {
    type: 'video',
    inlineSrc: './public/assets/videos/hrm-compliance-sha256-720p.mp4',
    src: './public/assets/videos/hrm-compliance-sha256.mp4',
    poster: './public/assets/images/optimized/hrm-poster-sha256.webp',
    width: 1280,
    height: 720,
    muted: true,
    loop: true,
    url: 'hrm-plus.softneer.dz/legal-registers/art-156-sha256',
    caption: 'Focus sur le registre Art. 156 (Loi 90-11 & Loi 15-04) : scellé SHA-256, UUID, horodatage UTC, QR Code et compte à rebours CNAS.'
  },
  analytics: {
    type: 'image',
    avif: './public/assets/images/optimized/hrm-analytics-dashboard.avif',
    webp: './public/assets/images/optimized/hrm-analytics-dashboard.webp',
    fallback: './public/assets/images/images%20de%20la%20web%20app%20HRM%2B/Capture%20d%27%C3%A9cran%202026-12-18%20160851.png',
    width: 1906,
    height: 1066,
    url: 'hrm-plus.softneer.dz/dashboard/analytics',
    caption: 'Workforce & Talent Analytics : effectifs actifs, courbe d’embauche sur 12 mois et concentration par département.',
    alt: 'Tableau de bord analytique HRM+ montrant les effectifs, la courbe d’embauche sur 12 mois et la répartition par département'
  },
  portal: {
    type: 'image',
    avif: './public/assets/images/optimized/hrm-modular-portal.avif',
    webp: './public/assets/images/optimized/hrm-modular-portal.webp',
    fallback: './public/assets/images/images%20de%20la%20web%20app%20HRM%2B/Screenshot%202026-12-09%20194230.png',
    width: 1774,
    height: 947,
    url: 'hrm-plus.softneer.dz/portal',
    caption: 'Portail unifié HRM+ reliant 8 modules : HR Management, Pointage, Paie automatisée, Congés, Prêts, ATS, G29/301 bis et Portail Employé.',
    alt: 'Portail de connexion HRM+ illustrant les 8 modules connectés'
  }
};

const hrmStageViewport = document.getElementById('hrm-stage-viewport');
const hrmStageUrl = document.getElementById('hrm-stage-url');
const hrmStageCaption = document.getElementById('hrm-stage-caption');
const hrmTabs = document.querySelectorAll('[data-hrm-media]');
let activeHrmKey = 'loop';

function renderHrmStage(key) {
  const view = HRM_MEDIA_VIEWS[key];
  if (!view || !hrmStageViewport) return;
  activeHrmKey = key;

  hrmStageUrl.textContent = view.url;
  hrmStageCaption.textContent = view.caption;
  hrmStageViewport.innerHTML = '';

  const node = buildMediaNode(view, { autoplayVideo: view.muted, preferInline: true });
  hrmStageViewport.appendChild(node);
  if (node.tagName === 'VIDEO' && view.muted && !prefersReducedMotion) {
    node.play().catch(() => {});
  }
}

if (hrmTabs.length && hrmStageViewport) {
  bindTablistRovingFocus(hrmTabs, (tab) => {
    const key = tab.getAttribute('data-hrm-media');
    hrmTabs.forEach((btn) => {
      const isSelected = btn === tab;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
      btn.tabIndex = isSelected ? 0 : -1;
    });
    if (tab.id) hrmStageViewport.setAttribute('aria-labelledby', tab.id);
    renderHrmStage(key);
  });
}

document.getElementById('hrm-open-lightbox-btn')?.addEventListener('click', (e) => {
  const keys = Object.keys(HRM_MEDIA_VIEWS);
  const startIdx = Math.max(0, keys.indexOf(activeHrmKey));
  const items = keys.map((k) => ({ ...HRM_MEDIA_VIEWS[k], withAudio: false }));
  openLightbox(items, startIdx, e.currentTarget);
});

document.getElementById('nexere-open-lightbox-btn')?.addEventListener('click', (e) => {
  const nexere = PROJECTS.find((p) => p.id === 'nexere-erp');
  if (!nexere) return;
  openLightbox(nexere.media, 0, e.currentTarget);
});

/* --------------------------------------------------------------------------
   5b. 2.5D Isometric Architectural Layers Explorer (#iso-architecture)
   -------------------------------------------------------------------------- */
const isoSection = document.getElementById('iso-architecture');
if (isoSection) {
  const triggers = Array.from(isoSection.querySelectorAll('[data-iso-trigger]'));
  const plates = Array.from(isoSection.querySelectorAll('[data-iso-plate]'));
  const isoStack = isoSection.querySelector('.iso-stack');
  const isoStage = isoSection.querySelector('.iso-stage');

  const activateLayer = (activeIdx) => {
    triggers.forEach((btn, idx) => {
      const isSelected = idx === activeIdx;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
      btn.tabIndex = isSelected ? 0 : -1;
    });

    plates.forEach((plate, idx) => {
      const isSelected = idx === activeIdx;
      const isLifted = idx > activeIdx;
      const baseZ = idx * 46 - 68;
      const z = baseZ + (isLifted ? 44 : 0) + (isSelected ? 12 : 0);
      plate.style.setProperty('--z', `${z}px`);
      plate.classList.toggle('is-active', isSelected);
      plate.classList.toggle('is-lifted', isLifted);
    });
  };

  bindTablistRovingFocus(triggers, (btn) => {
    const idx = Number.parseInt(btn.dataset.isoTrigger || '0', 10);
    if (!Number.isNaN(idx)) activateLayer(idx);
  });

  triggers.forEach((btn) => {
    btn.addEventListener('pointerenter', () => {
      const idx = Number.parseInt(btn.dataset.isoTrigger || '0', 10);
      if (!Number.isNaN(idx)) activateLayer(idx);
    });
  });

  plates.forEach((plate) => {
    const selectFromPlate = () => {
      const idx = Number.parseInt(plate.dataset.isoPlate || '0', 10);
      if (!Number.isNaN(idx)) activateLayer(idx);
    };
    plate.addEventListener('click', selectFromPlate);
    plate.addEventListener('pointerenter', selectFromPlate);
  });

  if (canTilt3D && isoStage && isoStack) {
    let isoRaf = null;
    isoStage.addEventListener('pointermove', (event) => {
      const rect = isoStage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      if (isoRaf) cancelAnimationFrame(isoRaf);
      isoRaf = requestAnimationFrame(() => {
        isoStack.style.setProperty('--iso-rx', `${(-py * 6).toFixed(2)}deg`);
        isoStack.style.setProperty('--iso-rz', `${(px * 6).toFixed(2)}deg`);
      });
    });
    isoStage.addEventListener('pointerleave', () => {
      if (isoRaf) cancelAnimationFrame(isoRaf);
      isoStack.style.setProperty('--iso-rx', '0deg');
      isoStack.style.setProperty('--iso-rz', '0deg');
    });
  }

  activateLayer(2);
}

/* --------------------------------------------------------------------------
   6. Réalisations & Case-Study Pages — Cards + Pure Media Popup
   -------------------------------------------------------------------------- */
const cardsGrid = document.getElementById('showcase-cards-grid');
const filterBtns = document.querySelectorAll('[data-filter]');
const cardsVisibleCount = document.getElementById('cards-visible-count');

const openPureProjectDemo = setupPureMediaDialog(
  document.getElementById('project-demo-dialog'),
  document.getElementById('demo-dialog-stage')
);

function openProjectDemoModal(project, triggerEl = null) {
  if (!openPureProjectDemo || !project || !project.media.length) return;
  openPureProjectDemo(project.media[0], triggerEl);
}

// Case-study page gallery modal triggers (`[data-open-project][data-open-media]`)
document.querySelectorAll('[data-open-project][data-open-media]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const project = PROJECTS.find((p) => p.id === btn.dataset.openProject);
    const mediaItem = project?.media.find((m) => m.id === btn.dataset.openMedia);
    if (mediaItem) openLightbox([mediaItem], 0, btn);
  });
});

// Homepage 3-Panel Coverflow Gallery (`[data-sites-coverflow]`)
document.querySelectorAll('[data-sites-coverflow]').forEach((cf) => {
  const stage = cf.querySelector('.sites-coverflow-stage');
  const cards = Array.from(cf.querySelectorAll('.sites-cf-card'));
  const prevBtn = cf.querySelector('[data-cf-prev]');
  const nextBtn = cf.querySelector('[data-cf-next]');
  const tagOut = cf.querySelector('[data-cf-tag-out]');
  const titleOut = cf.querySelector('[data-cf-title-out]');
  const count = cards.length;
  if (!count) return;

  let centerIdx = Math.max(0, cards.findIndex((c) => c.classList.contains('is-center')));
  let wheelLock = false;
  let touchStartX = null;

  const render = () => {
    const prevIdx = (centerIdx - 1 + count) % count;
    const nextIdx = (centerIdx + 1) % count;

    cards.forEach((card, idx) => {
      card.classList.remove('is-center', 'is-prev', 'is-next');
      if (idx === centerIdx) card.classList.add('is-center');
      else if (idx === prevIdx) card.classList.add('is-prev');
      else if (idx === nextIdx) card.classList.add('is-next');
    });

    const active = cards[centerIdx];
    if (tagOut) tagOut.textContent = active.dataset.cfTag || '';
    if (titleOut) titleOut.textContent = active.dataset.cfLabel || '';
  };

  const step = (delta) => {
    centerIdx = (centerIdx + delta + count) % count;
    render();
  };

  cards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      if (idx !== centerIdx) {
        centerIdx = idx;
        render();
        return;
      }
      const project = PROJECTS.find((p) => p.id === card.dataset.cfProject);
      const mediaItem = project?.media.find((m) => m.id === card.dataset.cfMedia);
      if (mediaItem) openLightbox([mediaItem], 0, card);
    });
  });

  prevBtn?.addEventListener('click', () => step(-1));
  nextBtn?.addEventListener('click', () => step(1));

  stage?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    }
  });

  stage?.addEventListener(
    'wheel',
    (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || Math.abs(event.deltaX) < 18) return;
      event.preventDefault();
      if (wheelLock) return;
      wheelLock = true;
      step(event.deltaX > 0 ? 1 : -1);
      setTimeout(() => { wheelLock = false; }, 380);
    },
    { passive: false }
  );

  stage?.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
  }, { passive: true });

  stage?.addEventListener('touchend', (e) => {
    if (touchStartX === null || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 36) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  render();
});

if (cardsGrid) {
  PROJECTS.forEach((project) => {
    const thumbMedia = project.media.find((m) => m.type === 'image') || project.media[0];
    const hasVideo = project.media.some((m) => m.type === 'video');
    const mediaBadgeLabel = hasVideo ? 'Démo vidéo' : 'Aperçu';

    const statusClass =
      project.status === 'production'
        ? 'status-badge--production'
        : project.status === 'development'
          ? 'status-badge--development'
          : 'status-badge--delivered';

    const shell = document.createElement('article');
    shell.className = 'project-card-shell reveal is-visible';
    shell.dataset.projectId = project.id;
    shell.dataset.category = project.category;

    shell.innerHTML = `
      <button type="button" class="project-card-preview-btn" aria-label="Ouvrir la démonstration média de ${project.title}">
        <div class="project-card-well">
          <picture>
            ${thumbMedia.avif ? `<source srcset="${thumbMedia.avif}" type="image/avif">` : ''}
            <source srcset="${thumbMedia.webp}" type="image/webp">
            <img
              src="${thumbMedia.fallback}"
              alt="${thumbMedia.alt}"
              width="${thumbMedia.width}"
              height="${thumbMedia.height}"
              loading="lazy"
            >
          </picture>
          <span class="project-card-pill">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            ${mediaBadgeLabel}
          </span>
        </div>
      </button>
      <div class="project-card-body">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="mono-tag" style="color:var(--color-eyebrow);font-size:0.68rem;">${project.client}</span>
          <span class="status-badge ${statusClass}">${project.statusLabel}</span>
        </div>
        <h2 class="project-card-title">${project.title}</h2>
        <p class="project-card-summary">${project.summary}</p>
        <div class="tag-row" style="padding-top:4px;">
          ${project.techTags.slice(0, 4).map((t) => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
        <div class="project-card-actions">
          <button type="button" class="project-card-demo-link" data-card-demo-trigger>
            Aperçu rapide
          </button>
          <a href="./produits/${project.category === 'erp' ? 'web-apps' : 'sites-web'}/${project.slug}.html" class="inline-action-link" style="font-size:0.8125rem;">
            Étude de cas complète →
          </a>
        </div>
      </div>
    `;

    const previewBtn = shell.querySelector('.project-card-preview-btn');
    const quickDemoBtn = shell.querySelector('[data-card-demo-trigger]');
    previewBtn?.addEventListener('click', () => openProjectDemoModal(project, previewBtn));
    quickDemoBtn?.addEventListener('click', () => openProjectDemoModal(project, quickDemoBtn));

    cardsGrid.appendChild(shell);
  });

  const applyFilter = (filter) => {
    filterBtns.forEach((b) => {
      const active = b.dataset.filter === filter;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    let count = 0;
    cardsGrid.querySelectorAll('.project-card-shell').forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.hidden = !match;
      if (match) count += 1;
    });
    if (cardsVisibleCount) {
      cardsVisibleCount.textContent = `${count} réalisation${count > 1 ? 's' : ''}`;
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  // Backwards-compatible ?filter= and ?project= support
  const params = new URLSearchParams(window.location.search);
  const reqFilter = params.get('filter');
  const reqProject = params.get('project');

  if (reqFilter === 'corporate' || reqFilter === 'erp') {
    applyFilter(reqFilter);
  }
  if (reqProject) {
    const found = PROJECTS.find((p) => p.id === reqProject);
    if (found) {
      const cardEl = cardsGrid.querySelector(`[data-project-id="${found.id}"] .project-card-preview-btn`);
      openProjectDemoModal(found, cardEl);
    }
  }
}

/* --------------------------------------------------------------------------
   6b. Case-Study Horizontal Media Carousel ([data-case-carousel])
   -------------------------------------------------------------------------- */
document.querySelectorAll('[data-case-carousel]').forEach((carousel) => {
  const track = carousel.querySelector('.case-carousel-track');
  const slides = Array.from(carousel.querySelectorAll('.case-carousel-slide'));
  if (!track || slides.length <= 1) return;

  const prevBtn = carousel.querySelector('[data-carousel-prev]');
  const nextBtn = carousel.querySelector('[data-carousel-next]');
  const counterEl = carousel.querySelector('[data-carousel-counter]');
  const labelEl = carousel.querySelector('[data-carousel-label]');
  const captionEl = carousel.querySelector('[data-carousel-caption]');
  const pills = Array.from(carousel.querySelectorAll('[data-carousel-goto]'));

  let activeIdx = 0;
  let touchStartX = null;

  const formatNum = (n) => String(n).padStart(2, '0');

  const updateSlideClasses = (current) => {
    slides.forEach((slide, idx) => {
      slide.classList.toggle('is-active-slide', idx === current);
      slide.classList.toggle('is-prev-slide', idx < current);
      slide.classList.toggle('is-next-slide', idx > current);
    });
  };

  updateSlideClasses(0);

  const goToSlide = (nextIdx) => {
    activeIdx = ((nextIdx % slides.length) + slides.length) % slides.length;

    slides.forEach((slide, idx) => {
      if (idx !== activeIdx) {
        slide.querySelector('video')?.pause();
      }
    });

    track.style.transform = `translateX(-${activeIdx * 100}%)`;
    updateSlideClasses(activeIdx);

    if (counterEl) {
      counterEl.textContent = `${formatNum(activeIdx + 1)} / ${formatNum(slides.length)}`;
    }

    const activeSlide = slides[activeIdx];
    if (labelEl && activeSlide?.dataset.slideLabel) {
      labelEl.textContent = activeSlide.dataset.slideLabel;
    }
    if (captionEl && activeSlide?.dataset.slideCaption) {
      captionEl.textContent = activeSlide.dataset.slideCaption;
    }

    pills.forEach((pill, idx) => {
      const selected = idx === activeIdx;
      pill.classList.toggle('is-active', selected);
      pill.setAttribute('aria-selected', String(selected));
    });
  };

  prevBtn?.addEventListener('click', () => goToSlide(activeIdx - 1));
  nextBtn?.addEventListener('click', () => goToSlide(activeIdx + 1));

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const idx = Number.parseInt(pill.dataset.carouselGoto || '0', 10);
      if (!Number.isNaN(idx)) goToSlide(idx);
    });
  });

  carousel.addEventListener('keydown', (event) => {
    if (event.target?.tagName === 'VIDEO') return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToSlide(activeIdx - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToSlide(activeIdx + 1);
    }
  });

  carousel.addEventListener(
    'touchstart',
    (event) => {
      touchStartX = event.changedTouches[0]?.clientX ?? null;
    },
    { passive: true }
  );

  carousel.addEventListener(
    'touchend',
    (event) => {
      if (touchStartX === null) return;
      const endX = event.changedTouches[0]?.clientX ?? touchStartX;
      const dx = endX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 40) {
        goToSlide(dx < 0 ? activeIdx + 1 : activeIdx - 1);
      }
    },
    { passive: true }
  );
});

/* --------------------------------------------------------------------------
   7. Cross-Page Navigation Handlers ([data-select-solution])
   -------------------------------------------------------------------------- */
const qualificationForm = document.getElementById('qualification-form');
const descriptionField = document.getElementById('client-description');

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-select-solution]');
  if (!trigger) return;

  const solutionKey = trigger.getAttribute('data-select-solution');
  const prefillNote = trigger.getAttribute('data-prefill-note');

  if (qualificationForm) {
    if (prefillNote && descriptionField && !descriptionField.value.trim()) {
      descriptionField.value = prefillNote;
    }
    document.getElementById('qualification')?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
    setTimeout(() => {
      document.getElementById('client-name')?.focus({ preventScroll: true });
    }, prefersReducedMotion ? 0 : 300);
  } else {
    const query = new URLSearchParams();
    if (solutionKey) query.set('solution', solutionKey);
    if (prefillNote) query.set('note', prefillNote);
    window.location.href = `${ROOT_PREFIX}/contact.html?${query.toString()}`;
  }
});

/* --------------------------------------------------------------------------
   8. Copy Buttons (contact.html)
   -------------------------------------------------------------------------- */
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy');
    if (!text) return;
    const original = btn.textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = t('Copié');
    } catch {
      btn.textContent = text;
    }
    setTimeout(() => {
      btn.textContent = original;
    }, 1800);
  });
});

/* --------------------------------------------------------------------------
   9. Contact Page — Pre-fill, Validation & POST /api/leads
   -------------------------------------------------------------------------- */
const briefResult = document.getElementById('brief-result');
const briefWhatsappLink = document.getElementById('brief-whatsapp-link');
const briefMailtoLink = document.getElementById('brief-mailto-link');
const leadApiStatus = document.getElementById('lead-api-status');
const submitBtn = document.getElementById('qualification-submit');

if (qualificationForm) {
  const params = new URLSearchParams(window.location.search);
  const reqNote = params.get('note');

  if (reqNote && descriptionField && !descriptionField.value.trim()) {
    descriptionField.value = reqNote;
  }

  const nameInput = document.getElementById('client-name');
  const companyInput = document.getElementById('client-company');
  const emailInput = document.getElementById('client-email');
  const phoneInput = document.getElementById('client-phone');
  const descInput = document.getElementById('client-description');
  const honeypotInput = document.getElementById('website-url');

  const setError = (input, errorId, message) => {
    const errEl = document.getElementById(errorId);
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      if (errEl) errEl.textContent = message;
    } else {
      input.removeAttribute('aria-invalid');
      if (errEl) errEl.textContent = '';
    }
  };

  [
    [nameInput, 'err-name'],
    [emailInput, 'err-email'],
    [phoneInput, 'err-phone'],
    [descInput, 'err-description']
  ].forEach(([el, errId]) => {
    el?.addEventListener('input', () => setError(el, errId, ''));
  });

  qualificationForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    let firstInvalid = null;

    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      setError(nameInput, 'err-name', t('Veuillez renseigner votre nom complet.'));
      firstInvalid = firstInvalid || nameInput;
    } else {
      setError(nameInput, 'err-name', '');
    }

    const emailVal = emailInput.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setError(emailInput, 'err-email', t('Veuillez saisir une adresse email valide.'));
      firstInvalid = firstInvalid || emailInput;
    } else {
      setError(emailInput, 'err-email', '');
    }

    const phoneVal = phoneInput.value.trim();
    if (phoneVal.replace(/\D/g, '').length < 8) {
      setError(phoneInput, 'err-phone', t('Veuillez indiquer un numéro de téléphone ou WhatsApp joignable.'));
      firstInvalid = firstInvalid || phoneInput;
    } else {
      setError(phoneInput, 'err-phone', '');
    }

    if (!descInput.value.trim() || descInput.value.trim().length < 5) {
      setError(descInput, 'err-description', t('Veuillez saisir votre message (5 caractères minimum).'));
      firstInvalid = firstInvalid || descInput;
    } else {
      setError(descInput, 'err-description', '');
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const clientName = nameInput.value.trim();
    const company = companyInput.value.trim();
    const messageText = descInput.value.trim();

    const fallbackText = [
      `Nom : ${clientName}${company ? ` (${company})` : ''}`,
      `Email : ${emailVal}`,
      `Téléphone : ${phoneVal}`,
      '',
      messageText
    ].join('\n');

    const encodedText = encodeURIComponent(fallbackText);
    const subject = encodeURIComponent(`[Softneer] Message de ${clientName}`);
    if (briefWhatsappLink) briefWhatsappLink.href = `https://wa.me/213777461928?text=${encodedText}`;
    if (briefMailtoLink) briefMailtoLink.href = `mailto:beldimohamedlamine@gmail.com?subject=${subject}&body=${encodedText}`;

    if (submitBtn) submitBtn.disabled = true;
    briefResult.hidden = false;
    if (leadApiStatus) {
      leadApiStatus.hidden = false;
      leadApiStatus.className = 'lead-api-status';
      leadApiStatus.textContent = t('Envoi du message en cours...');
    }

    try {
      const resp = await fetch(`${ROOT_PREFIX}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: clientName,
          company,
          email: emailVal,
          phone: phoneVal,
          description: messageText,
          website_url: honeypotInput?.value || ''
        })
      });
      const data = await resp.json();
      if (resp.ok && data.ok) {
        leadApiStatus.className = 'lead-api-status lead-api-status--ok';
        leadApiStatus.textContent = t(
          'Votre message a bien été enregistré (réf. {id}). Nous vous répondrons rapidement.',
          { id: data.id }
        );
        qualificationForm.reset();
      } else {
        throw new Error(data.error || t('Erreur serveur'));
      }
    } catch {
      leadApiStatus.className = 'lead-api-status lead-api-status--warn';
      leadApiStatus.textContent = t('Mode statique détecté : envoyez directement votre message via WhatsApp ou Email ci-dessous.');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }

    briefResult.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
  });
}

/* --------------------------------------------------------------------------
   9. Stepped Solutions Deck Carousel (#expertise — Calendly-inspired)
   -------------------------------------------------------------------------- */
const solutionsDeck = document.querySelector('[data-solutions-deck]');
if (solutionsDeck) {
  const cards = Array.from(solutionsDeck.querySelectorAll('[data-deck-card]'));
  const dots = Array.from(solutionsDeck.querySelectorAll('[data-deck-dot]'));
  const total = cards.length;
  let activeIdx = 0;
  let autoTimer = null;
  let isPaused = false;
  let touchStartX = null;

  const applyDeckState = (nextIdx) => {
    activeIdx = ((nextIdx % total) + total) % total;

    cards.forEach((card, idx) => {
      const offset = (idx - activeIdx + total) % total;
      card.classList.remove('is-active', 'is-next', 'is-far', 'is-prev');
      if (offset === 0) {
        card.classList.add('is-active');
      } else if (offset === 1) {
        card.classList.add('is-next');
      } else if (offset === total - 1) {
        card.classList.add('is-prev');
      } else {
        card.classList.add('is-far');
      }
    });

    dots.forEach((dot, idx) => {
      const selected = idx === activeIdx;
      dot.classList.remove('is-active');
      void dot.offsetWidth;
      dot.classList.toggle('is-active', selected);
      dot.setAttribute('aria-selected', String(selected));
    });
  };

  const stopAutoAdvance = () => {
    if (autoTimer) {
      window.clearTimeout(autoTimer);
      autoTimer = null;
    }
  };

  const scheduleAutoAdvance = () => {
    stopAutoAdvance();
    if (prefersReducedMotion || isPaused) return;
    autoTimer = window.setTimeout(() => {
      applyDeckState(activeIdx + 1);
      scheduleAutoAdvance();
    }, 5500);
  };

  const goToCard = (idx) => {
    applyDeckState(idx);
    scheduleAutoAdvance();
  };

  cards.forEach((card, idx) => {
    card.addEventListener('click', (event) => {
      if (card.classList.contains('is-active')) return;
      if (event.target.closest('button, a')) return;
      goToCard(idx);
    });
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => goToCard(idx));
  });

  solutionsDeck.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToCard(activeIdx + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToCard(activeIdx - 1);
    }
  });

  solutionsDeck.addEventListener('pointerenter', (event) => {
    if (event.target.closest('.deck-card.is-active')) {
      isPaused = true;
      solutionsDeck.classList.add('is-paused');
      stopAutoAdvance();
    }
  }, true);

  solutionsDeck.addEventListener('pointerleave', (event) => {
    if (event.target.closest('.deck-card.is-active')) {
      isPaused = false;
      solutionsDeck.classList.remove('is-paused');
      scheduleAutoAdvance();
    }
  }, true);

  solutionsDeck.addEventListener(
    'touchstart',
    (event) => {
      touchStartX = event.changedTouches[0]?.clientX ?? null;
    },
    { passive: true }
  );

  solutionsDeck.addEventListener(
    'touchend',
    (event) => {
      if (touchStartX === null) return;
      const endX = event.changedTouches[0]?.clientX ?? touchStartX;
      const diff = touchStartX - endX;
      touchStartX = null;
      if (Math.abs(diff) > 40) {
        goToCard(diff > 0 ? activeIdx + 1 : activeIdx - 1);
      }
    },
    { passive: true }
  );

  applyDeckState(0);
  scheduleAutoAdvance();
}

/* --------------------------------------------------------------------------
   10. Single-Image Zoom Lightbox (produits/sites-web.html)
   -------------------------------------------------------------------------- */
let suppressWallClickUntil = 0;
const siteGalleryModal = document.getElementById('site-gallery-modal');
if (siteGalleryModal) {
  const sgStage = document.getElementById('sg-single-stage');
  const srCloseBtn = siteGalleryModal.querySelector('[data-dialog-sr-close]');
  let lastTrigger = null;

  const openSingleImage = (projectId, triggerEl, startIndex = 0) => {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !project.gallery?.length || !sgStage) return;

    const idx = Math.max(0, Math.min(startIndex, project.gallery.length - 1));
    const item = project.gallery[idx];

    lastTrigger = triggerEl || null;
    sgStage.innerHTML = '';

    const img = document.createElement('img');
    img.src = resolveAssetPath(item.webp || item.fallback);
    img.alt = item.alt || item.title || 'Capture écran';
    img.width = item.width || 1440;
    img.height = item.height || 900;

    sgStage.appendChild(img);
    if (!siteGalleryModal.open) siteGalleryModal.showModal();
  };

  document.addEventListener('click', (event) => {
    if (Date.now() < suppressWallClickUntil) return;
    const cardBtn = event.target.closest('[data-open-site-gallery]');
    if (!cardBtn) return;
    const startIndex = Number.parseInt(cardBtn.dataset.galleryIndex || '0', 10) || 0;
    openSingleImage(cardBtn.dataset.openSiteGallery, cardBtn, startIndex);
  });

  srCloseBtn?.addEventListener('click', () => siteGalleryModal.close());

  siteGalleryModal.addEventListener('click', (event) => {
    if (!event.target.closest('img')) {
      siteGalleryModal.close();
    }
  });

  siteGalleryModal.addEventListener('close', () => {
    if (sgStage) sgStage.innerHTML = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   11. 3D Concave Sphere Dome & Marquee Controller (.sites-wall-stage)
   -------------------------------------------------------------------------- */
const sitesWallStage = document.querySelector('.sites-wall-stage');
if (sitesWallStage && !prefersReducedMotion) {
  const rowItems = Array.from(sitesWallStage.querySelectorAll('.sites-wall-row')).map((row, rowIdx) => {
    const track = row.querySelector('.sites-wall-track');
    const groups = Array.from(row.querySelectorAll('.sites-wall-group'));
    const firstGroup = groups[0] || null;
    const groupCardCount = firstGroup ? firstGroup.querySelectorAll('.sites-wall-card').length : 0;
    const dir = row.classList.contains('sites-wall-row--right') ? 1 : -1;
    const cards = [];
    groups.forEach((group, groupIdx) => {
      Array.from(group.querySelectorAll('.sites-wall-card')).forEach((el, cardIdx) => {
        cards.push({ el, groupIdx, cardIdx, centerInTrack: 0 });
      });
    });
    return { rowEl: row, rowOffset: rowIdx - 1, dir, track, groups, firstGroup, groupCardCount, halfWidth: 0, offset: 0, boostVelocity: 0, isHovered: false, cards };
  });

  sitesWallStage.querySelectorAll('img').forEach((img) => {
    img.draggable = false;
  });

  const findRowItemByTarget = (target) => {
    const rowEl = target?.closest?.('.sites-wall-row');
    return rowEl ? rowItems.find((item) => item.rowEl === rowEl) || null : null;
  };

  const wrapRowOffset = (row) => {
    if (!row.halfWidth) return;
    row.offset = (((row.offset % row.halfWidth) + row.halfWidth) % row.halfWidth) - row.halfWidth;
  };

  let stageWidth = 0;
  let isDragging = false;
  let dragRow = null;
  let didDrag = false;
  let activePointerId = null;
  let dragStartX = 0;
  let lastClientX = 0;
  let lastMoveTs = 0;
  let dragVelocity = 0;
  let rafId = null;
  let lastTs = null;

  const measureWallGeometry = () => {
    stageWidth = sitesWallStage.clientWidth;
    rowItems.forEach((row, idx) => {
      const sampleCard = row.cards[0]?.el;
      const cardWidth = sampleCard ? sampleCard.offsetWidth : 0;
      const groupStyles = row.firstGroup ? window.getComputedStyle(row.firstGroup) : null;
      const gap = groupStyles ? Number.parseFloat(groupStyles.columnGap || groupStyles.gap) || 16 : 16;
      const step = cardWidth + gap;
      row.halfWidth = step * row.groupCardCount;

      if (row.halfWidth > 0 && row.track && row.groups[1]) {
        const neededGroups = Math.max(2, Math.ceil((stageWidth + row.halfWidth) / row.halfWidth));
        while (row.groups.length < neededGroups) {
          const clone = row.groups[1].cloneNode(true);
          const groupIdx = row.groups.length;
          row.track.appendChild(clone);
          row.groups.push(clone);
          clone.querySelectorAll('img').forEach((img) => {
            img.draggable = false;
          });
          Array.from(clone.querySelectorAll('.sites-wall-card')).forEach((el, cardIdx) => {
            row.cards.push({ el, groupIdx, cardIdx, centerInTrack: 0 });
          });
        }
      }

      if (row.halfWidth > 0 && row.offset === 0) {
        const stagger = idx === 1 ? 0.48 : idx === 2 ? 0.18 : 0.05;
        row.offset = -row.halfWidth * stagger;
      }
      for (const item of row.cards) {
        item.centerInTrack = (item.groupIdx * row.groupCardCount + item.cardIdx) * step + cardWidth * 0.5;
      }
    });
  };

  const renderSphereFrame = (ts) => {
    if (lastTs !== null) {
      const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
      const baseSpeed = stageWidth < 768 ? 26 : 38;
      for (const row of rowItems) {
        if (!row.halfWidth) continue;
        if (isDragging && row === dragRow) continue;
        if (Math.abs(row.boostVelocity) > 4) {
          row.offset += row.boostVelocity * dt;
          wrapRowOffset(row);
          row.boostVelocity *= Math.pow(0.08, dt);
        } else {
          row.boostVelocity = 0;
          if (!row.isHovered) {
            row.offset += row.dir * baseSpeed * dt;
            wrapRowOffset(row);
          }
        }
      }
    }
    lastTs = ts;

    const halfStage = stageWidth * 0.5;
    const span = Math.max(stageWidth * 0.52, 180);
    const isNarrow = stageWidth < 768;

    const maxRotY = isNarrow ? 9 : 14;
    const maxRotX = isNarrow ? 3 : 5;
    const depth = isNarrow ? 26 : 52;

    for (const row of rowItems) {
      if (!row.track) continue;
      row.track.style.transform = `translate3d(${row.offset.toFixed(2)}px, 0, 0)`;

      for (const item of row.cards) {
        const cardCenterX = row.offset + item.centerInTrack;
        const nx = Math.max(-1.25, Math.min(1.25, (cardCenterX - halfStage) / span));
        const rotY = (-nx * maxRotY).toFixed(2);
        const rotX = (row.rowOffset * maxRotX).toFixed(2);
        const r2 = Math.min(1, nx * nx * 0.78 + row.rowOffset * row.rowOffset * 0.22);
        const tz = (-depth * (1 - r2)).toFixed(1);
        item.el.style.setProperty(
          '--sphere-tx',
          `translate3d(0, 0, ${tz}px) rotateY(${rotY}deg) rotateX(${rotX}deg)`
        );
      }
    }
  };

  const loop = (ts) => {
    renderSphereFrame(ts);
    rafId = window.requestAnimationFrame(loop);
  };

  const startDomeLoop = () => {
    if (rafId === null) {
      lastTs = null;
      rafId = window.requestAnimationFrame(loop);
    }
  };

  const stopDomeLoop = () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
      lastTs = null;
    }
  };

  sitesWallStage.addEventListener('pointerover', (event) => {
    const hoveredRow = findRowItemByTarget(event.target);
    rowItems.forEach((row) => {
      row.isHovered = row === hoveredRow;
    });
  });

  sitesWallStage.addEventListener('pointerout', (event) => {
    const nextRow = findRowItemByTarget(event.relatedTarget);
    rowItems.forEach((row) => {
      row.isHovered = row === nextRow;
    });
  });

  sitesWallStage.addEventListener('pointerleave', () => {
    rowItems.forEach((row) => {
      row.isHovered = false;
    });
  });

  sitesWallStage.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const targetRow = findRowItemByTarget(event.target);
    if (!targetRow) return;
    dragRow = targetRow;
    isDragging = true;
    didDrag = false;
    activePointerId = event.pointerId;
    dragStartX = event.clientX;
    lastClientX = event.clientX;
    lastMoveTs = performance.now();
    dragVelocity = 0;
    dragRow.boostVelocity = 0;
    sitesWallStage.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (event) => {
    if (!isDragging || !dragRow || event.pointerId !== activePointerId) return;
    const now = performance.now();
    const dx = event.clientX - lastClientX;
    if (Math.abs(event.clientX - dragStartX) > 6) {
      didDrag = true;
    }
    const dt = Math.max(0.008, (now - lastMoveTs) / 1000);
    const instV = dx / dt;
    dragVelocity = dragVelocity * 0.4 + instV * 0.6;
    lastClientX = event.clientX;
    lastMoveTs = now;

    if (dx !== 0) {
      if (dragRow.halfWidth) {
        dragRow.offset += dx;
        wrapRowOffset(dragRow);
      }
      renderSphereFrame(now);
    }
  });

  const endWallDrag = (event) => {
    if (!isDragging || event.pointerId !== activePointerId) return;
    const releasedRow = dragRow;
    isDragging = false;
    dragRow = null;
    activePointerId = null;
    sitesWallStage.classList.remove('is-dragging');

    if (didDrag && releasedRow) {
      suppressWallClickUntil = Date.now() + 260;
      const idleMs = performance.now() - lastMoveTs;
      if (idleMs < 90) {
        releasedRow.boostVelocity = Math.max(-1600, Math.min(1600, dragVelocity));
      }
    }
  };

  window.addEventListener('pointerup', endWallDrag);
  window.addEventListener('pointercancel', endWallDrag);

  measureWallGeometry();
  renderSphereFrame(performance.now());
  window.addEventListener('resize', () => {
    measureWallGeometry();
    renderSphereFrame(performance.now());
  }, { passive: true });
  window.addEventListener('load', () => {
    measureWallGeometry();
    renderSphereFrame(performance.now());
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startDomeLoop();
        } else {
          stopDomeLoop();
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(sitesWallStage);
  } else {
    startDomeLoop();
  }
}

/* --------------------------------------------------------------------------
   12. Website Categories 4-Tab Pill Block (produits/sites-web.html)
   -------------------------------------------------------------------------- */
const sitesTabsRoot = document.querySelector('[data-sites-tabs]');
if (sitesTabsRoot) {
  const tabs = Array.from(sitesTabsRoot.querySelectorAll('[role="tab"]'));
  const panels = Array.from(sitesTabsRoot.querySelectorAll('[role="tabpanel"]'));

  const activateSitesTab = (activeTab) => {
    const targetId = activeTab.getAttribute('aria-controls');
    tabs.forEach((tab) => {
      const isActive = tab === activeTab;
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      tab.tabIndex = isActive ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });
  };

  bindTablistRovingFocus(tabs, (tab) => activateSitesTab(tab));
}

/* --------------------------------------------------------------------------
   13. Bidirectional Scroll-Driven Motion Graphics (#processus)
   -------------------------------------------------------------------------- */
const processSection = document.getElementById('processus');
if (processSection && !prefersReducedMotion) {
  const processSteps = Array.from(processSection.querySelectorAll('.sites-process-step'));
  if (processSteps.length) {
    let processRaf = null;

    const updateProcessMotion = () => {
      processRaf = null;
      const rect = processSection.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.94;
      const end = vh * 0.28;
      const p = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, start - end)));

      processSteps.forEach((step, idx) => {
        const local = Math.max(0, Math.min(1, (p * 1.45 - idx * 0.14) / 0.52));
        const eased = 1 - Math.pow(1 - local, 3);
        step.style.setProperty('--step-progress', eased.toFixed(3));
        step.style.setProperty('--step-y', `${((1 - eased) * 28).toFixed(1)}px`);
        step.style.setProperty('--step-opacity', (0.22 + eased * 0.78).toFixed(3));
        step.style.setProperty('--step-scale', (0.97 + eased * 0.03).toFixed(3));
        step.classList.toggle('is-lit', local > 0.65);
      });
    };

    const scheduleProcessMotion = () => {
      if (processRaf === null) {
        processRaf = window.requestAnimationFrame(updateProcessMotion);
      }
    };

    window.addEventListener('scroll', scheduleProcessMotion, { passive: true });
    window.addEventListener('resize', scheduleProcessMotion, { passive: true });
    updateProcessMotion();
  }
}

/* --------------------------------------------------------------------------
   14. 3D Orbit Image Sphere Showcase (Hero 67 Style — produits/sites-web.html)
   -------------------------------------------------------------------------- */
const orbitStage = document.querySelector('[data-orbit-sphere]');
if (orbitStage) {
  const viewport = orbitStage.querySelector('[data-orbit-viewport]');
  const world = orbitStage.querySelector('[data-orbit-world]');
  const prevBtn = orbitStage.querySelector('[data-orbit-prev]');
  const nextBtn = orbitStage.querySelector('[data-orbit-next]');
  const toggleBtn = orbitStage.querySelector('[data-orbit-toggle]');
  const counterEl = orbitStage.querySelector('[data-orbit-counter]');
  const progressEl = orbitStage.querySelector('[data-orbit-progress]');
  const captionIdxEl = orbitStage.querySelector('[data-orbit-caption-index]');
  const captionTitleEl = orbitStage.querySelector('[data-orbit-caption-title]');
  const focusCard = orbitStage.querySelector('[data-orbit-focus-card]');
  const focusImg = orbitStage.querySelector('[data-orbit-focus-img]');

  const siteOrder = ['pmq-services', 'cabex-certification', 'ahf-consulting'];
  const siteProjects = siteOrder
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p) => p && Array.isArray(p.gallery));

  const items = [];
  const maxLen = Math.max(0, ...siteProjects.map((p) => p.gallery.length));
  for (let i = 0; i < maxLen; i += 1) {
    for (const proj of siteProjects) {
      if (proj.gallery[i]) {
        items.push({
          ...proj.gallery[i],
          siteTitle: proj.title
        });
      }
    }
  }

  if (world && viewport && items.length) {
    const rings = [
      { lat: -50, count: 7 },
      { lat: -25, count: 10 },
      { lat: 0, count: 11 },
      { lat: 25, count: 10 },
      { lat: 50, count: 7 }
    ];

    const tiles = [];
    const primaryTiles = new Array(items.length).fill(null);
    let slotIdx = 0;

    for (const ring of rings) {
      for (let j = 0; j < ring.count; j += 1) {
        const lon = (j / ring.count) * 360 + (Math.abs(ring.lat) === 30 ? 22.5 : 0);
        const itemIndex = slotIdx % items.length;
        const item = items[itemIndex];

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'orbit-tile';
        btn.setAttribute('aria-label', item.title);
        btn.dataset.orbitItem = String(itemIndex);

        const img = document.createElement('img');
        img.src = resolveAssetPath(item.webp || item.src);
        img.alt = item.title;
        img.width = 1440;
        img.height = 900;
        img.decoding = 'async';
        img.draggable = false;
        btn.appendChild(img);
        world.appendChild(btn);

        const tileObj = { el: btn, lat: ring.lat, lon, itemIndex };
        tiles.push(tileObj);

        if (ring.lat === 0 && !primaryTiles[itemIndex]) {
          primaryTiles[itemIndex] = tileObj;
        } else if (!primaryTiles[itemIndex] && Math.abs(ring.lat) === 28) {
          primaryTiles[itemIndex] = tileObj;
        }
        slotIdx += 1;
      }
    }

    let radius = 310;
    let baseZ = -130;
    const updateSphereDimensions = () => {
      const w = orbitStage.clientWidth || 1000;
      const h = orbitStage.clientHeight || 540;
      const isMobile = w < 640;
      radius = isMobile ? Math.min(w * 0.44, h * 0.44, 165) : Math.min(w * 0.42, h * 0.48, 300);
      baseZ = -Math.round(radius * 0.42);
      const tileW = Math.round(radius * 0.50);
      const tileH = Math.round(tileW * 0.75);
      orbitStage.style.setProperty('--orbit-tile-w', `${tileW}px`);
      orbitStage.style.setProperty('--orbit-tile-h', `${tileH}px`);
      orbitStage.style.setProperty('--orbit-perspective', `${Math.round(radius * 2.25)}px`);

      for (const tile of tiles) {
        tile.el.style.transform = `rotateY(${tile.lon}deg) rotateX(${-tile.lat}deg) translateZ(${radius}px)`;
      }
    };

    updateSphereDimensions();

    let rotY = 18;
    let rotX = -6;
    let targetRotY = 18;
    let targetRotX = -6;
    let zoomZ = baseZ;
    let targetZoomZ = baseZ;
    let velY = 0;
    let velX = 0;
    let focusIndex = -1;
    let isDragging = false;
    let didDrag = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = null;

    const pad2 = (n) => String(n).padStart(2, '0');

    const syncFocusUI = () => {
      const isFocused = focusIndex >= 0;
      orbitStage.classList.toggle('is-focused', isFocused);
      if (counterEl) {
        counterEl.textContent = `${pad2(isFocused ? focusIndex + 1 : 0)} / ${pad2(items.length)}`;
      }
      if (progressEl) {
        progressEl.style.width = isFocused ? `${((focusIndex + 1) / items.length) * 100}%` : '0%';
      }
      if (toggleBtn) {
        toggleBtn.textContent = isFocused ? '×' : '+';
        toggleBtn.setAttribute('aria-pressed', isFocused ? 'true' : 'false');
        toggleBtn.setAttribute('aria-label', isFocused ? 'Fermer la vue focus' : 'Ouvrir la vue focus');
      }
      if (captionIdxEl && captionTitleEl) {
        if (isFocused) {
          captionIdxEl.textContent = pad2(focusIndex + 1);
          captionTitleEl.textContent = items[focusIndex].title;
        } else {
          captionIdxEl.textContent = '';
          captionTitleEl.textContent = '';
        }
      }
      const activeTile = isFocused ? primaryTiles[focusIndex] : null;
      for (const tile of tiles) {
        tile.el.classList.toggle('is-active-tile', tile === activeTile);
      }
      if (focusCard && focusImg) {
        if (isFocused) {
          const item = items[focusIndex];
          focusImg.src = resolveAssetPath(item.webp || item.src);
          focusImg.alt = item.title;
          focusCard.hidden = false;
        } else {
          focusCard.hidden = true;
        }
      }
    };

    const focusItem = (idx) => {
      const total = items.length;
      focusIndex = ((idx % total) + total) % total;
      const tile = primaryTiles[focusIndex];
      if (tile) {
        const desiredY = -tile.lon;
        const deltaY = ((((desiredY - rotY) % 360) + 540) % 360) - 180;
        targetRotY = rotY + deltaY;
        targetRotX = tile.lat;
        targetZoomZ = radius * 0.35;
      }
      velX = 0;
      velY = 0;
      syncFocusUI();
    };

    const clearFocus = () => {
      focusIndex = -1;
      targetZoomZ = baseZ;
      syncFocusUI();
    };

    tiles.forEach((tile) => {
      tile.el.addEventListener('click', () => {
        if (didDrag) return;
        if (focusIndex === tile.itemIndex) {
          clearFocus();
          return;
        }
        focusItem(tile.itemIndex);
      });
    });

    if (focusCard) {
      focusCard.addEventListener('click', () => {
        if (focusIndex >= 0) clearFocus();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        focusItem(focusIndex <= 0 ? items.length - 1 : focusIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        focusItem(focusIndex < 0 ? 0 : focusIndex + 1);
      });
    }
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (focusIndex >= 0) {
          clearFocus();
        } else {
          focusItem(0);
        }
      });
    }

    orbitStage.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        focusItem(focusIndex < 0 ? 0 : focusIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        focusItem(focusIndex <= 0 ? items.length - 1 : focusIndex - 1);
      } else if (event.key === 'Escape' && focusIndex >= 0) {
        clearFocus();
      }
    });

    viewport.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      isDragging = true;
      didDrag = false;
      lastX = event.clientX;
      lastY = event.clientY;
      velX = 0;
      velY = 0;
      viewport.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (event) => {
      if (!isDragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        didDrag = true;
        if (focusIndex >= 0) clearFocus();
      }
      lastX = event.clientX;
      lastY = event.clientY;
      velY = dx * 0.24;
      velX = event.pointerType === 'touch' ? 0 : -dy * 0.22;
      rotY += velY;
      rotX = Math.max(-88, Math.min(88, rotX + velX));
      targetRotY = rotY;
      targetRotX = rotX;
    });

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove('is-dragging');
      window.setTimeout(() => {
        didDrag = false;
      }, 60);
    };

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    const tick = () => {
      if (!prefersReducedMotion) {
        if (focusIndex >= 0) {
          rotY += (targetRotY - rotY) * 0.1;
          rotX += (targetRotX - rotX) * 0.1;
          zoomZ += (targetZoomZ - zoomZ) * 0.1;
        } else if (!isDragging) {
          rotY += velY + 0.12;
          rotX = Math.max(-88, Math.min(88, rotX + velX));
          velY *= 0.94;
          velX *= 0.94;
          zoomZ += (baseZ - zoomZ) * 0.1;
        }
        world.style.transform = `translateZ(${zoomZ.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    if (!prefersReducedMotion) {
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            if (entries[0].isIntersecting) {
              if (rafId === null) rafId = window.requestAnimationFrame(tick);
            } else if (rafId !== null) {
              window.cancelAnimationFrame(rafId);
              rafId = null;
            }
          },
          { threshold: 0.05 }
        );
        observer.observe(orbitStage);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    if ('ResizeObserver' in window) {
      new ResizeObserver(updateSphereDimensions).observe(orbitStage);
    } else {
      window.addEventListener('resize', updateSphereDimensions);
    }

    syncFocusUI();
  }
}

/* --------------------------------------------------------------------------
   15. Feature 31 Interactive 4-Step + Image Accordion (#processus)
   -------------------------------------------------------------------------- */
const f31Root = document.querySelector('[data-f31-workflow]');
if (f31Root) {
  const f31Steps = Array.from(f31Root.querySelectorAll('[data-f31-step]'));
  const f31Panels = Array.from(f31Root.querySelectorAll('[data-f31-panel]'));
  let f31Idx = 0;
  let f31Timer = null;

  const setF31Active = (idx) => {
    const total = f31Steps.length;
    if (!total) return;
    f31Idx = ((idx % total) + total) % total;
    f31Steps.forEach((step, i) => {
      const active = i === f31Idx;
      step.classList.toggle('is-active', active);
      step.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    f31Panels.forEach((panel, i) => {
      panel.classList.toggle('is-active', i === f31Idx);
    });
  };

  const stopF31Auto = () => {
    if (f31Timer !== null) {
      window.clearInterval(f31Timer);
      f31Timer = null;
    }
  };

  const startF31Auto = () => {
    if (prefersReducedMotion || f31Timer !== null) return;
    f31Timer = window.setInterval(() => {
      setF31Active(f31Idx + 1);
    }, 5500);
  };

  f31Steps.forEach((step, i) => {
    step.addEventListener('click', () => {
      stopF31Auto();
      setF31Active(i);
    });
  });

  f31Panels.forEach((panel, i) => {
    panel.addEventListener('click', () => {
      stopF31Auto();
      setF31Active(i);
    });
  });

  f31Root.addEventListener('mouseenter', stopF31Auto);
  f31Root.addEventListener('mouseleave', startF31Auto);
  startF31Auto();
}
