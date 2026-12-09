import { PROJECTS, SOLUTIONS_MAP } from './data/projects.js';

document.documentElement.classList.add('js-ready');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
   2. Scroll Reveal (Subtle, immediate when reduced-motion is enabled)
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
   3. Hero Video Controls & Reduced Motion Respect
   -------------------------------------------------------------------------- */
const heroVideo = document.getElementById('hero-demo-video');
const heroPlayToggle = document.getElementById('hero-play-toggle');
const heroPlayLabel = document.getElementById('hero-play-label');
const heroFullModalBtn = document.getElementById('hero-full-modal-btn');

if (heroVideo && heroPlayToggle && heroPlayLabel) {
  const syncHeroButton = () => {
    const isPaused = heroVideo.paused;
    heroPlayToggle.setAttribute('aria-pressed', String(!isPaused));
    heroPlayLabel.textContent = isPaused ? 'Lire' : 'Pause';
  };

  if (prefersReducedMotion) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
    syncHeroButton();
  }

  heroPlayToggle.addEventListener('click', () => {
    if (heroVideo.paused) {
      heroVideo.play().catch(() => {});
    } else {
      heroVideo.pause();
    }
    syncHeroButton();
  });

  heroVideo.addEventListener('play', syncHeroButton);
  heroVideo.addEventListener('pause', syncHeroButton);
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
    const video = document.createElement('video');
    video.src = item.fullSrc || item.src;
    video.poster = item.poster || './public/assets/images/optimized/hrm-poster-workflow.webp';
    video.width = item.width || 1920;
    video.height = item.height || 1080;
    video.preload = 'metadata';
    video.controls = true;
    video.playsInline = true;
    if (!item.withAudio) {
      video.muted = true;
      video.loop = true;
    }
    video.setAttribute('aria-label', item.alt || item.title);
    lightboxStage.appendChild(video);
    video.play().catch(() => {});
  } else {
    const picture = document.createElement('picture');
    if (item.webp) {
      const source = document.createElement('source');
      source.srcset = item.webp;
      source.type = 'image/webp';
      picture.appendChild(source);
    }
    const img = document.createElement('img');
    img.src = item.fallback || item.webp;
    img.alt = item.alt || item.title;
    img.width = item.width || 1920;
    img.height = item.height || 1080;
    picture.appendChild(img);
    lightboxStage.appendChild(picture);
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

if (heroFullModalBtn) {
  heroFullModalBtn.addEventListener('click', () => {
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
      heroFullModalBtn
    );
  });
}

/* --------------------------------------------------------------------------
   5. Proprietary Products Interactive Stage (HRM+ & Nexére)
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
    caption: 'Extrait 1080p issu de l’application HRM+ : validation hiérarchique N+1/RH, export certifié du registre Art. 156 (horodatage UTC, QR Code, hash SHA-256) et suivi des échéances CNAS.'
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
    caption: 'Séquence dédiée au registre légal Art. 156 (Loi 90-11 & Loi 15-04) : certification cryptographique SHA-256, identifiant UUID, horodatage UTC et alertes d’échéances CNAS.'
  },
  full: {
    type: 'video',
    src: './public/assets/videos/hrm-full-demo.mp4',
    poster: './public/assets/images/optimized/hrm-poster-workflow.webp',
    width: 1920,
    height: 1080,
    muted: false,
    loop: false,
    url: 'hrm-plus.softneer.dz/presentation-complete-audio',
    caption: 'Présentation complète HRM+ avec piste audio (21 secondes, 1080p) : du contrôle de l’Inspection du Travail à la conformité instantanée.'
  },
  analytics: {
    type: 'image',
    webp: './public/assets/images/optimized/hrm-analytics-dashboard.webp',
    fallback: './public/assets/images/images%20de%20la%20web%20app%20HRM%2B/Screenshot%202026-12-09%20194256.png',
    width: 1906,
    height: 1066,
    url: 'hrm-plus.softneer.dz/dashboard/analytics',
    caption: 'Workforce & Talent Analytics : effectifs actifs, départements, demandes en cours, trajectoire d’embauche sur 12 mois et répartition par service.',
    alt: 'Tableau de bord analytique HRM+ montrant les effectifs, la courbe d’embauche sur 12 mois et la répartition par département'
  },
  portal: {
    type: 'image',
    webp: './public/assets/images/optimized/hrm-modular-portal.webp',
    fallback: './public/assets/images/images%20de%20la%20web%20app%20HRM%2B/Screenshot%202026-12-09%20194230.png',
    width: 1774,
    height: 947,
    url: 'hrm-plus.softneer.dz/portal',
    caption: 'Portail unifié HRM+ reliant 8 modules métiers : HR Management, Time & Attendance, Automated Payroll, Leave & Absences, Loans & Advances, Employee Portal, G29/301 bis et ATS.',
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

  if (view.type === 'video') {
    const video = document.createElement('video');
    video.src = view.src;
    video.poster = view.poster;
    video.width = view.width;
    video.height = view.height;
    video.preload = 'metadata';
    video.controls = true;
    video.playsInline = true;
    video.muted = view.muted;
    video.loop = view.loop;
    video.setAttribute('aria-label', view.caption);
    hrmStageViewport.appendChild(video);
    if (view.muted && !prefersReducedMotion) {
      video.play().catch(() => {});
    }
  } else {
    const picture = document.createElement('picture');
    const source = document.createElement('source');
    source.srcset = view.webp;
    source.type = 'image/webp';
    const img = document.createElement('img');
    img.src = view.fallback;
    img.alt = view.alt;
    img.width = view.width;
    img.height = view.height;
    picture.appendChild(source);
    picture.appendChild(img);
    hrmStageViewport.appendChild(picture);
  }
}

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
    withAudio: k === 'full'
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
   6. Showcase / Réalisations Rendering & Filtering
   -------------------------------------------------------------------------- */
const showcaseGrid = document.getElementById('showcase-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

function buildMediaNode(mediaItem) {
  if (mediaItem.type === 'video') {
    const video = document.createElement('video');
    video.src = mediaItem.src;
    video.poster = mediaItem.poster;
    video.width = mediaItem.width;
    video.height = mediaItem.height;
    video.preload = 'metadata';
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.controls = true;
    video.setAttribute('aria-label', mediaItem.alt);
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
  img.alt = mediaItem.alt;
  img.width = mediaItem.width;
  img.height = mediaItem.height;
  img.loading = 'lazy';
  picture.appendChild(img);
  return picture;
}

function createProjectCard(project, index) {
  const card = document.createElement('article');
  card.className = `showcase-card reveal is-visible${index === 0 ? ' showcase-card--featured' : ''}`;
  card.dataset.category = project.category;

  const statusClass =
    project.status === 'production'
      ? 'status-badge--production'
      : project.status === 'development'
        ? 'status-badge--development'
        : 'status-badge--delivered';

  const viewportId = `showcase-viewport-${project.id}`;
  const mediaTabsHtml =
    project.media.length > 1
      ? `<div class="media-switcher" role="tablist" aria-label="Vues de ${project.title}">
          ${project.media
            .map(
              (m, idx) =>
                `<button type="button" class="switch-pill${idx === 0 ? ' is-active' : ''}" id="tab-${project.id}-${idx}" role="tab" aria-selected="${idx === 0}" aria-controls="${viewportId}" tabindex="${idx === 0 ? '0' : '-1'}" data-media-idx="${idx}">${m.tabLabel}</button>`
            )
            .join('')}
        </div>`
      : '';

  const firstMedia = project.media[0];
  const panelRoleAttrs = project.media.length > 1 ? ` role="tabpanel" aria-labelledby="tab-${project.id}-0"` : '';

  card.innerHTML = `
    <div class="showcase-visual">
      ${mediaTabsHtml}
      <div class="app-frame">
        <div class="app-frame-bar">
          <span class="frame-dots" aria-hidden="true"><span></span><span></span><span></span></span>
          <span class="frame-address" data-url-el>${firstMedia.urlLabel}</span>
          <button type="button" class="ctrl-btn" data-zoom-btn style="font-size:0.75rem;">
            Agrandir
          </button>
        </div>
        <div class="frame-viewport" id="${viewportId}"${panelRoleAttrs} data-viewport-el></div>
      </div>
      <p class="media-caption" data-caption-el>${firstMedia.caption}</p>
    </div>

    <div class="showcase-body">
      <div>
        <div class="showcase-top">
          <span class="mono-tag" style="color: var(--color-accent);">${project.categoryLabel}</span>
          <span class="status-badge ${statusClass}">${project.statusLabel}</span>
        </div>
        <h3 class="showcase-title">${project.title}</h3>
        <p class="showcase-sector">${project.client} · ${project.sector}</p>
        <p style="margin-top: 12px; font-size: 0.9375rem; color: var(--text-secondary);">${project.summary}</p>

        <div class="showcase-challenge" style="margin-top: 14px;">
          <strong style="color: var(--text-heading);">Enjeu technique :</strong> ${project.challenge}
        </div>

        <ul class="deliverables-list" style="margin-top: 14px; margin-bottom: 0;">
          ${project.highlights
            .map(
              (item) => `
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>${item}</span>
              </li>`
            )
            .join('')}
        </ul>
      </div>

      <div>
        <div class="tag-row" style="margin-bottom: 14px;">
          ${project.techTags.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
        <div class="showcase-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-inspect-btn>
            Inspecter les médias (${project.media.length})
          </button>
          <button type="button" class="inline-action-link" data-select-solution="${project.solutionTarget}" data-prefill-note="Projet similaire à : ${project.title}" style="background:none;border:0;padding:0;">
            Demander un projet similaire
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
        </div>
      </div>
    </div>
  `;

  const viewportEl = card.querySelector('[data-viewport-el]');
  const urlEl = card.querySelector('[data-url-el]');
  const captionEl = card.querySelector('[data-caption-el]');
  let activeMediaIdx = 0;

  const setCardMedia = (idx) => {
    activeMediaIdx = idx;
    const item = project.media[idx];
    viewportEl.innerHTML = '';
    viewportEl.appendChild(buildMediaNode(item));
    urlEl.textContent = item.urlLabel;
    captionEl.textContent = item.caption;
  };

  setCardMedia(0);

  const tabBtns = card.querySelectorAll('[data-media-idx]');
  bindTablistRovingFocus(tabBtns, (btn) => {
    const idx = Number(btn.dataset.mediaIdx);
    tabBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
      b.tabIndex = active ? 0 : -1;
    });
    if (btn.id) viewportEl.setAttribute('aria-labelledby', btn.id);
    setCardMedia(idx);
  });

  const openCardLightbox = (triggerEl) => {
    openLightbox(
      project.media.map((m) => ({
        ...m,
        title: `${project.title} — ${m.tabLabel}`,
        withAudio: false
      })),
      activeMediaIdx,
      triggerEl
    );
  };

  card.querySelector('[data-zoom-btn]')?.addEventListener('click', (e) => openCardLightbox(e.currentTarget));
  card.querySelector('[data-inspect-btn]')?.addEventListener('click', (e) => openCardLightbox(e.currentTarget));

  return card;
}

if (showcaseGrid) {
  PROJECTS.forEach((project, idx) => {
    showcaseGrid.appendChild(createProjectCard(project, idx));
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

      const cards = showcaseGrid.querySelectorAll('.showcase-card');
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. Pre-fill Qualification Form from Expertise / Product / Showcase CTAs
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
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
    if (!emailValid) {
      setError(emailInput, 'err-email', 'Veuillez saisir une adresse email valide.');
      firstInvalid = firstInvalid || emailInput;
    } else {
      setError(emailInput, 'err-email', '');
    }

    const phoneVal = phoneInput.value.trim();
    const digitsCount = phoneVal.replace(/\D/g, '').length;
    if (digitsCount < 8) {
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
