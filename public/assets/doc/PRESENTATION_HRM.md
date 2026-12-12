# HRM — Human Resources Management

**Plateforme SIRH & Suite de Gestion des Opérations RH et Industrielles**

> **HRM** est une application web d'entreprise conçue avec **Python (Flask)**, **PostgreSQL (SQLAlchemy)** et **Bootstrap 5.3**. Elle centralise la gestion du personnel, la biométrie de pointage, les workflows d'approbation, la paie conforme à la législation algérienne, les déclarations légales et la génération de documents RH certifiés dans un environnement sécurisé et souverain.

---

## Partie 1 — Les Grands Titres de l'Application (Modules & Fonctionnalités)

### 1. Tableau de Bord & Analytique RH (*Dashboard*)
- **Indicateurs Clés de Performance (KPIs) en temps réel** : vue consolidée des effectifs, des mouvements récents et des demandes en attente.
- **Graphiques & Analytique des Congés et du Temps (*Leave & Time Analytics*)** : suivi des soldes de congés annuels, des acquisitions mensuelles et de l'absentéisme.
- **Alertes Légales Proactives** :
  - Compte à rebours de **10 jours** pour l'affiliation CNAS des nouvelles recrues (Loi 83-14).
  - Alertes d'échéance de **période d'essai** (15 jours avant terme) et suivi des contrats à durée déterminée (CDD).
- **Exports Direction** : génération de rapports Excel et export natif de présentations **PowerPoint (`.pptx`)** en format 16:9 intégrant graphiques haute définition et KPIs pour les comités de direction.

---

### 2. Effectifs & Organisation (*Workforce*)
- **Annuaire & Dossiers Numériques du Personnel (*Employees*)** : centralisation complète des fiches collaborateurs (contrats CDI/CDD, périodes d'essai, ancienneté, poste, NSS/CNAS, NIN, RIB/CCP, situation familiale et historique).
- **Organigramme Interactif (*Org-chart* & *My organisation*)** : visualisation dynamique de l'arbre hiérarchique complet de l'entreprise et des périmètres managériaux N+1 / N-1.
- **Structure Organisationnelle Multi-niveaux (*Departments*)** : découpage par Pôles, Directions, Départements et Services avec suivi des effectifs par unité.
- **Registres Légaux Obligatoires (*Legal Registers*)** : consultation et export en **PDF officiel certifié** (Registre unique du personnel et Registre des congés annuels) doté d'un QR Code de vérification, d'un horodatage UTC/Local et d'une empreinte cryptographique **SHA-256**.

---

### 3. Opérations RH, Présences & Workflows (*Operations*)
- **Hub des Demandes (*Request Hub*)** : gestion dématérialisée des demandes de congés annuels, jours de récupération, congés pour événements familiaux, congés maladie, avances sur salaire, missions et attestations administratives, avec validation automatique des soldes et circuit d'approbation multi-niveaux jusqu'à la validation finale RH.
- **Gestion des Présences (*Attendance & Team Attendances*)** : suivi individuel et par équipe des feuilles de présence, réconciliation automatique des pointages, détection des retards, absences et départs anticipés, et contrôle des heures supplémentaires dans le respect des plafonds légaux (Loi 90-11 Art. 31 : 8 h/semaine, 35 h/mois).
- **Délégation Intérimaire (*Interim Delegation*)** : transfert temporaire et borné dans le temps des pouvoirs d'approbation d'un responsable absent ou en déplacement, avec traçabilité complète et indicateur actif dans l'interface.
- **Notes & Instructions RH (*HR Notes & Instructions*)** : diffusion officielle de notes de service et mémos internes avec suivi des **accusés de lecture** (*read receipts*).

---

### 4. Paie Algérienne, Déclarations & Plannings (*Payroll*)
- **Moteur de Paie Algérien (Standard PC Paie DLG & LF 2022)** :
  - Calcul du salaire de base proratisé, du salaire de poste (assiette CNAS : 9 % salarié / 26 % employeur) et du salaire imposable.
  - Calcul officiel de l'**IRG progressif (Loi de Finances 2022)** incluant l'exonération totale jusqu'à 30 000 DA, le lissage dégressif des bas salaires, l'abattement spécifique handicap et la réduction de 50 % Grand Sud.
- **Bulletins de Paie & Studio de Modèles (*Payslips* & *Payslip Templates*)** : calcul mensuel individuel ou par lot, personnalisation du modèle de bulletin (logo, mise en page, champs affichés, QR Code) et édition PDF.
- **Déclarations Légales & Virements Bancaires (*Declarations & Exports*)** : génération automatisée des déclarations **CNAS DAC**, **CNAS DAS** (`.TXT`, `.ZIP`, `.XLSX`, `.PDF`), **DGI G50**, **DGI G29**, **Ordres de Virement Bancaires / CCP**, **Journal de Paie** et **Centralisateur Comptable SCF**.
- **Prêts & Avances sur Salaire (*Loans & Advances*)** : gestion des prêts sociaux et avances avec échéanciers jusqu'à 60 mensualités et retenue automatique sur les bulletins de paie.
- **Catalogue des Rubriques & Transfert / Sauvegarde (*Rubrics Catalog* & *Transfer / Backup*)** : paramétrage des primes, indemnités et retenues (bases CNAS/IRG) et export/import de sauvegardes compatibles PC Paie.
- **Horaires, Rotations & Jours Fériés (*Shifts & Schedules* & *Holidays*)** : configuration des équipes et rotations (dont 3x8), tolérances de retard, règles de majoration week-end et heures supplémentaires, et calendrier des jours fériés nationaux et religieux.

---

### 5. Studio de Documents RH & Signature Électronique (*HR*)
- **Documents Studio & Modèles Word** : éditeur intégré et import de modèles **`.docx`** avec remplissage automatique à partir des données employé et paie (attestations de travail, certificats de salaire, contrats, etc.).
- **Signature & Cachet Électronique (Loi 15-04)** : apposition de signatures et cachets électroniques certifiés intégrant QR Code de contrôle, horodatage et empreinte SHA-256.
- **Historique des Documents Générés (*Documents Generated*)** : archivage, consultation et téléchargement en PDF des documents délivrés aux collaborateurs.

---

### 6. Administration, Biométrie & Gouvernance (*Administration*)
- **Hub de Gestion des Accès (*Access Management Hub*)** : gestion des comptes utilisateurs, matrice de permissions granulaire par rôle et poste (**RBAC**), et administration des postes et lignes hiérarchiques.
- **Intégration Biométrique ZKTeco (*ZK Devices* & *ZK Logs*)** : connexion directe aux pointeuses ZKTeco, synchronisation automatique des pointages, consultation des journaux bruts et alimentation directe du calcul de présence et de paie.
- **Paramètres Entreprise (*Company Settings*)** : configuration des identifiants légaux de l'employeur (RC, NIF, NIS, CNAS), du logo et des paramètres de paie par défaut.
- **Journal d'Audit & Hub Juridique (*Audit Trail* & *Legal & Privacy Hub*)** : traçabilité complète des actions critiques et espace dédié à la conformité réglementaire (Lois 90-11 et 18-07).

---

### 7. Ergonomie, Recherche & Sécurité Utilisateur
- **Recherche Globale Bilingue (FR/EN)** : accès instantané aux pages, modules et demandes depuis une barre de recherche unifiée.
- **Centre de Notifications** : alertes en temps réel sur les validations, notes RH non lues et échéances.
- **Personnalisation de l'Interface** : choix parmi **10 thèmes** (clair, sombre, haut contraste), barre latérale redimensionnable/repliable et interface responsive.
- **Protection de Session** : déconnexion automatique paramétrable en cas d'inactivité (de 5 minutes à 1 heure) et parcours d'activation sécurisé à la première connexion.

---

## Partie 2 — Les Avantages Majeurs de l'Application

### 1. Fiabilité Totale de la Paie et Suppression des Fuites Salariales
Le raccordement direct entre les pointeuses biométriques **ZKTeco**, le suivi des présences, les demandes validées et le moteur de paie garantit que chaque heure travaillée ou majorée est vérifiée. L'entreprise élimine les ressaisies manuelles, les erreurs de calcul d'IRG/CNAS et les paiements d'heures supplémentaires non justifiées.

### 2. Conformité Réglementaire Algérienne Native
Conçue autour du droit social et fiscal algérien, la plateforme intègre nativement les règles de la **Loi 90-11** (durée légale de 40 h/semaine, plafonds d'heures supplémentaires Art. 31, congés annuels et Grand Sud, périodes d'essai, registres obligatoires), la **Loi 83-14** (affiliation CNAS sous 10 jours), la **LF 2022** (barème IRG), la **Loi 18-07 / ANPDP** (protection des données personnelles et consentement biométrique), la **Loi 15-04** (valeur probante des documents électroniques) ainsi que les **Ordonnances 03-05 et 03-06** (propriété intellectuelle).

### 3. Accélération des Processus RH et Zéro Goulot d'Étranglement
La dématérialisation complète des demandes et des approbations réduit drastiquement les délais de traitement (jusqu'à **85 % plus rapide** par rapport aux circuits papier). Grâce au moteur de **délégation intérimaire**, l'absence d'un manager ou d'un directeur ne bloque plus jamais la validation des congés ou des opérations courantes. En parallèle, la génération des bulletins, déclarations (DAS, DAC, G50, G29), virements et attestations s'effectue en quelques clics.

### 4. Souveraineté Nationale des Données
Conformément à l'**article 5 de la Loi 15-04**, l'architecture repose sur une base **PostgreSQL** hébergée localement sur le territoire algérien. Les dossiers du personnel et les données biométriques issues des terminaux ZKTeco restent strictement maîtrisés en interne, sans synchronisation vers des services cloud étrangers non souverains.

### 5. Sécurité Bancaire, Intégrité Probante et Traçabilité
- Contrôle d'accès granulaire par rôle et poste (**RBAC**), gestion stricte du cycle de vie des mots de passe et déconnexion automatique sur inactivité.
- **Journal d'audit** complet enregistrant les opérations sensibles et modifications d'entités.
- **Scellement documentaire** par empreinte **SHA-256**, horodatage certifié et **QR Code** sur les registres légaux et documents RH générés.

### 6. Pilotage Stratégique Simplifié pour la Direction
Les dirigeants et responsables RH disposent d'indicateurs visuels instantanés sur l'absentéisme, les soldes de congés et la masse salariale, avec la possibilité d'exporter des supports **PowerPoint (`.pptx`)** et **Excel** directement exploitables en réunion.

### 7. Interopérabilité & Socle Technique Industriel
L'application assure une continuité avec les standards existants (**PC Paie DLG**, import de modèles **Word `.docx`**, exports **`.TXT` / `.ZIP` / `.XLSX` / `.PDF`** pour la CNAS, la DGI et les banques) tout en s'appuyant sur une stack éprouvée et maintenable (**Python 3.12 / Flask**, **PostgreSQL / SQLAlchemy**, **Bootstrap 5.3**).

---

## Partie 3 — Synthèse : Modules & Valeur Ajoutée

| Grand Titre / Module | Périmètre Couvert | Avantage Principal pour l'Entreprise |
| :--- | :--- | :--- |
| **Dashboard & Analytique** | KPIs, soldes congés/temps, alertes CNAS/essai, exports `.pptx` & Excel | Visibilité immédiate et reporting direction prêt à l'emploi |
| **Workforce (Effectifs)** | Fiches employés, contrats, organigramme, départements, registres légaux | Centralisation des dossiers et conformité aux inspections du travail |
| **Operations (Opérations)** | Hub demandes, présences, délégation intérimaire, notes RH | Circuits d'approbation fluides sans blocage managérial |
| **Payroll (Paie & Plannings)** | Moteur PC Paie / LF 2022, bulletins, DAC/DAS/G50/G29, prêts, 3x8 | Paie exacte, déclarations fiscales/sociales prêtes et zéro fuite salariale |
| **HR (Documents Studio)** | Modèles `.docx`, auto-remplissage, signature électronique Loi 15-04 | Édition instantanée d'attestations et contrats à valeur probante |
| **Administration & Biométrie** | RBAC, hiérarchie, pointeuses ZKTeco, paramètres entreprise, audit | Sécurité renforcée, données souveraines et traçabilité intégrale |
