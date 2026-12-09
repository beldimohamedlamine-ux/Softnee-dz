# Softneer — Software & Network Solutions

Site web vitrine corporate et catalogue de solutions logicielles de **Softneer** (applications web métier, systèmes ERP/SIRH et plateformes B2B).

## Aperçu des solutions présentées
- **HRM+ (En production) :** SIRH industriel conforme à la réglementation algérienne (Loi 90-11, Art. 154 & 156 certifiés SHA-256 / UTC / QR Code, déclarations CNAS G29 / 301 bis, pointage biométrique, paie automatisée).
- **Nexére (En développement) :** Suite ERP modulaire PME & Industrie (pilotage KPI en DZD, gestion des stocks, assurance qualité, ventes/achats, RH et maintenance GMAO).
- **Réalisations clients :** PMQ Services (métrologie & simulateur thermique interactif), CAB.EX Certification Algeria (portail ISO), AHF Consulting (conseil & catalogue 9 normes QHSE).

## Lancement rapide en local
- **Windows (Explorateur) :** Double-cliquez sur `lancer.bat`.
- **Ligne de commande :**
  ```powershell
  npm run dev
  ```
  Puis ouvrez `http://127.0.0.1:4173/`.

## Vérification qualité
```powershell
npm run audit
```
Exécute le script `scripts/qa-audit.mjs` (vérification des chemins médias `./public/assets/`, ancres internes, attributs d'accessibilité et absence de contenu factice).
