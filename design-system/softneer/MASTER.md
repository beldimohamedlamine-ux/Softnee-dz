# Softneer — Design System Master Specification (v2 Architectural)

## 1. Direction Artistique & Références Inspectées
Inspirée de l'analyse directe via Chrome DevTools de **Plane.so**, **Cal.com/fr**, **Retool.com**, **WorkOS.com** et **Vercel.com** :
- **Positionnement :** Ingénierie logicielle B2B, systèmes ERP/SIRH et plateformes corporate haute exigence.
- **Rythme de surfaces :** Fond principal papier pur `#FFFFFF` alternant avec des puits neutres `#F4F5F7` (`Neutral-100`) et `#F8F9FB`, ponctué d'une bande technique sombre franche `#090D16` (coupure nette sans dégradé).
- **Grille exposée :** Rails verticaux continus `1px solid #EBEBEB`, séparateurs horizontaux et repères d'intersection `+` (`crosshairs`), inspirés de Vercel et Retool.
- **Diapos & Bento concentriques :** Double cadre sans ombre portée (`inset 0 0 0 1px rgba(15, 35, 75, 0.08)`), barres d'onglets à progression automatique `2px` (Plane.so), pilules segmentées tactiles (Cal.com) et diagrammes micro-UI en HTML/CSS pur (WorkOS / Vercel).
- **Règles Anti-IA strictes :** Zéro dégradé violet/néon cliché, zéro illustration 3D abstraite, zéro ombre portée lourde, zéro texte marketing creux, zéro emoji.

---

## 2. Palette Chromatique (Harmonisée avec `./public/assets/brand/logo.jpeg`)

| Token | Hex | Usage & Contraste WCAG AA |
| :--- | :--- | :--- |
| `--bg-canvas` | `#FFFFFF` | Surface principale (Vercel / Plane / Cal.com) |
| `--bg-well` | `#F4F5F7` | Puits neutre des doubles cadres Diapo et Bento concentriques |
| `--bg-subtle` | `#F8F9FB` | Cellules systèmes WorkOS & surfaces secondaires |
| `--bg-dark-band` | `#090D16` | Bande sombre d'ingénierie (HRM+ & Nexére R&D) |
| `--bg-dark-surface` | `#0F1626` | Panneaux & cartes sur bande sombre |
| `--bg-dark-well` | `#131C31` | Puits / étape active sur bande sombre |
| `--brand-navy` | `#011B3C` | Bleu marine exact du wordmark `SOFTNEER` |
| `--brand-cyan` | `#1DC3D9` | Cyan exact des nœuds du logo (signal sur fond sombre uniquement : `>= 8.06:1`) |
| `--eyebrow-blue` | `#006399` | Sur-titre technique (`6.4:1` AA sur blanc, inspiré Plane.so) |
| `--accent-700` | `#0369A1` | Lien et accent interactif AA (`5.93:1` sur blanc) |
| `--cta-ivory` | `#F1F3EC` | Bouton primaire clair sur bande sombre (`16.8:1` sur `#090D16`, inspiré Retool) |
| `--ink-primary` | `#111827` | Titres & accroches fortes (`17.7:1` sur blanc) |
| `--ink-secondary` | `#374151` | Corps de texte (`10.3:1` sur blanc) |
| `--ink-muted` | `#525866` | Texte atténué & deuxième ton des énoncés à deux tons (`7.0:1` sur blanc) |
| `--grid-line` | `#EBEBEB` | Lignes architecturales `1px` |
| `--emerald-700` | `#047857` | Statut `En production` sur fond clair (`--emerald-400` `#34D399` sur fond sombre) |
| `--amber-700` | `#B45309` | Statut `En développement` sur fond clair (`--amber-400` `#FBBF24` sur fond sombre) |
| `--red-700` | `#B91C1C` | Erreur formulaire sur fond clair (`--red-400` `#F87171` sur fond sombre) |

---

## 3. Typographie & Échelle Architecturale
- **Titres (`--font-display`) :** `'Plus Jakarta Sans', 'Inter', system-ui, sans-serif` — graisses `500/600`, tracking serré (`-0.04em` sur H1, `-0.035em` sur H2), `line-height: 1.06` à `1.12`.
- **Interface & Corps (`--font-sans`) :** `'Inter', system-ui, sans-serif` — `16px`, `line-height: 1.6`.
- **Technique & Métriques (`--font-mono`) :** `'JetBrains Mono', ui-monospace, monospace` — indices `01..05`, compteurs de diapositives, statuts normatifs (`Loi 90-11`, `SHA-256`, `HTTP 200`), `font-variant-numeric: tabular-nums`.
