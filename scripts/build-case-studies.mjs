import fs from 'node:fs';
import path from 'node:path';
import { PROJECTS } from '../src/data/projects.js';

const OUT_BASE = path.join(process.cwd(), 'produits');

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function prefixPath(p) {
  if (!p) return '';
  return p.startsWith('./') ? `../../${p.slice(2)}` : p;
}

for (const project of PROJECTS.filter((p) => p.category === 'erp')) {
  const subDir = 'web-apps';
  const outDir = path.join(OUT_BASE, subDir);
  fs.mkdirSync(outDir, { recursive: true });
  const ogImageMap = {
    'hrm-plus': 'https://beldimohamedlamine-ux.github.io/Softneer-dz/public/assets/images/og/og-hrm-plus.jpg',
    'nexere-erp': 'https://beldimohamedlamine-ux.github.io/Softneer-dz/public/assets/images/og/og-nexere.jpg'
  };
  const ogImage = ogImageMap[project.id] || 'https://beldimohamedlamine-ux.github.io/Softneer-dz/public/assets/images/og/og-softneer.jpg';
  const canonicalUrl = `https://beldimohamedlamine-ux.github.io/Softneer-dz/produits/${subDir}/${esc(project.slug)}.html`;
  const statusClass =
    project.status === 'production'
      ? 'status-badge--production'
      : project.status === 'development'
        ? 'status-badge--development'
        : 'status-badge--delivered';

  const jsonLd =
    project.id === 'hrm-plus'
      ? `
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "HRM+",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "description": "${esc(project.summary)}",
    "publisher": { "@type": "Organization", "name": "Softneer" }
  }
  </script>`
      : '';

  const slidesHtml = project.media
    .map((m, idx) => {
      const stageHtml =
        m.type === 'video'
          ? `<video src="${prefixPath(m.inlineSrc || m.src)}" poster="${prefixPath(m.poster)}" width="${m.width}" height="${m.height}" preload="metadata" controls muted loop playsinline aria-label="${esc(m.alt)}">${m.subtitlesFr ? `<track kind="subtitles" srclang="fr" label="Français" src="${prefixPath(m.subtitlesFr)}">` : ''}</video>`
          : `<picture>${m.avif ? `<source srcset="${prefixPath(m.avif)}" type="image/avif">` : ''}<source srcset="${prefixPath(m.webp)}" type="image/webp"><img src="${prefixPath(m.fallback)}" alt="${esc(m.alt)}" width="${m.width}" height="${m.height}" decoding="async"></picture>`;

      const stateClass = idx === 0 ? ' is-active-slide' : ' is-next-slide';

      return `
          <div class="case-carousel-slide${stateClass}" data-slide-label="${esc(m.tabLabel)}" data-slide-caption="${esc(m.caption)}">
            <div class="diapo-bezel diapo-bezel--full" data-tilt-3d="subtle" style="padding:10px;">
              <div class="app-window">
                <div class="app-window-bar">
                  <span class="frame-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                  <span class="frame-address">${esc(m.urlLabel)}</span>
                  <button type="button" class="ctrl-btn" data-open-project="${esc(project.id)}" data-open-media="${esc(m.id)}" style="font-size:0.75rem;">
                    Agrandir
                  </button>
                </div>
                <div class="frame-viewport">${stageHtml}</div>
              </div>
            </div>
          </div>`;
    })
    .join('\n');

  const firstMedia = project.media[0];
  const totalSlidesStr = String(project.media.length).padStart(2, '0');
  const hasMultipleSlides = project.media.length > 1;

  const pillsHtml = hasMultipleSlides
    ? `
          <div class="case-carousel-pills" role="tablist" aria-label="Sélection des vues de ${esc(project.title)}">
            ${project.media
              .map(
                (m, idx) =>
                  `<button type="button" class="case-carousel-pill${idx === 0 ? ' is-active' : ''}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}" data-carousel-goto="${idx}">${esc(m.tabLabel)}</button>`
              )
              .join('')}
          </div>`
    : '';

  const controlsHtml = hasMultipleSlides
    ? `
            <div class="case-carousel-controls">
              <button type="button" class="ctrl-btn" data-carousel-prev aria-label="Vue précédente">←</button>
              <span class="case-carousel-counter" data-carousel-counter>01 / ${totalSlidesStr}</span>
              <button type="button" class="ctrl-btn" data-carousel-next aria-label="Vue suivante">→</button>
            </div>`
    : `
            <div class="case-carousel-controls">
              <span class="case-carousel-counter">01 / 01</span>
            </div>`;

  const mediaCarouselHtml = `
        <div class="case-carousel" data-case-carousel>
          <div class="case-carousel-viewport">
            <div class="case-carousel-track">
              ${slidesHtml}
            </div>
          </div>
          <div class="case-carousel-bar">
            <div class="case-carousel-meta">
              <span class="mono-tag" data-carousel-label style="color:var(--color-eyebrow);font-size:0.7rem;">${esc(firstMedia.tabLabel)}</span>
              <p class="case-carousel-caption" data-carousel-caption>${esc(firstMedia.caption)}</p>
            </div>
            ${controlsHtml}
          </div>
          ${pillsHtml}
        </div>`;

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(project.title)} — Étude de Cas Softneer</title>
  <meta name="description" content="${esc(project.summary)}">
  <link rel="canonical" href="${canonicalUrl}">
  <meta property="og:site_name" content="Softneer">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="fr_DZ">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:title" content="${esc(project.title)} — Softneer">
  <meta property="og:description" content="${esc(project.summary)}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(project.title)} — Softneer">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(project.title)} — Softneer">
  <meta name="twitter:description" content="${esc(project.summary)}">
  <meta name="twitter:image" content="${ogImage}">
  <meta name="twitter:image:alt" content="${esc(project.title)} — Softneer">
  <link rel="icon" type="image/png" href="../../public/assets/brand/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../src/styles/tokens.css">
  <link rel="stylesheet" href="../../src/styles/base.css">
  <link rel="stylesheet" href="../../src/styles/layout.css">
  <link rel="stylesheet" href="../../src/styles/components.css">${jsonLd}
</head>
<body data-root-prefix="../..">
  <a class="skip-link" href="#main-content">Aller au contenu principal</a>

  <header class="site-header">
    <div class="header-bar">
      <a href="../../index.html" class="brand-lockup" aria-label="Softneer — Accueil">
        <img src="../../public/assets/brand/logo-mark.png" alt="Emblème réseau Softneer" class="brand-mark" width="32" height="32">
        <span class="brand-wordmark-wrap">
          <img src="../../public/assets/brand/logo-wordmark-dark.png" alt="Softneer" class="brand-wordmark" width="104" height="14">
          <span class="brand-sub">Software &amp; Network Solutions</span>
        </span>
      </a>

      <nav class="primary-nav" aria-label="Navigation principale">
        <a href="../../index.html">Accueil</a>
        <div class="nav-dropdown" data-nav-dropdown>
          <button type="button" class="nav-dropdown-trigger is-active" aria-expanded="false" aria-haspopup="true">
            <span>Produits</span>
            <svg class="nav-dropdown-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="nav-dropdown-menu" role="region" aria-label="Catégories de produits">
            <div class="nav-submenu-wrap" data-nav-submenu>
              <button type="button" class="nav-dropdown-item is-active" aria-expanded="false" aria-haspopup="true">
                <span>Web Apps</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
              <div class="nav-submenu" role="region" aria-label="Sous-pages Web Apps">
                <a href="../../produits/web-apps/hrm-plus.html" class="nav-sub-item"${project.slug === 'hrm-plus' ? ' aria-current="page"' : ''}><span>HRM+</span><span class="nav-sub-meta">RH &amp; Paie · En prod</span></a>
                <a href="../../produits/web-apps/nexere-erp.html" class="nav-sub-item"${project.slug === 'nexere-erp' ? ' aria-current="page"' : ''}><span>Nexére</span><span class="nav-sub-meta">Big ERP · Coming Soon</span></a>
              </div>
            </div>
            <a href="../sites-web.html" class="nav-dropdown-item">
              <span>Sites Web</span>
              <span class="nav-sub-meta">Exemples</span>
            </a>
          </div>
        </div>
        <a href="../../contact.html">Contact</a>
      </nav>

      <div class="header-actions">
        <a href="../../produits/web-apps/hrm-plus.html" class="btn btn-secondary btn-sm">Démo HRM+</a>
        <a href="../../contact.html?solution=${esc(project.solutionTarget)}" class="btn btn-primary btn-sm">Démarrer un projet</a>
      </div>

      <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Ouvrir le menu de navigation">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>
    </div>

    <div class="mobile-drawer" id="mobile-drawer" hidden>
      <nav class="mobile-drawer-links" aria-label="Navigation mobile">
        <a href="../../index.html">Accueil &amp; Services</a>
        <details class="mobile-nav-group" open>
          <summary class="mobile-nav-summary is-active">
            <span>Produits</span>
            <svg class="mobile-nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </summary>
          <div class="mobile-nav-sublist">
            <details class="mobile-nav-subgroup" open>
              <summary class="is-active">
                <span>Web Apps</span>
                <svg class="mobile-nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </summary>
              <div class="mobile-nav-sublist">
                <a href="../../produits/web-apps/hrm-plus.html"${project.slug === 'hrm-plus' ? ' aria-current="page"' : ''}>HRM+ (RH &amp; Paie)</a>
                <a href="../../produits/web-apps/nexere-erp.html"${project.slug === 'nexere-erp' ? ' aria-current="page"' : ''}>Nexére (ERP · Coming Soon)</a>
              </div>
            </details>
            <a href="../sites-web.html">Sites Web &amp; Exemples</a>
          </div>
        </details>
        <a href="../../contact.html">Contact &amp; Qualification</a>
      </nav>
      <div class="mobile-drawer-actions">
        <a href="../../produits/web-apps/hrm-plus.html" class="btn btn-secondary">Voir la démo HRM+</a>
        <a href="../../contact.html?solution=${esc(project.solutionTarget)}" class="btn btn-primary">Démarrer un projet</a>
      </div>
    </div>
  </header>

  <main id="main-content">
    <section class="page-hero">
      <div class="arch-rail">
        <div class="container">
          <div class="page-hero-inner">
            <a href="../../index.html" class="inline-action-link" style="min-height:auto;">← Retour à l’accueil</a>
            <div style="display:flex;align-items:center;flex-wrap:wrap;gap:10px;">
              <span class="status-badge ${statusClass}">${esc(project.statusLabel)}</span>
              <span class="mono-tag" style="color:var(--color-eyebrow);">${esc(project.categoryLabel)}</span>
            </div>
            <h1 class="page-hero-title">${esc(project.title)}</h1>
            <p class="two-tone">
              <strong>${esc(project.client)} · ${esc(project.sector)}.</strong>
              ${esc(project.summary)}
            </p>
          </div>
        </div>
      </div>
    </section>

    <div class="grid-divider"><div class="grid-divider-rail"><span class="crosshair crosshair--left" aria-hidden="true"></span><span class="crosshair crosshair--right" aria-hidden="true"></span></div></div>

    <!-- Key Metrics & Case-Study Breakdown -->
    <section class="section-block" style="background:var(--bg-subtle);">
      <div class="arch-rail">
        <div class="container">
          <div class="spec-grid-3" style="margin-bottom:var(--space-8);">
            ${project.metrics
              .map(
                (m) => `
              <div class="module-cell" style="background:var(--white);">
                <span class="mono-tag" style="color:var(--color-eyebrow);font-size:0.7rem;">${esc(m.label)}</span>
                <strong style="font-size:1.125rem;color:var(--text-heading);">${esc(m.value)}</strong>
              </div>`
              )
              .join('')}
          </div>

          <div class="spec-grid-2" style="margin-bottom:var(--space-8);">
            <article class="arch-card">
              <span class="mono-tag" style="color:var(--color-eyebrow);">01 · CONTEXTE &amp; PROBLÉMATIQUE</span>
              <h2 style="font-size:1.125rem;font-weight:600;">Enjeux opérationnels initiaux</h2>
              <p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.6;">${esc(project.context)}</p>
              <p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.6;"><strong>Problème ciblé :</strong> ${esc(project.problem)}</p>
            </article>

            <article class="arch-card">
              <span class="mono-tag" style="color:var(--color-eyebrow);">02 · SOLUTION &amp; RÉSULTAT</span>
              <h2 style="font-size:1.125rem;font-weight:600;">Architecture déployée</h2>
              <p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.6;">${esc(project.solution)}</p>
              <p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.6;"><strong>Résultat :</strong> ${esc(project.result)}</p>
            </article>
          </div>

          <article class="arch-card">
            <span class="mono-tag" style="color:var(--color-eyebrow);">03 · STACK &amp; CAPACITÉS LIVRÉES</span>
            <ul class="deliverables-list">
              ${project.highlights
                .map(
                  (h) => `
                <li>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  <span>${esc(h)}</span>
                </li>`
                )
                .join('')}
            </ul>
            <div class="tag-row" style="padding-top:8px;">
              ${project.techTags.map((t) => `<span class="tech-tag">${esc(t)}</span>`).join('')}
            </div>
          </article>

          ${
            project.modules?.length
              ? `
          <div style="margin-top:var(--space-8);">
            <span class="eyebrow">Architecture Applicative · 6 Grands Modules</span>
            <h2 class="section-title" style="margin-bottom:16px;">Périmètre complet de l’application HRM+.</h2>
            <div class="hrm-modules-grid">
              ${project.modules
                .map(
                  (mod) => `
              <article class="hrm-module-card">
                <span class="mono-tag" style="color:var(--color-eyebrow);font-size:0.7rem;">${esc(mod.code)}</span>
                <h3 class="hrm-module-title">${esc(mod.title)}</h3>
                <p class="hrm-module-desc">${esc(mod.desc)}</p>
              </article>`
                )
                .join('')}
            </div>
          </div>`
              : ''
          }
        </div>
      </div>
    </section>

    <div class="grid-divider"><div class="grid-divider-rail"><span class="crosshair crosshair--left" aria-hidden="true"></span><span class="crosshair crosshair--right" aria-hidden="true"></span></div></div>

    <!-- Media Captures & Video Gallery -->
    <section class="section-block">
      <div class="arch-rail">
        <div class="container">
          <div class="section-header">
            <span class="eyebrow">Écrans &amp; Démonstrations</span>
            <h2 class="section-title">Vues authentiques du système.</h2>
          </div>

          ${mediaCarouselHtml}

          <div class="cta-banner">
            <div class="cta-banner-copy">
              <h2 style="font-size:1.375rem;font-weight:600;">${
                project.id === 'nexere-erp'
                  ? 'Soyez informé du lancement et de la bêta privée Nexére ERP'
                  : 'Planifiez une démonstration complète de HRM+ pour vos équipes'
              }</h2>
              <p style="font-size:0.9375rem;color:var(--text-muted);">
                Qualifiez votre projet en quelques clics pour recevoir une réponse technique sous 24 à 48h ouvrées.
              </p>
            </div>
            <div class="cta-banner-actions">
              <button type="button" class="btn btn-primary" data-select-solution="${esc(project.solutionTarget)}" data-prefill-note="${
                project.id === 'nexere-erp'
                  ? 'Demande de notification / accès bêta pour Nexére ERP (Coming Soon)'
                  : `Demande de démonstration : ${esc(project.title)}`
              }">
                ${project.id === 'nexere-erp' ? 'Être prévenu au lancement →' : 'Réserver une démo →'}
              </button>
              <a href="../sites-web.html" class="btn btn-secondary">Découvrir nos Sites Web</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="../../index.html" class="brand-lockup" aria-label="Softneer — Accueil" style="margin-bottom:14px;">
            <img src="../../public/assets/brand/logo-mark.png" alt="Emblème Softneer" class="brand-mark" width="32" height="32">
            <span class="brand-wordmark-wrap">
              <img src="../../public/assets/brand/logo-wordmark-light.png" alt="Softneer" class="brand-wordmark" width="104" height="14">
              <span class="brand-sub" style="color:var(--text-on-dark-muted);">Software &amp; Network Solutions</span>
            </span>
          </a>
          <p style="font-size:0.875rem;color:var(--text-on-dark-muted);max-width:34ch;line-height:1.6;">
            Architecture et développement d’applications web métier, logiciels RH/Paie, ERP et plateformes corporate B2B.
          </p>
        </div>

        <div>
          <h3 class="footer-heading">Pages</h3>
          <ul class="footer-links">
            <li><a href="../../index.html">Accueil &amp; Services</a></li>
            <li><a href="../../contact.html">Contact &amp; Qualification</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Produits &amp; Légal</h3>
          <ul class="footer-links">
            <li><a href="../../produits/web-apps/hrm-plus.html">HRM+ (RH, Paie &amp; Biométrie)</a></li>
            <li><a href="../../produits/web-apps/nexere-erp.html">Nexére (Big ERP · Coming Soon)</a></li>
            <li><a href="../sites-web.html">Sites Web &amp; Exemples</a></li>
            <li><a href="../../mentions-legales.html">Mentions légales</a></li>
            <li><a href="../../confidentialite.html">Politique de confidentialité</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Direction Technique</h3>
          <ul class="footer-links">
            <li><span style="color:var(--white);font-weight:600;">BELDI Mohamed Lamine</span></li>
            <li><a href="mailto:beldimohamedlamine@gmail.com">beldimohamedlamine@gmail.com</a></li>
            <li><a href="tel:+213777481928">+213 777 48 19 28</a></li>
            <li><a href="https://wa.me/213777481928" target="_blank" rel="noopener noreferrer">WhatsApp Direct</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 Softneer — Software &amp; Network Solutions. Tous droits réservés.</span>
        <span class="mono-tag" style="color:var(--text-on-dark-muted);">Architecture Web &amp; ERP · Algérie</span>
      </div>
    </div>
  </footer>

  <!-- Accessible Pure Media Popup -->
  <dialog id="media-lightbox" class="pure-media-dialog" aria-label="Aperçu média plein écran">
    <button type="button" class="sr-only" data-dialog-sr-close>Fermer l’aperçu média</button>
    <div class="pure-media-stage" id="lightbox-stage"></div>
  </dialog>

  <script type="module" src="../../src/main.js"></script>
</body>
</html>
`;

  fs.writeFileSync(path.join(outDir, `${project.slug}.html`), html, 'utf8');
  console.log(`Generated produits/${subDir}/${project.slug}.html`);
}
