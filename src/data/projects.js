/**
 * Softneer — Données structurées des produits propriétaires et réalisations clients.
 * Tous les chemins médias pointent exclusivement vers des fichiers réels dans ./public/assets/.
 */

export const SOLUTIONS_MAP = {
  erp: 'ERP & Gestion RH / Paie (HRM+, Nexére, Sur mesure)',
  webapp: 'Application Web Métier',
  corporate: 'Site Web Corporate & Outil B2B',
  automation: 'Automatisation & Intégration API',
  other: 'Autre / Architecture sur mesure'
};

export const PROJECTS = [
  {
    id: 'hrm-plus',
    slug: 'hrm-plus',
    category: 'erp',
    categoryLabel: 'Application Web · Gestion RH, Paie & Biométrie',
    status: 'production',
    statusLabel: 'En production',
    title: 'HRM+ — Plateforme RH, Paie Algérienne & Biométrie ZKTeco',
    client: 'Produit Softneer',
    sector: 'Industrie, Pharmaceutique & Entreprises multi-sites',
    summary:
      'Application web d’entreprise développée avec Python (Flask), PostgreSQL (SQLAlchemy) et Bootstrap 5.3 : gestion du personnel, pointage biométrique ZKTeco, paie conforme (PC Paie DLG & LF 2022), déclarations CNAS/DGI et documents scellés SHA-256.',
    context:
      'Les entreprises industrielles et multi-sites gèrent des effectifs soumis aux contrôles de l’Inspection du Travail et de la CNAS sur plusieurs équipes et rotations (dont 3x8), avec des pointeuses ZKTeco hétérogènes et des dossiers dispersés.',
    problem:
      'Éliminer les ressaisies manuelles et fuites salariales entre pointeuses biométriques, demandes d’absence et paie, tout en garantissant la préparation rapide des registres Loi 90-11 et des déclarations CNAS DAC/DAS et DGI G50/G29.',
    solution:
      'Déploiement d’une architecture souveraine en Python (Flask) et PostgreSQL hébergée en Algérie (Loi 15-04 Art. 5 & Loi 18-07) reliant biométrie ZKTeco, hub de demandes avec délégation intérimaire, moteur de paie LF 2022, studio Word (.docx) et scellement SHA-256.',
    challenge:
      'Fiabiliser la traçabilité interne de bout en bout (pointage → présence → paie → déclarations) et accélérer les validations hiérarchiques sans goulot d’étranglement.',
    result:
      'Traitement des demandes jusqu’à 85 % plus rapide grâce aux workflows dématérialisés et à la délégation intérimaire, paie vérifiée au dinar près et export immédiat des présentations PowerPoint (.pptx), Excel et déclarations sociales/fiscales.',
    metrics: [
      { label: 'Stack & Souveraineté', value: 'Python Flask · PostgreSQL · Algérie' },
      { label: 'Accélération RH', value: 'Jusqu’à 85 % plus rapide' },
      { label: 'Paie & Déclarations', value: 'LF 2022 · DAC/DAS · G50/G29' }
    ],
    highlights: [
      'Moteur de paie algérien (standard PC Paie DLG & LF 2022 : IRG progressif, exonération ≤ 30 000 DA, abattement Grand Sud 50 %, CNAS 9 % / 26 %) + exports CNAS DAC/DAS, DGI G50/G29, virements CCP/bancaires et Centralisateur SCF',
      'Intégration biométrique ZKTeco (ZK Devices & ZK Logs), rotations 3x8, respect Loi 90-11 Art. 31 (8 h/sem, 35 h/mois), alertes CNAS 10 jours (Loi 83-14) et fin de période d’essai (15 jours avant terme)',
      'Studio de documents Word (.docx) avec signature & cachet électronique (Loi 15-04, SHA-256, UTC, QR Code), délégation intérimaire, exports PowerPoint (.pptx) 16:9, RBAC et 10 thèmes d’interface'
    ],
    modules: [
      {
        code: '01 · Dashboard',
        title: 'Tableau de Bord & Analytique RH',
        desc: 'KPIs effectifs/congés temps réel, alertes CNAS 10j et périodes d’essai (15j), exports Excel et PowerPoint (.pptx) 16:9.'
      },
      {
        code: '02 · Workforce',
        title: 'Effectifs, Organigramme & Registres',
        desc: 'Dossiers CDI/CDD (NSS, NIN, RIB/CCP), organigramme interactif N+1/N-1 et registres légaux PDF scellés SHA-256 + QR Code.'
      },
      {
        code: '03 · Operations',
        title: 'Hub Demandes, Présences & Intérim',
        desc: 'Validation multi-niveaux jusqu’à 85 % plus rapide, délégation intérimaire bornée, notes RH avec accusés de lecture et plafonds 8h/sem.'
      },
      {
        code: '04 · Payroll',
        title: 'Paie LF 2022 & Déclarations Légales',
        desc: 'Calcul PC Paie DLG / IRG progressif, prêts jusqu’à 60 mensualités, rotations 3x8, DAC/DAS, G50/G29 et virements bancaires/CCP.'
      },
      {
        code: '05 · HR Studio',
        title: 'Documents .docx & Signature Loi 15-04',
        desc: 'Import de modèles Word (.docx) auto-remplis, signature et cachet électroniques certifiés avec horodatage UTC, SHA-256 et QR Code.'
      },
      {
        code: '06 · Admin & Bio',
        title: 'Biométrie ZKTeco, RBAC & Sécurité',
        desc: 'Collecte directe ZK Devices/Logs, permissions granulaires RBAC, recherche FR/EN, 10 thèmes et souveraineté PostgreSQL en Algérie.'
      }
    ],
    techTags: ['Python Flask', 'PostgreSQL', 'ZKTeco', 'Paie LF 2022', 'SHA-256', 'Loi 90-11 & 15-04'],
    solutionTarget: 'erp',
    media: [
      {
        id: 'hrm-video-ui',
        tabLabel: '01 Démo UI',
        type: 'video',
        inlineSrc: './public/assets/videos/hrm-ui-loop-720p.mp4',
        src: './public/assets/videos/hrm-ui-loop.mp4',
        fullSrc: './public/assets/videos/hrm-full-demo.mp4',
        subtitlesFr: './public/assets/videos/hrm-full-demo.fr.vtt',
        posterAvif: './public/assets/images/optimized/hrm-poster-workflow.avif',
        poster: './public/assets/images/optimized/hrm-poster-workflow.webp',
        width: 1920,
        height: 1080,
        urlLabel: 'hrm-plus.softneer.dz/legal-registers/art-156',
        caption: 'Workflow d’approbation N+1/RH, génération du registre Art. 156 avec scellé SHA-256 et alertes d’échéances CNAS.',
        alt: 'Démonstration vidéo de l’interface HRM+ : validation des demandes N+1 et export du registre Article 156'
      },
      {
        id: 'hrm-video-sha256',
        tabLabel: '02 Registre Art. 156',
        type: 'video',
        inlineSrc: './public/assets/videos/hrm-compliance-sha256-720p.mp4',
        src: './public/assets/videos/hrm-compliance-sha256.mp4',
        posterAvif: './public/assets/images/optimized/hrm-poster-sha256.avif',
        poster: './public/assets/images/optimized/hrm-poster-sha256.webp',
        width: 1920,
        height: 1080,
        urlLabel: 'hrm-plus.softneer.dz/legal-registers/sha256',
        caption: 'Focus sur le scellé d’intégrité SHA-256, l’horodatage UTC (Loi 15-04), le QR Code et les échéances CNAS.',
        alt: 'Vidéo focus sur l’export du registre Article 156 avec scellé SHA-256 dans HRM+'
      },
      {
        id: 'hrm-video-audio',
        tabLabel: '03 Présentation Audio (0:21)',
        type: 'video',
        src: './public/assets/videos/hrm-full-demo.mp4',
        subtitlesFr: './public/assets/videos/hrm-full-demo.fr.vtt',
        posterAvif: './public/assets/images/optimized/hrm-poster-workflow.avif',
        poster: './public/assets/images/optimized/hrm-poster-workflow.webp',
        width: 1920,
        height: 1080,
        withAudio: true,
        urlLabel: 'hrm-plus.softneer.dz/presentation-audio',
        caption: 'Présentation complète avec piste audio et sous-titres français (21 secondes, 1080p) du scénario HRM+.',
        alt: 'Présentation vidéo complète avec audio et sous-titres de HRM+'
      },
      {
        id: 'hrm-analytics',
        tabLabel: '04 Analytics RH',
        type: 'image',
        avif: './public/assets/images/optimized/hrm-analytics-dashboard.avif',
        webp: './public/assets/images/optimized/hrm-analytics-dashboard.webp',
        fallback: './public/assets/images/images%20de%20la%20web%20app%20HRM%2B/Capture%20d%27%C3%A9cran%202026-12-18%20160851.png',
        width: 1906,
        height: 1066,
        urlLabel: 'hrm-plus.softneer.dz/dashboard/analytics',
        caption: 'Tableau de bord Workforce & Talent Analytics : effectifs actifs, courbe d’embauche sur 12 mois et répartition par département.',
        alt: 'Capture d’écran du tableau de bord analytique HRM+ affichant la trajectoire de recrutement sur 12 mois et l’allocation des effectifs par département'
      },
      {
        id: 'hrm-portal',
        tabLabel: '05 Portail 8 Modules',
        type: 'image',
        avif: './public/assets/images/optimized/hrm-modular-portal.avif',
        webp: './public/assets/images/optimized/hrm-modular-portal.webp',
        fallback: './public/assets/images/images%20de%20la%20web%20app%20HRM%2B/Screenshot%202026-12-09%20194230.png',
        width: 1774,
        height: 947,
        urlLabel: 'hrm-plus.softneer.dz/portal',
        caption: 'Architecture unifiée reliant Dashboard, Effectifs, Hub Demandes, Paie LF 2022, Studio Documents et Biométrie ZKTeco.',
        alt: 'Portail d’accès unifié de HRM+ présentant les modules connectés autour du noyau RH et Paie'
      }
    ]
  },
  {
    id: 'nexere-erp',
    slug: 'nexere-erp',
    category: 'erp',
    categoryLabel: 'Big ERP · En développement (Coming Soon)',
    status: 'development',
    statusLabel: 'Coming Soon',
    title: 'Nexére — Big ERP Modulaire PME & Industrie',
    client: 'R&D Softneer',
    sector: 'Distribution, Industrie & Services Techniques',
    summary:
      'Suite ERP unifiée actuellement en développement actif, articulant pilotage financier en DZD, gestion des stocks, achats/ventes, assurance qualité, ressources humaines et maintenance GMAO.',
    context:
      'Les PME industrielles et de distribution utilisent fréquemment des outils séparés pour le stock, la facturation, la qualité et la maintenance des équipements, créant des écarts de pilotage.',
    problem:
      'Unifier dans une seule interface réactive les flux opérationnels souvent cloisonnés entre comptabilité matière, qualité, RH et maintenance équipements.',
    solution:
      'Conception d’une console ERP modulaire centrée sur les flux en dinar algérien (DZD), intégrant 7 pôles natifs reliés à une base de données unique — avec HRM+ directement embarqué comme module RH & Paie pour offrir une migration directe aux clients équipés de HRM+.',
    challenge:
      'Maintenir une interface rapide et lisible tout en regroupant des indicateurs financiers, logistiques, qualité et GMAO.',
    result:
      'Noyau d’interface et tableau de bord consolidé opérationnels en environnement de développement actif, garantissant une continuité native entre HRM+ et Nexére ERP.',
    metrics: [
      { label: 'Pôles applicatifs', value: '7 modules ERP natifs' },
      { label: 'Devise native', value: 'DZD (Dinar algérien)' },
      { label: 'Statut actuel', value: 'En développement' }
    ],
    highlights: [
      'Module RH nativement propulsé par HRM+ : si vous utilisez déjà HRM+, vos dossiers salariés, pointages et historiques de paie migrent sans effort vers Nexére',
      'Pilotage consolidé en DZD : chiffre d’affaires mensuel, commandes en attente et projets actifs',
      'Module Assurance Qualité (taux de défauts, audits validés), Stocks avec seuils d’alerte, Ventes/Achats et Maintenance GMAO'
    ],
    techTags: ['ERP', 'DZD', 'Stocks', 'Qualité', 'GMAO', 'En développement'],
    solutionTarget: 'erp',
    brandBadge: './public/assets/images/optimized/nexere-logo.png',
    media: [
      {
        id: 'nexere-presentation-video',
        tabLabel: '01 Présentation Vidéo (0:20)',
        type: 'video',
        src: './public/assets/videos/nexere-presentation.mp4',
        poster: './public/assets/images/optimized/nexere-presentation-hero.webp',
        width: 1920,
        height: 1080,
        withAudio: true,
        urlLabel: 'app.nexere.dz/presentation',
        caption: 'Présentation vidéo officielle de Nexére Big ERP (20 secondes, Full HD) : une seule plateforme unifiée pour la qualité, les RH, les stocks, les ventes/achats et la maintenance GMAO.',
        alt: 'Vidéo de présentation de la suite Nexére Big ERP présentant les modules Qualité, RH, Inventaire, Achats/Ventes et Maintenance'
      },
      {
        id: 'nexere-presentation-banner',
        tabLabel: '02 Vue Unifiée ERP',
        type: 'image',
        webp: './public/assets/images/optimized/nexere-presentation-hero.webp',
        fallback: './public/assets/images/optimized/nexere-presentation-hero.jpg',
        width: 1920,
        height: 1080,
        urlLabel: 'app.nexere.dz/overview',
        caption: 'Nexére — One ERP. Every department : convergence des pôles Qualité, RH, Inventaire, Achats/Ventes et Maintenance GMAO.',
        alt: 'Visuel de présentation Nexére Big ERP : One ERP, Every department — Qualité, RH, Inventaire, Achats/Ventes et Maintenance'
      },
      {
        id: 'nexere-dashboard',
        tabLabel: '03 Console ERP',
        type: 'image',
        avif: './public/assets/images/optimized/nexere-erp-dashboard.avif',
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
    slug: 'pmq-services',
    category: 'corporate',
    categoryLabel: 'Site Web Corporate & Simulateur Métier',
    status: 'delivered',
    statusLabel: 'Déployé',
    title: 'PMQ Services — Métrologie & Cartographie Thermique',
    client: 'PMQ Services',
    sector: 'Métrologie Industrielle & Pharmaceutique',
    summary:
      'Plateforme corporate multilingue (FR / EN / AR) dédiée à la qualification thermique et hygrométrique des entrepôts et chambres froides selon les référentiels ANPP, FD X 15-140 et OMS Annexe 9.',
    context:
      'PMQ Services intervient auprès des laboratoires pharmaceutiques, distributeurs et entrepôts logistiques soumis aux exigences strictes de qualification de stockage.',
    problem:
      'Rendre tangibles des protocoles de qualification métrologique complexes dès la visite du site tout en générant des demandes de devis qualifiées en trois langues.',
    solution:
      'Développement d’un portail trilingue (FR / EN / AR) intégrant un simulateur interactif de cartographie thermique en entrepôt (visualisation des gradients chauds/froids et lecture de sonde en temps réel).',
    challenge:
      'Démontrer visuellement la maîtrise des points critiques thermiques (groupe climatisation vs quai de chargement) sans alourdir la navigation.',
    result:
      'Mise en ligne d’une plateforme technique structurée autour des normes FD X 15-140, ANPP et OMS Annexe 9 avec parcours direct de demande de devis.',
    metrics: [
      { label: 'Couverture linguistique', value: '3 langues (FR · EN · AR)' },
      { label: 'Outil métier intégré', value: 'Simulateur 15,8 °C – 24,8 °C' },
      { label: 'Référentiels présentés', value: 'ANPP · FD X 15-140 · OMS' }
    ],
    highlights: [
      'Simulateur interactif de cartographie thermique intégré (détection point froid 15,8 °C / point chaud 24,8 °C)',
      'Interface trilingue FR / EN / AR avec sélecteur de plage thermique et présentation ANPP / OMS',
      'Parcours de conversion direct vers devis technique et contact WhatsApp professionnel'
    ],
    techTags: ['FR / EN / AR', 'Simulateur UI', 'FD X 15-140', 'B2B'],
    solutionTarget: 'corporate',
    liveUrl: 'https://beldimohamedlamine-ux.github.io/PMQ-web-site/',
    gallery: [
      {
        id: 'pmq-g-hero',
        title: 'Accueil & Qualification ANPP / OMS',
        webp: './public/assets/images/sites-gallery/pmq-01-hero.webp',
        fallback: './public/assets/images/sites-gallery/pmq-01-hero.png',
        width: 1440,
        height: 900,
        caption: 'Accueil (Hero) — Présentation métrologie & qualification (FR/EN/AR) avec carte Dossier Technique de Qualification conforme ANPP & OMS.',
        alt: 'Capture live de la page d’accueil du site PMQ Services'
      },
      {
        id: 'pmq-g-simulator',
        title: 'Simulateur de Cartographie Thermique',
        webp: './public/assets/images/sites-gallery/pmq-02-simulator.webp',
        fallback: './public/assets/images/sites-gallery/pmq-02-simulator.png',
        width: 1440,
        height: 900,
        caption: 'Simulateur interactif de cartographie thermique — Visualisation des gradients thermiques, points chaud/froid et lecture sonde en temps réel.',
        alt: 'Capture live du simulateur interactif de cartographie thermique sur PMQ Services'
      },
      {
        id: 'pmq-g-domaines',
        title: 'Domaines & Enceintes Qualifiées',
        webp: './public/assets/images/sites-gallery/pmq-03-domaines.webp',
        fallback: './public/assets/images/sites-gallery/pmq-03-domaines.png',
        width: 1440,
        height: 900,
        caption: 'Domaines d’intervention & enceintes qualifiées — Magasins, entrepôts logistiques, chambres froides, congélateurs et bibliothèques d’échantillons.',
        alt: 'Capture live des domaines d’intervention et enceintes qualifiées sur PMQ Services'
      },
      {
        id: 'pmq-g-equipements',
        title: 'Équipements & Data Loggers',
        webp: './public/assets/images/sites-gallery/pmq-04-equipements.webp',
        fallback: './public/assets/images/sites-gallery/pmq-04-equipements.png',
        width: 1440,
        height: 900,
        caption: 'Équipements & métrologie — Catalogue de thermo-hygromètres et enregistreurs de données (Data Loggers USB TempU03 & Testo 174H).',
        alt: 'Capture live du catalogue d’équipements métrologiques sur PMQ Services'
      }
    ],
    media: [
      {
        id: 'pmq-hero',
        tabLabel: '01 Accueil & Normes',
        type: 'image',
        avif: './public/assets/images/optimized/pmq-corporate-hero.avif',
        webp: './public/assets/images/optimized/pmq-corporate-hero.webp',
        fallback: './public/assets/images/images%20du%20site%20web%20PMQ/Screenshot%202026-12-09%20194018.png',
        width: 1687,
        height: 815,
        urlLabel: 'pmq-services.dz/fr',
        caption: 'Section d’accueil PMQ Services avec dossier technique interactif (20,4 °C / 42,5 % HR) et sélecteur trilingue FR / EN / AR.',
        alt: 'Page d’accueil du site web PMQ Services présentant la cartographie de température et d’humidité selon FD X 15-140 et OMS'
      },
      {
        id: 'pmq-simulator',
        tabLabel: '02 Simulateur Thermique',
        type: 'image',
        avif: './public/assets/images/optimized/pmq-thermal-simulator.avif',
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
    slug: 'cabex-certification',
    category: 'corporate',
    categoryLabel: 'Plateforme Corporate B2B & Conversion',
    status: 'delivered',
    statusLabel: 'Déployé',
    title: 'CAB.EX Certification — Portail d’Audit ISO',
    client: 'EURL CAB.EX Certification Algeria',
    sector: 'Certification ISO & Contrôle Réglementaire',
    summary:
      'Portail institutionnel de l’organisme certificateur EURL CAB.EX (représentant officiel en Algérie de B-Advancy Certification Ltd UK), structuré autour de la demande d’audit ISO Phase 1 & 2.',
    context:
      'En tant que représentant en Algérie de B-Advancy Certification Ltd (UK), EURL CAB.EX avait besoin d’une présence web reflétant la rigueur documentaire des audits ISO.',
    problem:
      'Traduire le sérieux réglementaire d’un organisme d’audit (fiche de renseignements EN/CR/001-00, audits Phase 1 & 2) dans une interface claire et orientée prise de rendez-vous.',
    solution:
      'Architecture sobre articulée autour d’un schéma visuel du processus d’audit, d’un accès direct aux normes ISO et de points de contact professionnels immédiats.',
    challenge:
      'Éviter le style plaquette générique tout en guidant rapidement les dirigeants et responsables qualité vers la demande de certification.',
    result:
      'Portail B2B structuré avec double appel à l’action (« Demander une certification » / « Découvrir nos normes ISO ») et mise en avant de la fiche EN/CR/001-00.',
    metrics: [
      { label: 'Parcours documentaire', value: 'Fiche EN/CR/001-00' },
      { label: 'Phases modélisées', value: 'Audits Phase 1 & Phase 2' },
      { label: 'Partenaire représenté', value: 'B-Advancy Certification UK' }
    ],
    highlights: [
      'Architecture claire orientée conversion : accès immédiat à la demande de certification et aux normes ISO',
      'Visuel technique intégré modélisant les étapes d’audit Phase 1 & Phase 2 et la traçabilité documentaire',
      'Barre d’accessibilité directe (téléphone professionnel et messagerie dédiée) optimisée B2B'
    ],
    techTags: ['Corporate B2B', 'Certification ISO', 'Conversion', 'UI Technique'],
    solutionTarget: 'corporate',
    liveUrl: 'https://beldimohamedlamine-ux.github.io/CABEX-web-site/',
    gallery: [
      {
        id: 'cabex-g-hero',
        title: 'Accueil & Accréditations ISO',
        webp: './public/assets/images/sites-gallery/cabex-01-hero.webp',
        fallback: './public/assets/images/sites-gallery/cabex-01-hero.png',
        width: 1440,
        height: 900,
        caption: 'Accueil (Hero) — Certification ISO internationale en Algérie, indicateurs clés et bandeau des accréditations partenaires (B-ADVANCY, ASIB, IAF).',
        alt: 'Capture live de la page d’accueil du site CAB.EX Certification Algeria'
      },
      {
        id: 'cabex-g-normes',
        title: 'Catalogue des Normes ISO',
        webp: './public/assets/images/sites-gallery/cabex-02-normes.webp',
        fallback: './public/assets/images/sites-gallery/cabex-02-normes.png',
        width: 1440,
        height: 900,
        caption: 'Domaines de certification — Catalogue interactif des normes ISO filtrable par secteur (Qualité, HSE & Énergie, Alimentaire & Médical, Sécurité IT).',
        alt: 'Capture live du catalogue interactif des normes ISO sur CAB.EX Algeria'
      },
      {
        id: 'cabex-g-methodo',
        title: 'Cycle & Méthodologie d’Audit',
        webp: './public/assets/images/sites-gallery/cabex-03-methodologie.webp',
        fallback: './public/assets/images/sites-gallery/cabex-03-methodologie.png',
        width: 1440,
        height: 900,
        caption: 'Méthodologie d’audit — Parcours interactif du cycle de certification structuré sur 3 ans avec illustration isométrique.',
        alt: 'Capture live du cycle de certification ISO sur 3 ans sur CAB.EX Algeria'
      },
      {
        id: 'cabex-g-fiche',
        title: 'Fiche EN/CR/001-00 Interactive',
        webp: './public/assets/images/sites-gallery/cabex-04-fiche.webp',
        fallback: './public/assets/images/sites-gallery/cabex-04-fiche.png',
        width: 1440,
        height: 900,
        caption: 'Fiche de renseignements en ligne (EN/CR/001-00) — Formulaire de demande de certification et pré-audit ISO en 5 étapes avec sauvegarde automatique.',
        alt: 'Capture live du formulaire de demande de certification EN/CR/001-00 sur CAB.EX Algeria'
      }
    ],
    media: [
      {
        id: 'cabex-hero',
        tabLabel: '01 Portail CAB.EX',
        type: 'image',
        avif: './public/assets/images/optimized/cabex-iso-portal.avif',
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
    slug: 'ahf-consulting',
    category: 'corporate',
    categoryLabel: 'Site Web Corporate & Catalogue Normatif',
    status: 'delivered',
    statusLabel: 'Déployé',
    title: 'AHF Consulting — Conseil & Audit QHSE',
    client: 'AHF Consulting',
    sector: 'Conseil QHSE & Accompagnement Normatif',
    summary:
      'Site vitrine multi-sections conçu pour un cabinet d’audit et de conseil QHSE en Algérie, mettant en avant les éditions ISO 2026 et un catalogue structuré de 9 référentiels industriels.',
    context:
      'AHF Consulting accompagne des entreprises de toutes tailles et de tous secteurs industriels dans la mise en place de systèmes de management Qualité, Hygiène, Sécurité et Environnement.',
    problem:
      'Présenter un vaste portefeuille normatif (9 normes sectorielles distinctes) sans alourdir le parcours ni perdre le visiteur.',
    solution:
      'Conception d’une interface structurée combinant bandeau d’actualité sur les éditions 2026 (ISO 9001, 14001, 19011), grille visuelle de 9 référentiels et cartes d’intervention indexées.',
    challenge:
      'Maintenir une lecture fluide entre actualités normatives, détail des standards ISO/IATF et prise de contact directe.',
    result:
      'Catalogue complet couvrant 9 standards industriels et 4 pôles d’intervention QHSE avec accès multilingue et lien direct vers les canaux de contact.',
    metrics: [
      { label: 'Normes couvertes', value: '9 référentiels ISO / IATF' },
      { label: 'Pôles QHSE', value: '4 domaines indexés' },
      { label: 'Actualité intégrée', value: 'Éditions ISO v2026' }
    ],
    highlights: [
      'Bandeau d’actualité dédié aux éditions ISO 9001, 14001 et 19011 v2026',
      'Catalogue visuel de 9 normes clés (ISO 9001, 14001, 45001, 22000, IATF 16949, ISO 27001, 13485, 17020, 17025)',
      'Section interactive des 4 domaines d’intervention QHSE et sélecteur multilingue'
    ],
    techTags: ['Catalogue ISO', 'QHSE', 'Multi-sections', 'SEO Technique'],
    solutionTarget: 'corporate',
    liveUrl: 'https://beldimohamedlamine-ux.github.io/Web-site-AHF/',
    gallery: [
      {
        id: 'ahf-g-hero',
        title: 'Accueil & Éditions ISO 2026',
        webp: './public/assets/images/sites-gallery/ahf-01-hero.webp',
        fallback: './public/assets/images/sites-gallery/ahf-01-hero.png',
        width: 1440,
        height: 900,
        caption: 'Accueil (Hero) — Bandeau spécial nouvelles éditions ISO 2026, carrousel éditorial QHSE et pôles d’expertise (Qualité, SST, HSE, Alimentaire).',
        alt: 'Capture live de la page d’accueil du site AHF Consulting'
      },
      {
        id: 'ahf-g-processus',
        title: 'Accompagnement en 5 Phases',
        webp: './public/assets/images/sites-gallery/ahf-02-processus.webp',
        fallback: './public/assets/images/sites-gallery/ahf-02-processus.png',
        width: 1440,
        height: 900,
        caption: 'Processus d’accompagnement en 5 phases — Démarche structurée du diagnostic initial jusqu’à la surveillance et l’amélioration continue.',
        alt: 'Capture live du processus d’accompagnement QHSE en 5 phases sur AHF Consulting'
      },
      {
        id: 'ahf-g-referentiels',
        title: 'Catalogue des 9 Référentiels',
        webp: './public/assets/images/sites-gallery/ahf-03-referentiels.webp',
        fallback: './public/assets/images/sites-gallery/ahf-03-referentiels.png',
        width: 1440,
        height: 900,
        caption: 'Référentiels couverts — Grille visuelle des 9 normes couvertes (ISO 9001, 14001, 45001, 22000, IATF 16949, 27001, 13485, 17020, 17025).',
        alt: 'Capture live des 9 normes ISO et sectorielles couvertes par AHF Consulting'
      },
      {
        id: 'ahf-g-services',
        title: 'Nos Services QHSE',
        webp: './public/assets/images/sites-gallery/ahf-04-services.webp',
        fallback: './public/assets/images/sites-gallery/ahf-04-services.png',
        width: 1440,
        height: 900,
        caption: 'Nos services — Présentation claire des 4 pôles d’intervention du cabinet (Accompagnement, Formation, Audit, Conseil).',
        alt: 'Capture live de la section Nos services du site AHF Consulting'
      }
    ],
    media: [
      {
        id: 'ahf-hero',
        tabLabel: '01 Accueil QHSE',
        type: 'image',
        avif: './public/assets/images/optimized/ahf-qhse-hero.avif',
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
        avif: './public/assets/images/optimized/ahf-iso-catalog.avif',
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
        avif: './public/assets/images/optimized/ahf-qhse-domains.avif',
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
