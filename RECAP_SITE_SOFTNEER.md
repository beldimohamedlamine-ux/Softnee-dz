# Récapitulatif Complet du Site Web **Softneer** (`Software & Network Solutions`)

Ce document synthétise l'architecture, le layout multi-pages, la direction artistique, la palette chromatique, la typographie, les composants UI, le backend de capture de leads, le SEO et les ressources médias du site vitrine **Softneer**.

---

## 1. Positionnement & Direction Artistique (Zéro Effet « IA Générique »)

Le design repose sur une esthétique **architecturale, sobre et haute densité**, inspirée de **Plane.so**, **Cal.com/fr**, **Retool.com**, **WorkOS.com** et **Vercel.com** :

- **Principes visuels stricts :**
  - Zéro dégradé violet/néon cliché, zéro halo glassmorphique décoratif, zéro illustration 3D abstraite et zéro ombre portée lourde.
  - Alternance franche entre un **canvas papier pur `#FFFFFF`**, des **puits neutres `#F4F5F7`**, et des **bandes techniques sombres `#090D16`** à coupure nette (sans dégradé de transition).
  - Bordures fines `1px` (`#EBEBEB` sur fond clair, `rgba(255, 255, 255, 0.11)` sur fond sombre) et bordures internes concentriques sans ombre (`inset 0 0 0 1px rgba(15, 35, 75, 0.08)`).
  - Motif signature Softneer : géométrie vectorielle discrète en nœuds réseau (`.softneer-motif-svg`) inspirée du logo de la marque.
  - Ton éditorial direct, factuel, techniquement rigoureux et prudent sur le plan juridique (formulations « conçu pour aider à la conformité », « scellé d'intégrité SHA-256 », sans allégation exagérée), zéro emoji.

---

## 2. Palette Chromatique & Système de Tokens (3 Couches — WCAG AA)

Les couleurs et échelles sont définies dans `src/styles/tokens.css` (incluant rayons concentriques exacts `--radius-well: 12px` pour `--radius-bento: 20px` avec `8px` de marge, interligne `--leading-tight: 1.10`, et échelle `--z-base` → `--z-modal`) :

| Rôle | Token CSS | Code Hex / Valeur | Usage & Contraste |
| :--- | :--- | :--- | :--- |
| **Canvas principal** | `--bg-canvas` | `#FFFFFF` | Fond papier principal |
| **Puits neutre (Bezel / Bento)** | `--bg-well` | `#F4F5F7` | Double cadre Hero, puits des cartes Bento (`12px`) & cartes projets |
| **Surface secondaire** | `--bg-subtle` | `#F8F9FB` | Tuiles systèmes, sections méthodologie, études de cas & FAQ |
| **Bande sombre technique** | `--bg-dark-band` | `#090D16` | Teaser HRM+ sur l'accueil, section Produits & Footer |
| **Surface sombre / Active** | `--bg-dark-surface` / `--bg-dark-well` | `#0F1626` / `#131C31` | Panneaux et étape active de l'accordéon `HRM+` |
| **Bleu marine marque** | `--navy-900` | `#011B3C` | Couleur exacte du wordmark `SOFTNEER` et boutons primaires |
| **Cyan signal (fond sombre)** | `--cyan-400` | `#1DC3D9` | Couleur des nœuds du logo (`>= 8.06:1` sur `#011B3C` / `#090D16`) |
| **Sur-titre technique** | `--eyebrow-600` | `#006399` | Sur-titres `.eyebrow` et index mono (`6.4:1` AA sur blanc) |
| **Accent interactif** | `--accent-700` | `#0369A1` | Liens, focus et hover boutons primaires (`5.93:1` AA sur blanc) |
| **Bouton clair sur fond sombre** | `--ivory-100` | `#F1F3EC` | CTA principal `.btn-ivory` sur `#090D16` (`16.8:1` contraste) |
| **Encres texte (deux tons)** | `--gray-900` / `--gray-700` / `--gray-600` | `#111827` / `#374151` / `#525866` | Titres/accroches fortes (`#111827`) & texte secondaire (`#525866`) |
| **Grille architecturale `1px`** | `--grid-line` | `#EBEBEB` | Rails verticaux, diviseurs horizontaux et bordures |
| **Statut « En production »** | `--emerald-700` / `--emerald-400` | `#047857` (clair) · `#34D399` (sombre) | Badge actif de `HRM+` |
| **Statut « En développement »** | `--amber-700` / `--amber-400` | `#B45309` (clair) · `#FBBF24` (sombre) | Badge R&D de `Nexére` |
| **Validation erreur** | `--red-700` / `--red-400` | `#B91C1C` (clair) · `#F87171` (sombre) | Messages de validation du formulaire |

---

## 3. Typographie & Composants Clés

- **Typographie :** `Plus Jakarta Sans` (titres serrés `-0.04em` / `-0.032em`, `line-height: 1.10`), `Inter` (corps `16px`, `line-height: 1.6`), `JetBrains Mono` (`tabular-nums` pour indices, URLs et métriques).
- **Barre flottante dépolie (`.header-bar`) :** Repli solide `@supports not (backdrop-filter: ...)` inclus pour les navigateurs anciens.
- **Diaporama Hero compact glissant vers la gauche (`.hero-diapo-shell`) :** Titre et visuel glissent simultanément vers la gauche, zones tactiles de pilules `>= 28×44px` (WCAG 2.2), support tactile **swipe mobile**, pause sur `prefers-reduced-motion`.
- **Cartes Bento Concentriques (`.bento-card` & `.bento-well`) :** Double cadre sans ombre contenant des diagrammes micro-UI en HTML/CSS pur (`aria-hidden="true"`).
- **Popups Médias Épurées (`.pure-media-dialog`) :** Affichage strictement limité à la vidéo ou à l'image seule, avec `aria-label`, bouton de fermeture `sr-only` pour lecteurs d'écran, fermeture par clic extérieur ou `Échap`, et restitution du focus à l'élément déclencheur.

---

## 4. Architecture Multi-Pages (13 Pages HTML)

### Pages Principales (5)
- **`index.html` (Accueil) :** Hero compact glissant vers la gauche (boucle 720p + AVIF/WebP + `fetchpriority="high"`) → Matrice des 5 systèmes (liens directs vers les études de cas) → Services sur mesure (Bento 4 pôles) → **Bande sombre teaser `HRM+`** avec motif réseau → **À propos / Direction Technique** (`BELDI Mohamed Lamine`) & **FAQ Technique** en `<details>`.
- **`produits.html` (Produits Propriétaires) :** Bande sombre `#090D16` avec accordéon 4 étapes **HRM+** (boucles 720p légères en ligne, sous-titres FR WebVTT en popup audio, **transcription textuelle complète WCAG 1.2** en `<details>`) + panneau **Nexére** (`En développement`) → Matrice des 8 modules HRM+ → Cartes **Tarification sur devis**, **Hébergement On-Premise ou Cloud dédié** et **Sécurité RBAC / SHA-256**.
- **`realisations.html` (Réalisations) :** Filtres par catégorie + **5 cartes à double action** : clic sur le visuel / `Aperçu rapide` = popup média pure immédiate ; lien `Étude de cas complète →` = page dédiée indexable.
- **`methodologie.html` (Méthodologie) :** Blueprint en 4 colonnes à filets verticaux `1px` + 4 cartes Standards d'Ingénierie.
- **`contact.html` (Contact & Qualification) :** Coordonnées directes (**BELDI Mohamed Lamine**, `beldimohamedlamine@gmail.com`, `+213 777 48 19 28`) + formulaire de qualification protégé par champ anti-spam honeypot, relié au backend `POST /api/leads` (avec enregistrement `data/leads.jsonl` et relai webhook optionnel) + actions WhatsApp / Email / Copie + mention Loi n° 18-07.

### Études de Cas Dédiées (5 — générées depuis `src/data/projects.js`)
- `realisations/hrm-plus.html` (avec schéma JSON-LD `SoftwareApplication`)
- `realisations/nexere-erp.html`
- `realisations/pmq-services.html`
- `realisations/cabex-certification.html`
- `realisations/ahf-consulting.html`

Chaque page expose : métriques vérifiables, contexte, problématique, solution, résultats, stack technique, galerie d'écrans/vidéos avec zoom popup et CTA pré-rempli vers `../contact.html`.

### Pages Légales, Erreur & SEO (3 + fichiers racine)
- **`mentions-legales.html`**, **`confidentialite.html`** (Loi algérienne n° 18-07) et **`404.html`**.
- Balises `<title>`, `<meta description>`, `<link rel="canonical">` et Open Graph uniques sur chaque page, JSON-LD `Organization` (`index.html`) et `SoftwareApplication` (`produits.html`, `realisations/hrm-plus.html`), `robots.txt`, `sitemap.xml` et `_headers` (en-têtes de sécurité).

---

## 5. Ressources Médias Optimisées & Outils

- **Images (`./public/assets/images/optimized/`) :** Formats **AVIF** (`libaom-av1`) + **WebP** + PNG originaux via `<picture>`, avec dimensions explicites anti-CLS.
- **Vidéos (`./public/assets/videos/`) :**
  - En page : boucles allégées **720p** (`hrm-ui-loop-720p.mp4` ~678 Ko, `hrm-compliance-sha256-720p.mp4` ~457 Ko).
  - En popup : séquences **1080p** dont `hrm-full-demo.mp4` accompagnée des sous-titres français `hrm-full-demo.fr.vtt`.
- **Commandes :**
  - `lancer.bat` ou `npm run dev` → serveur Node (`scripts/dev-server.mjs`) avec support `Range` HTTP 206, MIME `.avif`/`.vtt`, routeur sans extension, `POST /api/leads` et page `404`.
  - `node scripts/build-case-studies.mjs` → régénère les 5 pages d'études de cas depuis `src/data/projects.js`.
  - `npm run audit` → exécute `scripts/qa-audit.mjs` (`732` contrôles sur les 13 pages HTML, 42 chemins médias, liens croisés, SEO/JSON-LD et accessibilité).
