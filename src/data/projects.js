/**
 * Softneer — Données structurées des produits propriétaires et réalisations clients.
 * Tous les chemins médias pointent exclusivement vers des fichiers réels dans ./public/assets/.
 */

export const SOLUTIONS_MAP = {
  erp: 'ERP / SIRH (HRM+, Nexére, Sur mesure)',
  webapp: 'Application Web Métier',
  corporate: 'Site Web Corporate & Outil B2B',
  automation: 'Automatisation & Intégration API',
  other: 'Autre / Architecture sur mesure'
};

export const PROJECTS = [
  {
    id: 'hrm-plus',
    category: 'erp',
    categoryLabel: 'Produit Propriétaire · SIRH & Conformité',
    status: 'production',
    statusLabel: 'En production',
    title: 'HRM+ — SIRH Industriel & Conformité Légale',
    client: 'Produit Softneer',
    sector: 'Industrie, Pharmaceutique & Entreprises multi-sites',
    summary:
      'Plateforme de gestion des ressources humaines conçue autour du droit du travail algérien : pointage biométrique, paie automatisée, workflows d’approbation N+1/RH et registres légaux certifiés.',
    challenge:
      'Éliminer les saisies manuelles dispersées et garantir une traçabilité opposable lors des contrôles de l’Inspection du Travail et de la CNAS.',
    highlights: [
      'Registres légaux Art. 154 & 156 certifiés en 1 clic (Hash SHA-256, Horodatage UTC, QR Code)',
      'Déclarations CNAS G29 / 301 bis, suivi automatisé des affiliations et fins de période d’essai',
      'Circuits de validation hiérarchique N+1 → RH, paie automatisée, prêts, congés et ATS'
    ],
    techTags: ['SIRH', 'Loi 90-11', 'CNAS G29', 'Biométrie', 'SHA-256'],
    solutionTarget: 'erp',
    media: [
      {
        id: 'hrm-video-ui',
        tabLabel: '01 Démo UI (1080p)',
        type: 'video',
        src: './public/assets/videos/hrm-ui-loop.mp4',
        fullSrc: './public/assets/videos/hrm-full-demo.mp4',
        poster: './public/assets/images/optimized/hrm-poster-workflow.webp',
        width: 1920,
        height: 1080,
        urlLabel: 'hrm-plus.softneer.dz/legal-registers/art-156',
        caption: 'Workflow d’approbation N+1/RH, génération du registre Art. 156 certifié SHA-256 et alertes CNAS.',
        alt: 'Démonstration vidéo de l’interface HRM+ : validation des demandes N+1 et certification SHA-256 du registre légal Article 156'
      },
      {
        id: 'hrm-analytics',
        tabLabel: '02 Analytics RH',
        type: 'image',
        webp: './public/assets/images/optimized/hrm-analytics-dashboard.webp',
        fallback: './public/assets/images/images%20de%20la%20web%20app%20HRM%2B/Screenshot%202026-12-09%20194256.png',
        width: 1906,
        height: 1066,
        urlLabel: 'hrm-plus.softneer.dz/dashboard/analytics',
        caption: 'Tableau de bord Workforce & Talent Analytics : effectifs actifs, courbe d’embauche sur 12 mois et répartition par département.',
        alt: 'Capture d’écran du tableau de bord analytique HRM+ affichant la trajectoire de recrutement sur 12 mois et l’allocation des effectifs par département'
      },
      {
        id: 'hrm-portal',
        tabLabel: '03 Portail 8 Modules',
        type: 'image',
        webp: './public/assets/images/optimized/hrm-modular-portal.webp',
        fallback: './public/assets/images/images%20de%20la%20web%20app%20HRM%2B/Screenshot%202026-12-09%20194230.png',
        width: 1774,
        height: 947,
        urlLabel: 'hrm-plus.softneer.dz/portal',
        caption: 'Architecture unifiée à 8 modules : Paie automatisée, Temps & Pointage, Congés, Prêts, ATS, G29/301 bis et Portail Employé.',
        alt: 'Portail d’accès unifié de HRM+ présentant les 8 modules connectés autour du noyau SIRH'
      }
    ]
  },
  {
    id: 'nexere-erp',
    category: 'erp',
    categoryLabel: 'Produit R&D · Suite ERP Modulaire',
    status: 'development',
    statusLabel: 'En développement',
    title: 'Nexére — ERP Modulaire PME & Industrie',
    client: 'R&D Softneer',
    sector: 'Distribution, Industrie & Services Techniques',
    summary:
      'Suite ERP unifiée actuellement en développement actif, articulant pilotage financier en DZD, gestion des stocks, achats/ventes, assurance qualité, ressources humaines et maintenance GMAO.',
    challenge:
      'Unifier dans une seule interface réactive les flux opérationnels souvent cloisonnés entre comptabilité matière, qualité, RH et maintenance équipements.',
    highlights: [
      'Pilotage consolidé en DZD : chiffre d’affaires mensuel, commandes en attente et projets actifs',
      'Module Assurance Qualité (taux de défauts, audits validés) et module Stocks avec seuils d’alerte',
      'Architecture multi-modules prête pour la GMAO (Maintenance), Ventes & Achats et Reporting'
    ],
    techTags: ['ERP', 'DZD', 'Stocks', 'Qualité', 'GMAO', 'En développement'],
    solutionTarget: 'erp',
    brandBadge: './public/assets/images/optimized/nexere-logo.png',
    media: [
      {
        id: 'nexere-dashboard',
        tabLabel: '01 Console ERP',
        type: 'image',
        webp: './public/assets/images/optimized/nexere-erp-dashboard.webp',
        fallback: './public/assets/images/images%20de%20la%20web%20app%20Nex%C3%A9re/Screenshot%202026-12-09%20201318.png',
        width: 1906,
        height: 1066,
        urlLabel: 'app.nexere.dz/dashboard',
        caption: 'Vue centrale de Nexére (version en développement) : indicateurs KPI en DZD, état des stocks, qualité, ventes mensuelles et journal d’activité.',
        alt: 'Interface centrale de l’ERP Nexére en cours de développement montrant les KPI financiers en DZD, le suivi des stocks, la qualité, les RH et les ventes'
      }
    ]
  },
  {
    id: 'pmq-services',
    category: 'corporate',
    categoryLabel: 'Site Web Corporate & Simulateur Métier',
    status: 'delivered',
    statusLabel: 'Déployé',
    title: 'PMQ Services — Métrologie & Cartographie Thermique',
    client: 'PMQ Services',
    sector: 'Métrologie Industrielle & Pharmaceutique',
    summary:
      'Plateforme corporate multilingue (FR / EN / AR) dédiée à la qualification thermique et hygrométrique des entrepôts et chambres froides selon les référentiels ANPP, FD X 15-140 et OMS Annexe 9.',
    challenge:
      'Rendre tangibles des protocoles de qualification métrologique complexes dès la visite du site tout en générant des demandes de devis qualifiées.',
    highlights: [
      'Simulateur interactif de cartographie thermique intégré (détection point froid 15,8 °C / point chaud 24,8 °C)',
      'Interface trilingue FR / EN / AR avec sélecteur de plage thermique et conformité ANPP / OMS',
      'Parcours de conversion direct vers devis technique et contact WhatsApp professionnel'
    ],
    techTags: ['FR / EN / AR', 'Simulateur Canvas/UI', 'FD X 15-140', 'B2B'],
    solutionTarget: 'corporate',
    media: [
      {
        id: 'pmq-hero',
        tabLabel: '01 Accueil & Normes',
        type: 'image',
        webp: './public/assets/images/optimized/pmq-corporate-hero.webp',
        fallback: './public/assets/images/images%20du%20site%20web%20PMQ/Screenshot%202026-12-09%20194018.png',
        width: 1687,
        height: 815,
        urlLabel: 'pmq-services.dz/fr',
        caption: 'Section d’accueil PMQ Services avec dossier technique interactif (20,4 °C / 42,5 % HR) et sélecteur trilingue FR / EN / AR.',
        alt: 'Page d’accueil du site web PMQ Services présentant la cartographie de température et d’humidité conforme FD X 15-140 et OMS'
      },
      {
        id: 'pmq-simulator',
        tabLabel: '02 Simulateur Thermique',
        type: 'image',
        webp: './public/assets/images/optimized/pmq-thermal-simulator.webp',
        fallback: './public/assets/images/images%20du%20site%20web%20PMQ/Screenshot%202026-12-09%20194038.png',
        width: 1182,
        height: 709,
        urlLabel: 'pmq-services.dz/simulateur-thermique',
        caption: 'Simulateur interactif de cartographie thermique permettant d’inspecter les gradients entre groupe de climatisation et quai de chargement.',
        alt: 'Simulateur interactif de cartographie thermique développé pour PMQ Services avec lecture de sonde en temps réel et zones froides/chaudes'
      }
    ]
  },
  {
    id: 'cabex-certification',
    category: 'corporate',
    categoryLabel: 'Plateforme Corporate B2B & Conversion',
    status: 'delivered',
    statusLabel: 'Déployé',
    title: 'CAB.EX Certification — Portail d’Audit ISO',
    client: 'EURL CAB.EX Certification Algeria',
    sector: 'Certification ISO & Contrôle Réglementaire',
    summary:
      'Portail institutionnel de l’organisme certificateur EURL CAB.EX (représentant officiel en Algérie de B-Advancy Certification Ltd UK), structuré autour de la demande d’audit ISO Phase 1 & 2.',
    challenge:
      'Traduire la rigueur documentaire d’un organisme d’audit accrédité (fiche EN/CR/001-00) dans une interface claire, crédible et orientée prise de contact.',
    highlights: [
      'Architecture claire orientée conversion : accès immédiat à la demande de certification et aux normes ISO',
      'Visuel technique intégré modélisant les étapes d’audit Phase 1 & Phase 2 et la traçabilité documentaire',
      'Barre d’accessibilité directe (téléphone professionnel et messagerie dédiée) optimisée B2B'
    ],
    techTags: ['Corporate B2B', 'Certification ISO', 'Conversion', 'UI Technique'],
    solutionTarget: 'corporate',
    media: [
      {
        id: 'cabex-hero',
        tabLabel: '01 Portail CAB.EX',
        type: 'image',
        webp: './public/assets/images/optimized/cabex-iso-portal.webp',
        fallback: './public/assets/images/image%20du%20site%20web%20CABEX/Screenshot%202026-12-09%20194509.png',
        width: 1888,
        height: 816,
        urlLabel: 'cabex.dz',
        caption: 'Interface corporate CAB.EX Certification : hiérarchie éditoriale nette, fiche EN/CR/001-00 et double appel à l’action.',
        alt: 'Site web corporate de EURL CAB.EX Certification Algeria présentant les services de certification ISO et la fiche EN/CR/001-00'
      }
    ]
  },
  {
    id: 'ahf-consulting',
    category: 'corporate',
    categoryLabel: 'Site Web Corporate & Catalogue Normatif',
    status: 'delivered',
    statusLabel: 'Déployé',
    title: 'AHF Consulting — Conseil & Audit QHSE',
    client: 'AHF Consulting',
    sector: 'Conseil QHSE & Accompagnement Normatif',
    summary:
      'Site vitrine multi-sections conçu pour un cabinet d’audit et de conseil QHSE en Algérie, mettant en avant les éditions ISO 2026 et un catalogue structuré de 9 référentiels industriels.',
    challenge:
      'Présenter un vaste portefeuille normatif (Qualité, Environnement, SST, Agroalimentaire, Automobile, Cybersécurité, Laboratoires) sans surcharger la navigation.',
    highlights: [
      'Bandeau d’actualité réglementaire dédié aux éditions ISO 9001, 14001 et 19011 v2026',
      'Catalogue visuel de 9 normes clés (ISO 9001, 14001, 45001, 22000, IATF 16949, ISO 27001, 13485, 17020, 17025)',
      'Section interactive des 4 domaines d’intervention QHSE et sélecteur multilingue'
    ],
    techTags: ['Catalogue ISO', 'QHSE', 'Multi-sections', 'SEO Technique'],
    solutionTarget: 'corporate',
    media: [
      {
        id: 'ahf-hero',
        tabLabel: '01 Accueil QHSE',
        type: 'image',
        webp: './public/assets/images/optimized/ahf-qhse-hero.webp',
        fallback: './public/assets/images/images%20du%20site%20web%20AHF/Screenshot%202026-12-09%20193751.png',
        width: 1886,
        height: 812,
        urlLabel: 'ahf-consulting.dz',
        caption: 'En-tête éditorial AHF Consulting avec bandeau des nouvelles éditions ISO v2026 et accès rapide aux services.',
        alt: 'Page d’accueil du site AHF Consulting dédiée au conseil, à l’audit et à la certification QHSE'
      },
      {
        id: 'ahf-catalog',
        tabLabel: '02 Catalogue 9 Normes',
        type: 'image',
        webp: './public/assets/images/optimized/ahf-iso-catalog.webp',
        fallback: './public/assets/images/images%20du%20site%20web%20AHF/Screenshot%202026-12-09%20193817.png',
        width: 1605,
        height: 672,
        urlLabel: 'ahf-consulting.dz/#normes',
        caption: 'Grille structurée couvrant 9 référentiels sectoriels de l’ISO 9001 à l’ISO 17025 et IATF 16949.',
        alt: 'Catalogue de 9 normes ISO et sectorielles sur le site AHF Consulting'
      },
      {
        id: 'ahf-domains',
        tabLabel: '03 Pôles QHSE',
        type: 'image',
        webp: './public/assets/images/optimized/ahf-qhse-domains.webp',
        fallback: './public/assets/images/images%20du%20site%20web%20AHF/Screenshot%202026-12-09%20193856.png',
        width: 1217,
        height: 635,
        urlLabel: 'ahf-consulting.dz/#domaines',
        caption: 'Cartes indexées des 4 domaines d’intervention : Qualité, Santé & sécurité au travail, HSE et Sécurité des aliments.',
        alt: 'Section Domaines d’intervention du site AHF Consulting avec 4 cartes indexées'
      }
    ]
  }
];
