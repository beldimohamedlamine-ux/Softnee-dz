import { PROJECTS, SOLUTIONS_MAP } from './data/projects.js';

document.documentElement.classList.add('js-ready');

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
   3. Hero Compact Left-Sliding Diapo with Touch Swipe (index.html)
   -------------------------------------------------------------------------- */
const HERO_SLIDE_META = [
  { badgeClass: 'status-badge--production', badgeLabel: 'En production' },
  { badgeClass: 'status-badge--development', badgeLabel: 'En développement' },
  { badgeClass: 'status-badge--delivered', badgeLabel: 'Déployé' },
  { badgeClass: 'status-badge--delivered', badgeLabel: 'Déployé' },
  { badgeClass: 'status-badge--delivered', badgeLabel: 'Déployé' }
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
    heroBadgeEl.className = `status-badge ${meta.badgeClass}`;
    heroBadgeEl.textContent = meta.badgeLabel;
  }
  heroDots.forEach((dot, i) => {
    const active = i === heroIndex;
    dot.classList.toggle('is-active', active);
    dot.setAttribute('aria-selected', String(active));
  });
  if (heroDemoVideo) {
    if (heroIndex === 0 && !prefersReducedMotion) {
      heroDemoVideo.play().catch(() => {});
    } else {
      heroDemoVideo.pause();
    }
  }
}

function applyHeroTransform(pos, instant = false) {
  if (!heroSliderTrack || !heroTitleTrack) return;
  heroSliderTrack.classList.toggle('no-transition', instant);
  heroTitleTrack.classList.toggle('no-transition', instant);
  const offset = `translate3d(-${pos * 100}%, 0, 0)`;
  heroSliderTrack.style.transform = offset;
  heroTitleTrack.style.transform = offset;
}

function goToHeroSlide(targetIdx, { forceLeftWrap = false } = {}) {
  if (!heroSliderTrack || !heroTitleTrack || heroSnapping) return;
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

if (heroSliderTrack && heroTitleTrack) {
  const firstSlide = heroSliderTrack.firstElementChild;
  const firstTitle = heroTitleTrack.firstElementChild;
  if (firstSlide && firstTitle) {
    const cloneSlide = firstSlide.cloneNode(true);
    cloneSlide.setAttribute('aria-hidden', 'true');
    const cloneVid = cloneSlide.querySelector('video');
    if (cloneVid) {
      cloneVid.removeAttribute('id');
      cloneVid.removeAttribute('autoplay');
    }
    heroSliderTrack.appendChild(cloneSlide);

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
    fallback: './public/assets/images/images%20de%20la%20web%20app%20HRM%2B/Screenshot%202026-12-09%20194256.png',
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
          <a href="./realisations/${project.slug}.html" class="inline-action-link" style="font-size:0.8125rem;">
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
    const radio = document.querySelector(`input[name="solutionType"][value="${solutionKey}"]`);
    if (radio) radio.checked = true;
    if (prefillNote && descriptionField && !descriptionField.value.trim()) {
      descriptionField.value = `${prefillNote}\n\nContexte et besoins principaux : `;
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
   9. Contact Page — Pre-fill, Validation, POST /api/leads & Brief Actions
   -------------------------------------------------------------------------- */
const briefResult = document.getElementById('brief-result');
const briefPreview = document.getElementById('brief-preview');
const briefWhatsappLink = document.getElementById('brief-whatsapp-link');
const briefMailtoLink = document.getElementById('brief-mailto-link');
const briefCopyBtn = document.getElementById('brief-copy-btn');
const leadApiStatus = document.getElementById('lead-api-status');
const submitBtn = document.getElementById('qualification-submit');

if (qualificationForm) {
  const params = new URLSearchParams(window.location.search);
  const reqSol = params.get('solution');
  const reqNote = params.get('note');

  if (reqSol) {
    const radio = qualificationForm.querySelector(`input[name="solutionType"][value="${reqSol}"]`);
    if (radio) radio.checked = true;
  }
  if (reqNote && descriptionField && !descriptionField.value.trim()) {
    descriptionField.value = `${reqNote}\n\nContexte et besoins principaux : `;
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

    const solutionKey = qualificationForm.querySelector('input[name="solutionType"]:checked')?.value || 'erp';
    const solutionLabel = SOLUTIONS_MAP[solutionKey] || solutionKey;
    const budget = qualificationForm.querySelector('input[name="budget"]:checked')?.value || 'Non précisé';
    const timeline = qualificationForm.querySelector('input[name="timeline"]:checked')?.value || 'Non précisé';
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

    if (submitBtn) submitBtn.disabled = true;
    if (leadApiStatus) {
      leadApiStatus.hidden = false;
      leadApiStatus.className = 'lead-api-status';
      leadApiStatus.textContent = 'Enregistrement de votre demande en cours...';
    }

    try {
      const resp = await fetch(`${ROOT_PREFIX}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          solutionType: solutionKey,
          budget,
          timeline,
          name: nameInput.value.trim(),
          company: companyInput.value.trim(),
          email: emailVal,
          phone: phoneVal,
          description: descInput.value.trim(),
          website_url: honeypotInput?.value || ''
        })
      });
      const data = await resp.json();
      if (resp.ok && data.ok) {
        leadApiStatus.className = 'lead-api-status lead-api-status--ok';
        leadApiStatus.textContent = `Demande enregistrée (référence ${data.id}). Vous pouvez aussi l’envoyer directement via WhatsApp ou Email ci-dessous.`;
      } else {
        throw new Error(data.error || 'Erreur serveur');
      }
    } catch {
      leadApiStatus.className = 'lead-api-status lead-api-status--warn';
      leadApiStatus.textContent = 'Serveur de capture indisponible en mode fichier statique : utilisez les boutons WhatsApp, Email ou Copier ci-dessous.';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }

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
