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
            <div class="frame-viewport case-media-frameless">${stageHtml}</div>
          </div>`;
    })
    .join('\n');

  const hasMultipleSlides = project.media.length > 1;

  const controlsHtml = hasMultipleSlides
    ? `
          <div class="case-carousel-bar">
            <div class="case-carousel-controls">
              <button type="button" class="ctrl-btn" data-carousel-prev aria-label="Vue précédente">←</button>
              <button type="button" class="ctrl-btn" data-carousel-next aria-label="Vue suivante">→</button>
            </div>
          </div>`
    : '';

  const mediaCarouselHtml = `
        <div class="case-carousel" data-case-carousel>
          <div class="case-carousel-viewport">
            <div class="case-carousel-track">
              ${slidesHtml}
            </div>
          </div>
          ${controlsHtml}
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

  <div class="top-announce-bar" role="region" aria-label="Annonce Nexére ERP">
    <div class="container top-announce-inner">
      <span class="top-announce-badge"><span class="top-announce-dot" aria-hidden="true"></span>Coming Soon</span>
      <span class="top-announce-text"><strong>Nexére Big ERP</strong> — Finance DZD, Stocks, Qualité, RH &amp; GMAO</span>
      <a href="./nexere-erp.html" class="top-announce-link">Découvrir l’aperçu →</a>
    </div>
  </div>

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
        <a href="../../faq.html">FAQ</a>
        <a href="../../contact.html">Contact</a>
      </nav>

      <div class="header-actions">
        <a href="../../contact.html?solution=${esc(project.solutionTarget)}" class="btn btn-primary btn-sm">Demander une démo</a>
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
        <a href="../../faq.html">FAQ &amp; Légal</a>
        <a href="../../contact.html">Contact &amp; Qualification</a>
      </nav>
      <div class="mobile-drawer-actions">
        <a href="../../contact.html?solution=${esc(project.solutionTarget)}" class="btn btn-primary">Demander une démo</a>
      </div>
    </div>
  </header>

  <main id="main-content">
    <section class="page-hero">
      <div class="arch-rail">
        <div class="container">
          ${project.id === 'nexere-erp' ? '<div class="page-hero-split">' : ''}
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
          ${
            project.id === 'nexere-erp'
              ? `<div class="nexere-roadmap nexere-roadmap--hero" aria-label="Feuille de route Nexére ERP">
              <div class="nexere-milestone">
                <span class="mono-tag nexere-milestone-tag">01 · VALIDÉ</span>
                <strong class="nexere-milestone-title">Noyau &amp; Schéma DZD</strong>
              </div>
              <div class="nexere-milestone is-active">
                <span class="mono-tag nexere-milestone-tag">02 · EN COURS</span>
                <strong class="nexere-milestone-title">Console &amp; Modules Métiers</strong>
              </div>
              <div class="nexere-milestone">
                <span class="mono-tag nexere-milestone-tag is-muted">03 · À VENIR</span>
                <strong class="nexere-milestone-title">Lancement &amp; Bêta Privée</strong>
              </div>
            </div>
          </div>`
              : ''
          }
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

    ${
      project.id === 'nexere-erp'
        ? `
    <!-- Feuille de route, 7 Pôles ERP & Architecture Logicielle 2.5D -->
    <section class="section-block dark-band softneer-node-motif" aria-label="Feuille de route et architecture Nexére ERP">
      <div class="arch-rail">
        <div class="container">
          <div style="display:flex;flex-direction:column;gap:16px;max-width:58rem;">
            <span class="nexere-coming-badge">
              <span class="nexere-coming-dot" aria-hidden="true"></span>
              Avancement R&amp;D · 7 Pôles ERP Natifs
            </span>
            <h2 class="section-title">Feuille de route Nexére &amp; architecture en couches.</h2>
            <p class="two-tone">
              <strong>Conçu pour remplacer les fichiers éparpillés et outils cloisonnés :</strong>
              pilotage financier natif en dinar algérien (DZD), inventaire temps réel, achats/ventes, assurance qualité, RH et maintenance GMAO dans une console centrale haute vélocité.
            </p>
          </div>

          <div class="nexere-poles-grid" aria-label="Les 7 pôles de Nexére ERP">
            <div class="nexere-pole-cell">
              <span class="mono-tag" style="color:var(--color-signal-dark);font-size:0.65rem;">01</span>
              <strong>KPIs &amp; Finance DZD</strong>
            </div>
            <div class="nexere-pole-cell">
              <span class="mono-tag" style="color:var(--color-signal-dark);font-size:0.65rem;">02</span>
              <strong>Inventaire &amp; Alertes</strong>
            </div>
            <div class="nexere-pole-cell">
              <span class="mono-tag" style="color:var(--color-signal-dark);font-size:0.65rem;">03</span>
              <strong>Ventes &amp; Achats</strong>
            </div>
            <div class="nexere-pole-cell">
              <span class="mono-tag" style="color:var(--color-signal-dark);font-size:0.65rem;">04</span>
              <strong>Assurance Qualité</strong>
            </div>
            <div class="nexere-pole-cell">
              <span class="mono-tag" style="color:var(--color-signal-dark);font-size:0.65rem;">05</span>
              <strong>Maintenance GMAO</strong>
            </div>
            <div class="nexere-pole-cell nexere-pole-cell--hrm">
              <span class="mono-tag" style="color:var(--color-signal-dark);font-size:0.65rem;">06 · HRM+</span>
              <strong>Gestion RH · HRM+ intégré</strong>
            </div>
            <div class="nexere-pole-cell">
              <span class="mono-tag" style="color:var(--color-signal-dark);font-size:0.65rem;">07</span>
              <strong>Rapports Consolidés</strong>
            </div>
          </div>

          <div class="nexere-hrm-bridge">
            <div style="display:flex;flex-direction:column;gap:6px;max-width:46rem;">
              <span class="mono-tag" style="color:var(--color-signal-dark);font-size:0.68rem;">PASSERELLE NATIVE · HRM+ → NEXÉRE ERP</span>
              <h3 style="font-size:1.0625rem;font-weight:600;color:var(--white);margin:0;">Démarrez avec HRM+ aujourd’hui, passez à Nexére ERP sans effort demain.</h3>
              <p style="font-size:0.875rem;color:var(--text-on-dark-muted);line-height:1.6;margin:0;">
                Le module RH de Nexére repose nativement sur le moteur HRM+. Si vous déployez HRM+ dès maintenant, l’ensemble de vos dossiers salariés, historiques de présences, pointages biométriques et paie migrent directement vers Nexére ERP sans ressaisie ni perte de données.
              </p>
            </div>
            <a href="./hrm-plus.html" class="btn btn-ghost-dark btn-sm">Découvrir HRM+ →</a>
          </div>

          <div id="iso-architecture" class="iso-arch-block reveal">
            <div class="iso-arch-header">
              <div>
                <span class="mono-tag" style="color:var(--color-signal-dark);">Architecture Nexére ERP · Vue Éclatée 2.5D</span>
                <h3 style="font-size:clamp(1.25rem,2.2vw,1.625rem);color:var(--white);font-weight:600;margin-top:6px;">
                  Quatre couches modulaires reliées de la base unifiée jusqu’au pilotage DZD.
                </h3>
              </div>
              <span class="mono-tag" style="color:var(--text-on-dark-muted);">Survolez ou cliquez une couche (L01 → L04)</span>
            </div>

            <div class="iso-arch-grid">
              <div class="iso-layer-list" role="tablist" aria-label="Couches architecturales Nexére ERP">
                <button type="button" class="iso-layer-btn" role="tab" aria-selected="false" tabindex="-1" data-iso-trigger="0">
                  <div class="iso-layer-head">
                    <span class="iso-layer-title">L01 · Base PostgreSQL Unifiée, Audit &amp; RBAC</span>
                    <span class="mono-tag" style="color:var(--color-signal-dark);">Socle Données</span>
                  </div>
                  <p class="iso-layer-desc">Schéma relationnel unique pour tous les pôles, stockage sécurisé des pièces jointes, matrice RBAC par rôle et journal d’audit central.</p>
                </button>

                <button type="button" class="iso-layer-btn" role="tab" aria-selected="false" tabindex="-1" data-iso-trigger="1">
                  <div class="iso-layer-head">
                    <span class="iso-layer-title">L02 · Passerelles, Sécurité &amp; Flux Temps Réel</span>
                    <span class="mono-tag" style="color:var(--color-signal-dark);">Connectivité</span>
                  </div>
                  <p class="iso-layer-desc">Reverse proxy Nginx/TLS, numérotation atomique des documents (PO/SO), notifications SMTP et moteur de synchronisation ZKTeco.</p>
                </button>

                <button type="button" class="iso-layer-btn is-active" role="tab" aria-selected="true" tabindex="0" data-iso-trigger="2">
                  <div class="iso-layer-head">
                    <span class="iso-layer-title">L03 · Moteur ERP 7 Pôles &amp; HRM+ Intégré</span>
                    <span class="mono-tag" style="color:var(--color-signal-dark);">Cœur Métier</span>
                  </div>
                  <p class="iso-layer-desc">Qualité QMS, Achats &amp; Ventes en DZD, Contrôle des Stocks &amp; Lots, Maintenance GMAO et gestion RH nativement propulsée par HRM+.</p>
                </button>

                <button type="button" class="iso-layer-btn" role="tab" aria-selected="false" tabindex="-1" data-iso-trigger="3">
                  <div class="iso-layer-head">
                    <span class="iso-layer-title">L04 · Console Direction &amp; Pilotage DZD</span>
                    <span class="mono-tag" style="color:var(--color-signal-dark);">Interfaces UI</span>
                  </div>
                  <p class="iso-layer-desc">Tableaux de bord consolidés multi-départements, suivi temps réel des alertes opérationnelles et rapports unifiés en dinar algérien.</p>
                </button>
              </div>

              <div class="iso-stage" aria-label="Représentation isométrique interactive des couches Nexére ERP">
                <div class="iso-stack">
                  <button type="button" class="iso-plate" data-iso-plate="0" aria-label="Inspecter couche L01 : Base PostgreSQL Unifiée, Audit et RBAC">
                    <span class="iso-plate-code">L01 · SOCLE</span>
                    <span class="iso-plate-name">PostgreSQL · Audit · RBAC</span>
                    <span class="iso-plate-tag">Schéma unifié &amp; Uploads</span>
                  </button>
                  <button type="button" class="iso-plate" data-iso-plate="1" aria-label="Inspecter couche L02 : Passerelles Nginx TLS, ZKTeco et SMTP">
                    <span class="iso-plate-code">L02 · FLUX &amp; API</span>
                    <span class="iso-plate-name">Nginx TLS · ZKTeco · SMTP</span>
                    <span class="iso-plate-tag">Numérotation atomique</span>
                  </button>
                  <button type="button" class="iso-plate is-active" data-iso-plate="2" aria-label="Inspecter couche L03 : Moteur ERP 7 Pôles et HRM+ intégré">
                    <span class="iso-plate-code">L03 · CŒUR ERP</span>
                    <span class="iso-plate-name">QMS · Stocks · GMAO · HRM+</span>
                    <span class="iso-plate-tag">Achats, Ventes &amp; RH natifs</span>
                  </button>
                  <button type="button" class="iso-plate is-lifted" data-iso-plate="3" aria-label="Inspecter couche L04 : Console Direction et Pilotage DZD">
                    <span class="iso-plate-code">L04 · CONSOLE</span>
                    <span class="iso-plate-name">Nexére Big ERP · DZD</span>
                    <span class="iso-plate-tag">KPIs &amp; Rapports consolidés</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`
        : ''
    }

    <!-- Media Captures & Video Gallery -->
    <section class="section-block">
      <div class="arch-rail">
        <div class="container">
          <div class="case-gallery-split">
            <div class="case-gallery-heading">
              <span class="eyebrow">Écrans &amp; Démonstrations</span>
              <h2 class="section-title">Vues authentiques du système.</h2>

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

            ${mediaCarouselHtml}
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
            <li><a href="../../faq.html">FAQ &amp; Légal</a></li>
            <li><a href="../../contact.html">Contact &amp; Qualification</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Produits &amp; Légal</h3>
          <ul class="footer-links">
            <li><a href="../../produits/web-apps/hrm-plus.html">HRM+ (RH, Paie &amp; Biométrie)</a></li>
            <li><a href="../../produits/web-apps/nexere-erp.html">Nexére (Big ERP · Coming Soon)</a></li>
            <li><a href="../sites-web.html">Sites Web &amp; Exemples</a></li>
            <li><a href="../../faq.html#mentions-legales">Mentions légales</a></li>
            <li><a href="../../faq.html#confidentialite">Politique de confidentialité</a></li>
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
