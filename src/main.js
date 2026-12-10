import { PROJECTS, SOLUTIONS_MAP } from './data/projects.js';

document.documentElement.classList.add('js-ready');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

function buildMediaNode(mediaItem, { autoplayVideo = false } = {}) {
  if (mediaItem.type === 'video') {
    const video = document.createElement('video');
    video.src = mediaItem.src;
    video.poster = mediaItem.poster;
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
    return video;
  }

  const picture = document.createElement('picture');
  if (mediaItem.webp) {
    const source = document.createElement('source');
    source.srcset = mediaItem.webp;
    source.type = 'image/webp';
    picture.appendChild(source);
  }
  const img = document.createElement('img');
  img.src = mediaItem.fallback || mediaItem.webp;
  img.alt = mediaItem.alt || '';
  img.width = mediaItem.width || 1906;
  img.height = mediaItem.height || 1066;
  picture.appendChild(img);
  return picture;
}

/* --------------------------------------------------------------------------
   1. Mobile Menu Drawer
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
   2. Scroll Reveal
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
   3. Hero 4-Slide Auto-Progress Diapo (Plane.so Pattern A)
   -------------------------------------------------------------------------- */
const HERO_SLIDES = [
  {
    type: 'video',
    src: './public/assets/videos/hrm-ui-loop.mp4',
    poster: './public/assets/images/optimized/hrm-poster-workflow.webp',
    width: 1920,
    height: 1080,
    controls: false,
    muted: true,
    loop: true,
    url: 'hrm-plus.softneer.dz/legal-registers/art-156',
    badgeClass: 'status-badge--production',
    badgeLabel: 'En production',
    note: 'Séquence UI 1080p extraite de HRM+ (N+1/RH & Art. 156 SHA-256)',
    alt: 'Démonstration vidéo de l’interface HRM+ : validation N+1/RH et certification SHA-256 du registre Article 156'
  },
  {
    type: 'image',
    webp: './public/assets/images/optimized/nexere-erp-dashboard.webp',
    fallback: './public/assets/images/images%20de%20la%20web%20app%20Nex%C3%A9re/Screenshot%202026-12-09%20201318.png',
    width: 1906,
    height: 1066,
    url: 'app.nexere.dz/dashboard',
    badgeClass: 'status-badge--development',
    badgeLabel: 'En développement',
    note: 'Console R&D de Nexére : KPIs en DZD, stocks, qualité, RH et maintenance GMAO',
    alt: 'Console centrale de l’ERP Nexére en cours de développement'
  },
  {
    type: 'image',
    webp: './public/assets/images/optimized/pmq-thermal-simulator.webp',
    fallback: './public/assets/images/images%20du%20site%20web%20PMQ/Screenshot%202026-12-09%20194038.png',
    width: 1182,
    height: 709,
    url: 'pmq-services.dz/simulateur-thermique',
    badgeClass: 'status-badge--delivered',
    badgeLabel: 'Déployé',
    note: 'Simulateur interactif de cartographie thermique conçu pour PMQ Services',
    alt: 'Simulateur interactif de cartographie thermique sur le site web PMQ Services'
  },
  {
    type: 'image',
    webp: './public/assets/images/optimized/cabex-iso-portal.webp',
    fallback: './public/assets/images/image%20du%20site%20web%20CABEX/Screenshot%202026-12-09%20194509.png',
    width: 1888,
    height: 816,
    url: 'cabex.dz/certification-iso',
    badgeClass: 'status-badge--delivered',
    badgeLabel: 'Déployé',
    note: 'Portail corporate B2B de EURL CAB.EX Certification Algeria',
    alt: 'Portail de certification ISO de EURL CAB.EX Certification Algeria'
  }
];

const heroViewport = document.getElementById('hero-diapo-viewport');
const heroUrlEl = document.getElementById('hero-diapo-url');
const heroBadgeEl = document.getElementById('hero-diapo-badge');
const heroNoteEl = document.getElementById('hero-diapo-note');
const heroTabs = document.querySelectorAll('[data-hero-slide]');
const heroAutoToggle = document.getElementById('hero-auto-toggle');
const heroAutoLabel = document.getElementById('hero-auto-label');
const heroShell = document.getElementById('hero-diapo-shell');

let heroIndex = 0;
let heroAutoEnabled = !prefersReducedMotion;
let heroPausedByInteraction = false;
let heroProgress = 0;
let heroLastTick = performance.now();
const HERO_SLIDE_MS = 7000;

function updateHeroProgressBars(percent) {
  heroTabs.forEach((tab, idx) => {
    const bar = tab.querySelector('.diapo-tab-progress');
    if (bar) {
      bar.style.width = idx === heroIndex ? `${percent}%` : '0%';
    }
  });
}

function setHeroSlide(idx) {
  const slide = HERO_SLIDES[idx];
  if (!slide || !heroViewport) return;
  heroIndex = idx;
  heroProgress = 0;

  heroTabs.forEach((tab, i) => {
    const active = i === idx;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });

  heroViewport.setAttribute('aria-labelledby', `hero-tab-${idx}`);
  heroUrlEl.textContent = slide.url;
  heroNoteEl.textContent = slide.note;
  heroBadgeEl.className = `status-badge ${slide.badgeClass}`;
  heroBadgeEl.textContent = slide.badgeLabel;

  heroViewport.innerHTML = '';
  const node = buildMediaNode(slide, { autoplayVideo: true });
  heroViewport.appendChild(node);
  if (node.tagName === 'VIDEO' && !prefersReducedMotion) {
    node.play().catch(() => {});
  }
  updateHeroProgressBars(0);
}

if (heroTabs.length) {
  if (prefersReducedMotion) {
    const initialVid = document.getElementById('hero-demo-video');
    if (initialVid) {
      initialVid.removeAttribute('autoplay');
      initialVid.pause();
    }
    if (heroAutoLabel) heroAutoLabel.textContent = 'Diapo auto : Manuel';
    if (heroAutoToggle) heroAutoToggle.setAttribute('aria-pressed', 'false');
  }

  bindTablistRovingFocus(heroTabs, (tab) => {
    const idx = Number(tab.getAttribute('data-hero-slide'));
    setHeroSlide(idx);
  });

  heroAutoToggle?.addEventListener('click', () => {
    heroAutoEnabled = !heroAutoEnabled;
    heroAutoToggle.setAttribute('aria-pressed', String(heroAutoEnabled));
    heroAutoLabel.textContent = heroAutoEnabled ? 'Diapo auto : Active' : 'Diapo auto : Pause';
    if (!heroAutoEnabled) updateHeroProgressBars(0);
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

    if (heroAutoEnabled && !heroPausedByInteraction && !document.hidden) {
      heroProgress += (dt / HERO_SLIDE_MS) * 100;
      if (heroProgress >= 100) {
        setHeroSlide((heroIndex + 1) % HERO_SLIDES.length);
      } else {
        updateHeroProgressBars(heroProgress);
      }
    }
    requestAnimationFrame(tickHeroDiapo);
  };
  requestAnimationFrame(tickHeroDiapo);
}

/* --------------------------------------------------------------------------
   4. Accessible Lightbox Modal (Images & HD Video)
   -------------------------------------------------------------------------- */
const lightbox = document.getElementById('media-lightbox');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxStage = document.getElementById('lightbox-stage');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const lightboxNavControls = document.getElementById('lightbox-nav-controls');

let lightboxItems = [];
let lightboxIndex = 0;
let lastTriggerEl = null;

function renderLightboxItem() {
  if (!lightboxStage || !lightboxItems.length) return;
  const item = lightboxItems[lightboxIndex];

  lightboxCounter.textContent = `${String(lightboxIndex + 1).padStart(2, '0')} / ${String(lightboxItems.length).padStart(2, '0')}`;
  lightboxTitle.textContent = item.title || 'Aperçu Softneer';
  lightboxCaption.textContent = item.caption || '';
  lightboxNavControls.hidden = lightboxItems.length <= 1;

  lightboxStage.innerHTML = '';

  if (item.type === 'video') {
    const video = buildMediaNode(
      {
        ...item,
        src: item.fullSrc || item.src,
        muted: !item.withAudio,
        loop: !item.withAudio,
        controls: true
      },
      { autoplayVideo: false }
    );
    lightboxStage.appendChild(video);
    video.play().catch(() => {});
  } else {
    lightboxStage.appendChild(buildMediaNode(item));
  }
}

function openLightbox(items, startIndex = 0, triggerEl = null) {
  if (!lightbox || !items.length) return;
  lightboxItems = items;
  lightboxIndex = startIndex;
  lastTriggerEl = triggerEl || document.activeElement;
  renderLightboxItem();
  lightbox.showModal();
}

function closeLightbox() {
  if (!lightbox || !lightbox.open) return;
  lightbox.close();
}

if (lightbox) {
  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    renderLightboxItem();
  });
  lightboxNext?.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    renderLightboxItem();
  });
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  lightbox.addEventListener('close', () => {
    const activeVideo = lightboxStage.querySelector('video');
    if (activeVideo) activeVideo.pause();
    lightboxStage.innerHTML = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (!lightbox.open) return;
    if (event.key === 'ArrowLeft' && lightboxItems.length > 1) {
      lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
      renderLightboxItem();
    } else if (event.key === 'ArrowRight' && lightboxItems.length > 1) {
      lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
      renderLightboxItem();
    }
  });
}

function openHrmFullAudio(triggerEl) {
  openLightbox(
    [
      {
        title: 'HRM+ — Présentation complète du produit (1080p · Audio)',
        type: 'video',
        src: './public/assets/videos/hrm-full-demo.mp4',
        poster: './public/assets/images/optimized/hrm-poster-sha256.webp',
        width: 1920,
        height: 1080,
        withAudio: true,
        caption: 'Présentation complète HRM+ : validation hiérarchique N+1/RH, certification en 1 clic du registre légal Art. 156 (horodatage UTC, QR Code, SHA-256) et suivi des échéances CNAS.',
        alt: 'Vidéo complète de présentation de l’application SIRH HRM+'
      }
    ],
    0,
    triggerEl
  );
}

document.getElementById('hero-full-modal-btn')?.addEventListener('click', (e) => openHrmFullAudio(e.currentTarget));
document.getElementById('hrm-audio-btn')?.addEventListener('click', (e) => openHrmFullAudio(e.currentTarget));

/* --------------------------------------------------------------------------
   5. Dark Band HRM+ Split Accordion Stepper & Nexére Lightbox
   -------------------------------------------------------------------------- */
const HRM_MEDIA_VIEWS = {
  loop: {
    type: 'video',
    src: './public/assets/videos/hrm-ui-loop.mp4',
    poster: './public/assets/images/optimized/hrm-poster-workflow.webp',
    width: 1920,
    height: 1080,
    muted: true,
    loop: true,
    url: 'hrm-plus.softneer.dz/workflow-n1-art156',
    caption: 'Extrait 1080p issu de l’application HRM+ : validation hiérarchique N+1/RH, certification du registre Art. 156 et alertes CNAS.'
  },
  sha256: {
    type: 'video',
    src: './public/assets/videos/hrm-compliance-sha256.mp4',
    poster: './public/assets/images/optimized/hrm-poster-sha256.webp',
    width: 1920,
    height: 1080,
    muted: true,
    loop: true,
    url: 'hrm-plus.softneer.dz/legal-registers/art-156-sha256',
    caption: 'Focus sur le registre légal Art. 156 (Loi 90-11 & Loi 15-04) : signature SHA-256, UUID, horodatage UTC, QR Code et compte à rebours CNAS.'
  },
  analytics: {
    type: 'image',
    webp: './public/assets/images/optimized/hrm-analytics-dashboard.webp',
    fallback: './public/assets/images/images%20de%20la%20web%20app%20HRM%2B/Screenshot%202026-12-09%20194256.png',
    width: 1906,
    height: 1066,
    url: 'hrm-plus.softneer.dz/dashboard/analytics',
    caption: 'Workforce & Talent Analytics : effectifs actifs, courbe d’embauche sur 12 mois et concentration par département.',
    alt: 'Tableau de bord analytique HRM+ montrant les effectifs, la courbe d’embauche sur 12 mois et la répartition par département'
  },
  portal: {
    type: 'image',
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

  const node = buildMediaNode(view, { autoplayVideo: view.muted });
  hrmStageViewport.appendChild(node);
  if (node.tagName === 'VIDEO' && view.muted && !prefersReducedMotion) {
    node.play().catch(() => {});
  }
}

bindTablistRovingFocus(hrmTabs, (tab) => {
  const key = tab.getAttribute('data-hrm-media');
  hrmTabs.forEach((btn) => {
    const isSelected = btn === tab;
    btn.classList.toggle('is-active', isSelected);
    btn.setAttribute('aria-selected', String(isSelected));
    btn.tabIndex = isSelected ? 0 : -1;
  });
  if (hrmStageViewport && tab.id) {
    hrmStageViewport.setAttribute('aria-labelledby', tab.id);
  }
  renderHrmStage(key);
});

document.getElementById('hrm-open-lightbox-btn')?.addEventListener('click', (e) => {
  const keys = Object.keys(HRM_MEDIA_VIEWS);
  const startIdx = Math.max(0, keys.indexOf(activeHrmKey));
  const items = keys.map((k) => ({
    ...HRM_MEDIA_VIEWS[k],
    title: `HRM+ — ${HRM_MEDIA_VIEWS[k].url}`,
    withAudio: false
  }));
  openLightbox(items, startIdx, e.currentTarget);
});

document.getElementById('nexere-open-lightbox-btn')?.addEventListener('click', (e) => {
  const nexere = PROJECTS.find((p) => p.id === 'nexere-erp');
  if (!nexere) return;
  openLightbox(
    nexere.media.map((m) => ({ ...m, title: nexere.title })),
    0,
    e.currentTarget
  );
});

/* --------------------------------------------------------------------------
   6. Interactive Case-Study Diapo Deck & Thumbnail Strip (Cal.com + Retool)
   -------------------------------------------------------------------------- */
const filterBtns = document.querySelectorAll('[data-filter]');
const showcaseCounter = document.getElementById('showcase-counter');
const showcasePrev = document.getElementById('showcase-prev');
const showcaseNext = document.getElementById('showcase-next');
const projectTabsContainer = document.getElementById('showcase-project-tabs');
const thumbsContainer = document.getElementById('showcase-thumbs');

const deckViewport = document.getElementById('deck-viewport');
const deckUrl = document.getElementById('deck-url');
const deckSubtabs = document.getElementById('deck-subtabs');
const deckCaption = document.getElementById('deck-caption');
const deckCategory = document.getElementById('deck-category');
const deckStatus = document.getElementById('deck-status');
const deckTitle = document.getElementById('deck-title');
const deckSector = document.getElementById('deck-sector');
const deckSummary = document.getElementById('deck-summary');
const deckChallenge = document.getElementById('deck-challenge');
const deckHighlights = document.getElementById('deck-highlights');
const deckTags = document.getElementById('deck-tags');
const deckSimilarBtn = document.getElementById('deck-similar-btn');
const deckZoomBtn = document.getElementById('deck-zoom-btn');

let activeFilter = 'all';
let visibleProjects = [...PROJECTS];
let activeProjectIdx = 0;
let activeSubMediaIdx = 0;

function renderDeckMedia() {
  const project = visibleProjects[activeProjectIdx];
  if (!project || !deckViewport) return;
  const mediaItem = project.media[activeSubMediaIdx] || project.media[0];

  deckUrl.textContent = mediaItem.urlLabel;
  deckCaption.textContent = mediaItem.caption;
  deckViewport.innerHTML = '';
  const node = buildMediaNode(mediaItem, { autoplayVideo: true });
  deckViewport.appendChild(node);
  if (node.tagName === 'VIDEO' && !prefersReducedMotion) {
    node.play().catch(() => {});
  }
}

function renderActiveProject() {
  const project = visibleProjects[activeProjectIdx];
  if (!project) return;
  activeSubMediaIdx = 0;

  if (showcaseCounter) {
    showcaseCounter.textContent = `${String(activeProjectIdx + 1).padStart(2, '0')} / ${String(visibleProjects.length).padStart(2, '0')}`;
  }

  deckCategory.textContent = project.categoryLabel;
  deckStatus.textContent = project.statusLabel;
  deckStatus.className = `status-badge ${
    project.status === 'production'
      ? 'status-badge--production'
      : project.status === 'development'
        ? 'status-badge--development'
        : 'status-badge--delivered'
  }`;
  deckTitle.textContent = project.title;
  deckSector.textContent = `${project.client} · ${project.sector}`;
  deckSummary.textContent = project.summary;
  deckChallenge.textContent = project.challenge;

  deckHighlights.innerHTML = project.highlights
    .map(
      (h) => `
      <li>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>${h}</span>
      </li>`
    )
    .join('');

  deckTags.innerHTML = project.techTags.map((t) => `<span class="tech-tag">${t}</span>`).join('');
  deckSimilarBtn.setAttribute('data-select-solution', project.solutionTarget);
  deckSimilarBtn.setAttribute('data-prefill-note', `Projet similaire à : ${project.title}`);

  // Render sub-screen tabs
  deckSubtabs.innerHTML = '';
  if (project.media.length > 1) {
    deckSubtabs.hidden = false;
    project.media.forEach((m, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `segmented-pill${idx === 0 ? ' is-active' : ''}`;
      btn.id = `deck-subtab-${project.id}-${idx}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.setAttribute('aria-controls', 'deck-viewport');
      btn.tabIndex = idx === 0 ? 0 : -1;
      btn.textContent = m.tabLabel;
      deckSubtabs.appendChild(btn);
    });
    const subButtons = deckSubtabs.querySelectorAll('[role="tab"]');
    bindTablistRovingFocus(subButtons, (btn, idx) => {
      activeSubMediaIdx = idx;
      subButtons.forEach((b) => {
        const selected = b === btn;
        b.classList.toggle('is-active', selected);
        b.setAttribute('aria-selected', String(selected));
        b.tabIndex = selected ? 0 : -1;
      });
      deckViewport.setAttribute('aria-labelledby', btn.id);
      renderDeckMedia();
    });
    deckViewport.setAttribute('aria-labelledby', subButtons[0].id);
  } else {
    deckSubtabs.hidden = true;
    deckViewport.removeAttribute('aria-labelledby');
  }

  // Sync top pill track & bottom thumbnail strip active state
  projectTabsContainer?.querySelectorAll('[role="tab"]').forEach((btn, idx) => {
    const active = idx === activeProjectIdx;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
    btn.tabIndex = active ? 0 : -1;
  });

  thumbsContainer?.querySelectorAll('.thumb-tile').forEach((tile) => {
    tile.classList.toggle('is-active', tile.dataset.projectId === project.id);
  });

  renderDeckMedia();
}

function buildShowcaseControls() {
  if (!projectTabsContainer || !thumbsContainer) return;

  projectTabsContainer.innerHTML = '';
  visibleProjects.forEach((p, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `segmented-pill${idx === activeProjectIdx ? ' is-active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(idx === activeProjectIdx));
    btn.tabIndex = idx === activeProjectIdx ? 0 : -1;
    btn.textContent = p.title.split(' — ')[0];
    projectTabsContainer.appendChild(btn);
  });

  bindTablistRovingFocus(projectTabsContainer.querySelectorAll('[role="tab"]'), (_btn, idx) => {
    activeProjectIdx = idx;
    renderActiveProject();
  });

  // Update thumbnails visibility
  thumbsContainer.querySelectorAll('.thumb-tile').forEach((tile) => {
    const match = activeFilter === 'all' || tile.dataset.category === activeFilter;
    tile.hidden = !match;
  });

  renderActiveProject();
}

if (thumbsContainer) {
  PROJECTS.forEach((p) => {
    const thumbMedia = p.media.find((m) => m.type === 'image') || p.media[0];
    const thumbSrc = thumbMedia.webp || thumbMedia.poster;
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'thumb-tile';
    tile.dataset.projectId = p.id;
    tile.dataset.category = p.category;
    tile.innerHTML = `
      <div class="thumb-img-wrap">
        <img src="${thumbSrc}" alt="Aperçu ${p.title}" width="${thumbMedia.width || 1906}" height="${thumbMedia.height || 1066}" loading="lazy">
      </div>
      <span class="thumb-title">${p.title.split(' — ')[0]}</span>
      <span class="thumb-sub">${p.statusLabel}</span>
    `;
    tile.addEventListener('click', () => {
      const idx = visibleProjects.findIndex((vp) => vp.id === p.id);
      if (idx >= 0) {
        activeProjectIdx = idx;
        renderActiveProject();
      }
    });
    thumbsContainer.appendChild(tile);
  });

  buildShowcaseControls();

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      visibleProjects =
        activeFilter === 'all'
          ? [...PROJECTS]
          : PROJECTS.filter((p) => p.category === activeFilter);
      activeProjectIdx = 0;
      buildShowcaseControls();
    });
  });

  showcasePrev?.addEventListener('click', () => {
    activeProjectIdx = (activeProjectIdx - 1 + visibleProjects.length) % visibleProjects.length;
    renderActiveProject();
  });

  showcaseNext?.addEventListener('click', () => {
    activeProjectIdx = (activeProjectIdx + 1) % visibleProjects.length;
    renderActiveProject();
  });

  deckZoomBtn?.addEventListener('click', (e) => {
    const project = visibleProjects[activeProjectIdx];
    if (!project) return;
    openLightbox(
      project.media.map((m) => ({
        ...m,
        title: `${project.title} — ${m.tabLabel}`,
        withAudio: false
      })),
      activeSubMediaIdx,
      e.currentTarget
    );
  });
}

// Jump from WorkOS 5-tile systems strip directly to the selected project in the Diapo
document.querySelectorAll('[data-jump-project]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-jump-project');
    if (activeFilter !== 'all') {
      activeFilter = 'all';
      visibleProjects = [...PROJECTS];
      filterBtns.forEach((b) => {
        const isAll = b.dataset.filter === 'all';
        b.classList.toggle('is-active', isAll);
        b.setAttribute('aria-pressed', String(isAll));
      });
      buildShowcaseControls();
    }
    const idx = visibleProjects.findIndex((p) => p.id === targetId);
    if (idx >= 0) {
      activeProjectIdx = idx;
      renderActiveProject();
    }
    document.getElementById('realisations')?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  });
});

/* --------------------------------------------------------------------------
   7. Pre-fill Qualification Form
   -------------------------------------------------------------------------- */
const qualificationSection = document.getElementById('qualification');
const descriptionField = document.getElementById('client-description');

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-select-solution]');
  if (!trigger) return;

  const solutionKey = trigger.getAttribute('data-select-solution');
  const prefillNote = trigger.getAttribute('data-prefill-note');
  const radio = document.querySelector(`input[name="solutionType"][value="${solutionKey}"]`);
  if (radio) radio.checked = true;

  if (prefillNote && descriptionField && !descriptionField.value.trim()) {
    descriptionField.value = `${prefillNote}\n\nContexte et besoins principaux : `;
  }

  qualificationSection?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  setTimeout(() => {
    document.getElementById('client-name')?.focus({ preventScroll: true });
  }, prefersReducedMotion ? 0 : 300);
});

/* --------------------------------------------------------------------------
   8. Copy Buttons (Email & Phone)
   -------------------------------------------------------------------------- */
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy');
    if (!text) return;
    const original = btn.textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'Copié';
    } catch {
      btn.textContent = text;
    }
    setTimeout(() => {
      btn.textContent = original;
    }, 1800);
  });
});

/* --------------------------------------------------------------------------
   9. Qualification Form Validation & Brief Compilation
   -------------------------------------------------------------------------- */
const form = document.getElementById('qualification-form');
const briefResult = document.getElementById('brief-result');
const briefPreview = document.getElementById('brief-preview');
const briefWhatsappLink = document.getElementById('brief-whatsapp-link');
const briefMailtoLink = document.getElementById('brief-mailto-link');
const briefCopyBtn = document.getElementById('brief-copy-btn');

if (form) {
  const nameInput = document.getElementById('client-name');
  const companyInput = document.getElementById('client-company');
  const emailInput = document.getElementById('client-email');
  const phoneInput = document.getElementById('client-phone');
  const descInput = document.getElementById('client-description');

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

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let firstInvalid = null;

    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      setError(nameInput, 'err-name', 'Veuillez renseigner votre nom complet.');
      firstInvalid = firstInvalid || nameInput;
    } else {
      setError(nameInput, 'err-name', '');
    }

    const emailVal = emailInput.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setError(emailInput, 'err-email', 'Veuillez saisir une adresse email valide.');
      firstInvalid = firstInvalid || emailInput;
    } else {
      setError(emailInput, 'err-email', '');
    }

    const phoneVal = phoneInput.value.trim();
    if (phoneVal.replace(/\D/g, '').length < 8) {
      setError(phoneInput, 'err-phone', 'Veuillez indiquer un numéro de téléphone ou WhatsApp joignable.');
      firstInvalid = firstInvalid || phoneInput;
    } else {
      setError(phoneInput, 'err-phone', '');
    }

    if (!descInput.value.trim() || descInput.value.trim().length < 15) {
      setError(descInput, 'err-description', 'Décrivez votre besoin en au moins 15 caractères.');
      firstInvalid = firstInvalid || descInput;
    } else {
      setError(descInput, 'err-description', '');
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const solutionKey = form.querySelector('input[name="solutionType"]:checked')?.value || 'erp';
    const solutionLabel = SOLUTIONS_MAP[solutionKey] || solutionKey;
    const budget = form.querySelector('input[name="budget"]:checked')?.value || 'Non précisé';
    const timeline = form.querySelector('input[name="timeline"]:checked')?.value || 'Non précisé';
    const company = companyInput.value.trim() || 'Non précisée';

    const compiledBrief = [
      '=== DEMANDE DE QUALIFICATION PROJET — SOFTNEER ===',
      `Solution     : ${solutionLabel}`,
      `Budget       : ${budget}`,
      `Délai        : ${timeline}`,
      `Contact      : ${nameInput.value.trim()} (${company})`,
      `Email        : ${emailVal}`,
      `Téléphone    : ${phoneVal}`,
      '--------------------------------------------------',
      'Description du besoin :',
      descInput.value.trim()
    ].join('\n');

    briefPreview.textContent = compiledBrief;
    briefResult.hidden = false;

    const encodedText = encodeURIComponent(compiledBrief);
    const subject = encodeURIComponent(`[Softneer] Qualification Projet — ${solutionLabel}`);
    briefWhatsappLink.href = `https://wa.me/213777481928?text=${encodedText}`;
    briefMailtoLink.href = `mailto:beldimohamedlamine@gmail.com?subject=${subject}&body=${encodedText}`;

    briefResult.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
  });

  briefCopyBtn?.addEventListener('click', async () => {
    const text = briefPreview.textContent || '';
    const original = briefCopyBtn.textContent;
    try {
      await navigator.clipboard.writeText(text);
      briefCopyBtn.textContent = 'Brief copié';
    } catch {
      briefCopyBtn.textContent = 'Copie manuelle requise';
    }
    setTimeout(() => {
      briefCopyBtn.textContent = original;
    }, 2000);
  });
}
