import fs from 'node:fs';
import path from 'node:path';
import { PROJECTS } from '../src/data/projects.js';

const OUT_DIR = path.join(process.cwd(), 'realisations');
fs.mkdirSync(OUT_DIR, { recursive: true });

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function prefixPath(p) {
  if (!p) return '';
  return p.startsWith('./') ? `../${p.slice(2)}` : p;
}

for (const project of PROJECTS) {
  const heroMedia = project.media.find((m) => m.type === 'image') || project.media[0];
  const ogImage = prefixPath(heroMedia.webp || heroMedia.poster);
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

  const mediaGalleryHtml = project.media
    .map((m) => {
      const stageHtml =
        m.type === 'video'
          ? `<video src="${prefixPath(m.inlineSrc || m.src)}" poster="${prefixPath(m.poster)}" width="${m.width}" height="${m.height}" preload="metadata" controls muted loop playsinline aria-label="${esc(m.alt)}">${m.subtitlesFr ? `<track kind="subtitles" srclang="fr" label="Français" src="${prefixPath(m.subtitlesFr)}">` : ''}</video>`
          : `<picture>${m.avif ? `<source srcset="${prefixPath(m.avif)}" type="image/avif">` : ''}<source srcset="${prefixPath(m.webp)}" type="image/webp"><img src="${prefixPath(m.fallback)}" alt="${esc(m.alt)}" width="${m.width}" height="${m.height}" loading="lazy"></picture>`;

      return `
        <article class="arch-card" style="padding:10px 10px 16px;">
          <div class="diapo-bezel diapo-bezel--full" style="padding:10px;">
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
          <div style="padding:6px 8px 0;">
            <span class="mono-tag" style="color:var(--color-eyebrow);font-size:0.7rem;">${esc(m.tabLabel)}</span>
            <p style="font-size:0.875rem;color:var(--text-secondary);margin-top:4px;">${esc(m.caption)}</p>
          </div>
        </article>`;
    })
    .join('\n');

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(project.title)} — Étude de Cas Softneer</title>
  <meta name="description" content="${esc(project.summary)}">
  <link rel="canonical" href="https://softneer.dz/realisations/${esc(project.slug)}.html">
  <meta property="og:title" content="${esc(project.title)} — Softneer">
  <meta property="og:description" content="${esc(project.summary)}">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="fr_DZ">
  <meta property="og:image" content="${ogImage}">
  <link rel="icon" type="image/png" href="../public/assets/brand/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../src/styles/tokens.css">
  <link rel="stylesheet" href="../src/styles/base.css">
  <link rel="stylesheet" href="../src/styles/layout.css">
  <link rel="stylesheet" href="../src/styles/components.css">${jsonLd}
</head>
<body data-root-prefix="..">
  <a class="skip-link" href="#main-content">Aller au contenu principal</a>

  <header class="site-header">
    <div class="header-bar">
      <a href="../index.html" class="brand-lockup" aria-label="Softneer — Accueil">
        <img src="../public/assets/brand/logo-mark.png" alt="Emblème réseau Softneer" class="brand-mark" width="32" height="32">
        <span class="brand-wordmark-wrap">
          <img src="../public/assets/brand/logo-wordmark-dark.png" alt="Softneer" class="brand-wordmark" width="104" height="14">
          <span class="brand-sub">Software &amp; Network Solutions</span>
        </span>
      </a>

      <nav class="primary-nav" aria-label="Navigation principale">
        <a href="../index.html">Accueil</a>
        <a href="../produits.html">Produits</a>
        <a href="../realisations.html" aria-current="page">Réalisations</a>
        <a href="../methodologie.html">Méthodologie</a>
        <a href="../contact.html">Contact</a>
      </nav>

      <div class="header-actions">
        <a href="../produits.html#hrm-plus" class="btn btn-secondary btn-sm">Démo HRM+</a>
        <a href="../contact.html?solution=${esc(project.solutionTarget)}" class="btn btn-primary btn-sm">Démarrer un projet</a>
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
        <a href="../index.html">Accueil &amp; Services</a>
        <a href="../produits.html">Produits (HRM+ &amp; Nexére)</a>
        <a href="../realisations.html" aria-current="page">Réalisations</a>
        <a href="../methodologie.html">Méthodologie</a>
        <a href="../contact.html">Contact &amp; Qualification</a>
      </nav>
      <div class="mobile-drawer-actions">
        <a href="../produits.html#hrm-plus" class="btn btn-secondary">Voir la démo HRM+</a>
        <a href="../contact.html?solution=${esc(project.solutionTarget)}" class="btn btn-primary">Démarrer un projet</a>
      </div>
    </div>
  </header>

  <main id="main-content">
    <section class="page-hero">
      <div class="arch-rail">
        <div class="container">
          <div class="page-hero-inner">
            <a href="../realisations.html" class="inline-action-link" style="min-height:auto;">← Retour aux réalisations</a>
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

          <div class="spec-grid-2" style="margin-bottom:var(--space-10);">
            ${mediaGalleryHtml}
          </div>

          <div class="cta-banner">
            <div class="cta-banner-copy">
              <h2 style="font-size:1.375rem;font-weight:600;">Besoin d’une architecture similaire pour votre organisation ?</h2>
              <p style="font-size:0.9375rem;color:var(--text-muted);">
                Qualifiez votre projet en quelques clics pour recevoir une réponse technique sous 24 à 48h ouvrées.
              </p>
            </div>
            <div class="cta-banner-actions">
              <button type="button" class="btn btn-primary" data-select-solution="${esc(project.solutionTarget)}" data-prefill-note="Projet similaire à : ${esc(project.title)}">
                Demander un projet similaire →
              </button>
              <a href="../realisations.html" class="btn btn-secondary">Toutes les réalisations</a>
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
          <a href="../index.html" class="brand-lockup" aria-label="Softneer — Accueil" style="margin-bottom:14px;">
            <img src="../public/assets/brand/logo-mark.png" alt="Emblème Softneer" class="brand-mark" width="32" height="32">
            <span class="brand-wordmark-wrap">
              <img src="../public/assets/brand/logo-wordmark-light.png" alt="Softneer" class="brand-wordmark" width="104" height="14">
              <span class="brand-sub" style="color:var(--text-on-dark-muted);">Software &amp; Network Solutions</span>
            </span>
          </a>
          <p style="font-size:0.875rem;color:var(--text-on-dark-muted);max-width:34ch;line-height:1.6;">
            Architecture et développement d’applications web métier, systèmes ERP/SIRH et plateformes corporate B2B.
          </p>
        </div>

        <div>
          <h3 class="footer-heading">Pages</h3>
          <ul class="footer-links">
            <li><a href="../index.html">Accueil &amp; Services</a></li>
            <li><a href="../produits.html">Produits (HRM+ &amp; Nexére)</a></li>
            <li><a href="../realisations.html">Réalisations</a></li>
            <li><a href="../methodologie.html">Méthodologie</a></li>
            <li><a href="../contact.html">Contact &amp; Qualification</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Études de Cas &amp; Légal</h3>
          <ul class="footer-links">
            <li><a href="./hrm-plus.html">HRM+ (SIRH en production)</a></li>
            <li><a href="./nexere-erp.html">Nexére (ERP en développement)</a></li>
            <li><a href="./pmq-services.html">PMQ Services (Métrologie)</a></li>
            <li><a href="../mentions-legales.html">Mentions légales</a></li>
            <li><a href="../confidentialite.html">Politique de confidentialité</a></li>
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

  <script type="module" src="../src/main.js"></script>
</body>
</html>
`;

  fs.writeFileSync(path.join(OUT_DIR, `${project.slug}.html`), html, 'utf8');
  console.log(`Generated realisations/${project.slug}.html`);
}
