# Softneer — Design System Master Specification (Phase 3)

## 1. Direction Artistique & Principes Directeurs
- **Positionnement :** Ingénierie logicielle B2B, systèmes ERP/SIRH et plateformes corporate haute exigence.
- **Esthétique :** Architectural, sobre, haute densité maîtrisée (inspiré de *Linear*, *Stripe* et *Vercel*).
- **Règles Anti-IA strictes :**
  - Zéro dégradé violet/néon cliché, zéro halo glassmorphique décoratif, zéro illustration 3D abstraite, zéro ombre portée lourde.
  - Bordures architecturales fines (`1px solid var(--border-subtle)`), surfaces franches, rayons modérés (`4px` à `10px`).
  - Ton éditorial direct, factuel et technique en français (zéro slogan marketing creux).
  - Icônes SVG vectorielles à trait fin (`1.5px`) uniquement, zéro emoji dans l'interface.

---

## 2. Palette Chromatique (Harmonisée avec `./public/assets/brand/logo.jpeg`)

### Couleurs Primitives
| Token | Hex | Origine / Usage |
| :--- | :--- | :--- |
| `--navy-950` | `#050E1F` | Surface sombre architecturale (bande produits & footer) |
| `--navy-900` | `#011B3C` | Bleu marine exact du wordmark `SOFTNEER` |
| `--navy-800` | `#0A274E` | Surface secondaire sombre / cartes sur fond marine |
| `--slate-950` | `#090D16` | Texte principal haute lisibilité |
| `--slate-900` | `#0F172A` | Titres & boutons primaires sur fond clair |
| `--slate-700` | `#334155` | Texte courant secondaire |
| `--slate-600` | `#475569` | Texte descriptif & métadonnées (`>= 4.5:1` sur blanc/slate-50) |
| `--slate-200` | `#E2E8F0` | Bordures architecturales `1px` |
| `--slate-100` | `#F1F5F9` | Surfaces neutres / onglets |
| `--slate-50` | `#F8FAFC` | Fond général de page |
| `--white` | `#FFFFFF` | Surface carte primaire |
| `--accent-700` | `#0369A1` | Bleu technique principal AA (`5.9:1` sur blanc) |
| `--accent-600` | `#0284C7` | Accent interactif / hover |
| `--cyan-400` | `#1DC3D9` | Cyan exact des nœuds du logo (indicateurs & surbrillance sur fond `#011B3C` uniquement — contraste `8.06:1` sur `#011B3C` et `9.05:1` sur `#050E1F`) |
| `--emerald-700` | `#047857` | Statut `En production` sur fond clair (`5.01–5.48:1`), `--emerald-400` (`#34D399`) sur fond sombre |
| `--amber-700` | `#B45309` | Statut `En développement` (Nexére) sur fond clair (`4.58–5.02:1`), `--amber-400` (`#FBBF24`) sur fond sombre |
| `--red-700` | `#B91C1C` | Validation erreur formulaire sur fond clair (`5.91–6.47:1`), `--red-400` (`#F87171`) sur fond sombre |

### Règle stricte de contraste WCAG AA (`>= 4.5:1`)
- Ne jamais utiliser `--cyan-400` (`#1DC3D9`) pour du texte sur fond blanc ou `#F8FAFC` ; réserver `--accent-700` (`#0369A1`) ou `--navy-900` (`#011B3C`) sur fond clair, et `--cyan-400` / `#FFFFFF` sur fond `#011B3C` / `#050E1F`.

---

## 3. Architecture Typographique
- **Titres (`--font-display`) :** `'Plus Jakarta Sans', 'Inter', system-ui, sans-serif` — graisses `600/700`, `letter-spacing: -0.025em`, `text-wrap: balance`.
- **Corps & UI (`--font-sans`) :** `'Inter', system-ui, sans-serif` — taille de base `16px`, `line-height: 1.6`.
- **Technique & Métriques (`--font-mono`) :** `'JetBrains Mono', ui-monospace, monospace` — indices `01..04`, tags normatifs (`Loi 90-11`, `SHA-256`, `FD X 15-140`), `font-variant-numeric: tabular-nums`.

---

## 4. Grille, Espacements & Mouvement
- **Conteneur principal :** `max-width: 1240px`, gouttières latérales de `24px` (mobile) à `32px` (desktop), guides verticaux `1px solid var(--border-subtle)` sur grands écrans.
- **Breakpoints vérifiés :** `375px` (mobile), `768px` (tablette), `1024px` (laptop), `1440px` (desktop).
- **Cibles tactiles :** `min-height: 44px` sur les boutons, filtres et liens de navigation mobile.
- **Mouvement :** Transitions rapides `180ms cubic-bezier(0.16, 1, 0.3, 1)` ; respect strict de `@media (prefers-reduced-motion: reduce)` (suppression des animations et désactivation de la lecture vidéo automatique).
