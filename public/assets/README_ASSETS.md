# Guide d'Organisation des Ressources Médias (`./public/assets/`)

Ce document définit la structure et les conventions de nommage des ressources graphiques et vidéos utilisées pour le site web vitrine **Softneer — Software & Network Solutions**.

---

## 1. Vue d'ensemble de l'arborescence

```text
public/assets/
├── brand/       # Logo original, dérivés PNG transparents et favicon
├── images/      # Dossiers projets clients/produits + dossier optimized/ (.webp)
├── videos/      # Vidéos sources + séquences H.264 1080p extraites pour le web
└── README_ASSETS.md
```

---

## 2. Inventaire Actif (Synchronisé après Phases 2–4)

### `./public/assets/brand/`
- `logo.jpeg` — Source haute résolution (`1752×2336`).
- `logo-mark.png` — Emblème réseau sur fond transparent (`512×512`).
- `logo-wordmark-dark.png` — Typographie `SOFTNEER` `#011B3C` sur fond transparent (Header).
- `logo-wordmark-light.png` — Typographie `SOFTNEER` `#FFFFFF` sur fond transparent (Footer).
- `favicon.png` — Icône d'onglet navigateur (`64×64`).

### `./public/assets/images/` (Originaux conservés + dérivés dans `optimized/`)
- **HRM+ (SIRH en production) :** `images de la web app HRM+/` → `hrm-analytics-dashboard.webp`, `hrm-modular-portal.webp`, `hrm-poster-workflow.webp`, `hrm-poster-sha256.webp` *(la fiche architecte `Screenshot 2026-12-09 194340.png` a alimenté la section Direction Technique)*.
- **Nexére (Suite ERP en développement) :** `images de la web app Nexére/` → `nexere-erp-dashboard.webp`, `nexere-logo.png`.
- **PMQ Services (Site corporate + simulateur thermique) :** `images du site web PMQ/` → `pmq-corporate-hero.webp`, `pmq-thermal-simulator.webp`.
- **CAB.EX Certification Algeria (Portail ISO) :** `image du site web CABEX/` → `cabex-iso-portal.webp`.
- **AHF Consulting (Conseil & Audit QHSE) :** `images du site web AHF/` → `ahf-qhse-hero.webp`, `ahf-iso-catalog.webp`, `ahf-qhse-domains.webp`.

### `./public/assets/videos/`
- **Sélection active :** `brag.mp4` (`1920×1080`, 30fps, H.264) et ses dérivés web optimisés (`+faststart`) :
  - `hrm-ui-loop.mp4` (12,2 s, boucle UI pure sans audio)
  - `hrm-compliance-sha256.mp4` (7,2 s, focus registre Art. 156 & SHA-256)
  - `hrm-full-demo.mp4` (21,6 s, présentation complète avec audio)
- **Sources écartées du rendu public (conservées intactes) :** `gemini_generated_video_35875dd8.mp4` et `HRM+ App Presentation.mp4` (présence de texte généré imparfait / filigrane IA incompatible avec l'exigence zéro effet IA générique).
