import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
    {
        id: 'evenia-ticket',
        title: 'Evenia Ticket',
        category: 'Plateforme de billetterie événementielle',
        period: '2023 – aujourd’hui',
        contextBadge: 'Projet phare · Production & Évolution continue',
        tagline:
            'Écosystème de billetterie numérique pour concerts, événements sportifs et organisateurs avec validation par QR Code.',
        shortDescription:
            'Plateforme complète permettant aux organisateurs de créer et piloter leurs événements, émettre des billets électroniques sécurisés par QR Code et contrôler les accès sur le terrain.',
        problemSolved:
            'La billetterie traditionnelle souffre de fraudes, de billets dupliqués, de files d’attente lentes à l’entrée et d’un manque de visibilité temps réel sur les ventes et la fréquentation pour les organisateurs.',
        personalContribution:
            'Développeur principal de la plateforme. J’ai participé au pilotage du développement ainsi qu’à la conception, l’évolution et l’intégration des composantes frontend, backend et base de données (y compris les interfaces concerts, matchs et portail entreprise).',
        architectureSummary:
            'Architecture modulaire découplée : backend API REST Laravel/PHP communiquant avec des frontends React spécialisés et une base PostgreSQL, conteneurisée sous Docker et déployée dans le cloud (AWS / Render).',
        architecturePoints: [
            'Séparation nette entre les interfaces publiques/organisateurs (React) et les services REST métier (Laravel / PHP).',
            'Modélisation relationnelle PostgreSQL couvrant événements, catégories de billets, commandes, organisateurs, staff et logs de contrôle.',
            'Génération et vérification de QR Codes uniques pour le contrôle d’accès aux entrées.',
            'Conteneurisation Docker facilitant la portabilité entre environnements de développement et déploiement AWS.',
        ],
        implementedFeatures: [
            'Création, publication et gestion complète d’événements (concerts, matchs sportifs, conférences).',
            'Génération de billets électroniques nominatifs avec QR Code de contrôle.',
            'Outil de contrôle et vérification des billets à l’entrée.',
            'Tableau de bord organisateur : suivi des billets vendus, taux de remplissage et gestion du staff.',
            'Interface d’administration, gestion des organisateurs, utilisateurs et données.',
            'Portail vitrine dédié Entreprise Evenia et déclinaisons par vertical (concerts, matchs).',
        ],
        inProgressFeatures: [
            'Finalisation, sécurisation et montée en charge des passerelles de paiement mobile Orange Money et MTN Mobile Money.',
            'Amélioration continue des opérations événementielles avancées et des tableaux de suivi en conditions de forte affluence.',
        ],
        technologies: [
            'Laravel',
            'PHP',
            'React',
            'React Native',
            'PostgreSQL',
            'Docker',
            'AWS',
        ],
        liveUrl: 'https://evenia.arited.org',
        githubUrl: 'https://github.com/Evenia-XNasaire/EveniaTickets',
        featuredImage: '/assets/projects/evenia-featured.png',
        featuredAlt:
            'Interface d’accueil Evenia Ticket affichant le catalogue des événements à l’affiche et les filtres par catégorie',
        accentColor: 'blue',
        gallery: [
            {
                type: 'image',
                src: '/assets/projects/evenia-featured.png',
                alt: 'Catalogue principal Evenia Ticket avec filtres par catégorie et fiches événements',
                caption: 'Portail principal Evenia Ticket : découverte et filtrage des événements.',
            },
            {
                type: 'image',
                src: '/assets/projects/evenia-dashboard.png',
                alt: 'Tableau de bord organisateur Evenia Ticket montrant billets vendus et accès rapides',
                caption: 'Tableau de bord organisateur : pilotage des concerts, staff et statistiques.',
            },
            {
                type: 'image',
                src: '/assets/projects/evenia-analytics.png',
                alt: 'Vue détaillée d’un match sur Evenia Ticket avec taux de remplissage et billets validés',
                caption: 'Suivi opérationnel d’un événement : taux de remplissage et billetterie.',
            },
            {
                type: 'image',
                src: '/assets/projects/evenia-concerts.png',
                alt: 'Interface concerts Evenia Ticket présentant les événements musicaux à venir',
                caption: 'Verticale Concerts : présentation et réservation rapide des billets.',
            },
            {
                type: 'image',
                src: '/assets/projects/evenia-matches.png',
                alt: 'Interface matchs sportifs Evenia Ticket',
                caption: 'Verticale Sport & Matchs : interface adaptée aux événements sportifs.',
            },
            {
                type: 'image',
                src: '/assets/projects/evenia-enterprise.png',
                alt: 'Portail Entreprise Evenia présentant l’écosystème organisateur',
                caption: 'Portail Entreprise Evenia dédié aux partenaires et organisateurs.',
            },
        ],
    },
    {
        id: 'academia-connect',
        title: 'Academia Connect',
        category: 'Plateforme de gestion académique et administrative',
        period: '2025 – présent',
        contextBadge: 'Architecture multi-établissements · Web & Mobile',
        tagline:
            'Plateforme centralisée reliant fondateurs, direction, enseignants, élèves et parents autour de processus académiques unifiés.',
        shortDescription:
            'Solution numérique multi-établissements dotée d’une architecture centralisée et d’interfaces web, desktop et mobiles pour orchestrer les données scolaires et administratives via API REST.',
        problemSolved:
            'Dans de nombreux établissements, la gestion des inscriptions, des notes, des absences, des paiements et de la communication avec les familles reste fragmentée sur des outils disparates ou des supports papier.',
        personalContribution:
            'Conception et développement de l’architecture centralisée : modélisation des domaines multi-établissements, développement des services backend REST en Spring Boot, intégration des interfaces web React et mobiles React Native, et déploiement Docker / AWS.',
        architectureSummary:
            'Backend centralisé Spring Boot (Java) exposant des API REST sécurisées pour plusieurs clients (portail web React, application mobile React Native et poste administratif), isolant les données par établissement tout en maintenant un socle évolutif.',
        architecturePoints: [
            'Architecture multi-établissements (multi-tenant logique) permettant à chaque école de piloter ses propres structures, classes et équipes.',
            'Services backend Spring Boot structurés par domaines métiers : scolarité, inscriptions, suivi des présences, notes et communication.',
            'Contrat d’API REST unifié alimentant simultanément les clients web React et mobiles React Native.',
            'Déploiement conteneurisé avec Docker sur AWS pour garantir la cohérence entre environnements.',
        ],
        implementedFeatures: [
            'Espaces dédiés par rôle : Fondateur (PDG), Direction / Secrétariat, Enseignants, Élèves et Parents.',
            'Centralisation de la gestion administrative des établissements et des inscriptions.',
            'Orchestration des processus académiques : classes, emplois du temps, notes et absences.',
            'Synergie temps réel : diffusion d’annonces générales, notifications et messagerie interne.',
            'Interfaces web responsives et déclinaison mobile React Native.',
        ],
        technologies: [
            'Spring Boot',
            'Java',
            'React',
            'React Native',
            'Docker',
            'AWS',
            'API REST',
        ],
        liveUrl: 'https://academia.nb-mind.com',
        featuredImage: '/assets/projects/academia-hero.png',
        featuredAlt:
            'Page d’accueil Academia Connect présentant l’écosystème de gestion scolaire multi-supports',
        accentColor: 'cyan',
        gallery: [
            {
                type: 'image',
                src: '/assets/projects/academia-hero.png',
                alt: 'Écran d’accueil Academia Connect détaillant les espaces Fondateur, Secrétariat et Parents/Élèves',
                caption: 'Portail d’accueil Academia Connect et présentation des espaces métiers.',
            },
            {
                type: 'image',
                src: '/assets/projects/academia-synergy.png',
                alt: 'Schéma interactif de synergie temps réel entre Fondateur, Direction, Enseignants, Élèves et Parents',
                caption: 'Architecture de synergie temps réel entre les cinq acteurs d’un établissement.',
            },
        ],
        videoDemo: {
            src: '/assets/videos/academia-demo.mp4',
            mimeType: 'video/mp4',
            poster: '/assets/videos/academia-poster.jpg',
            title: 'Démonstration vidéo : Espace Fondateur d’établissement',
            caption:
                'Enregistrement réel présentant le pilotage d’un établissement dans Academia Connect (chargement à la demande).',
        },
    },
    {
        id: 'marunas',
        title: 'MarUnas',
        category: 'Marketplace e-commerce',
        period: '2026 – aujourd’hui',
        contextBadge: 'Projet entrepreneurial & technologique',
        tagline:
            'Environnement de commerce numérique multi-boutiques structuré pour digitaliser les activités des commerçants et simplifier le parcours acheteur.',
        shortDescription:
            'Marketplace e-commerce orientée digitalisation des activités commerciales : gestion de boutiques et succursales, catalogues produits, commandes en ligne/POS et services logistiques et financiers associés.',
        problemSolved:
            'Les commerçants locaux manquent souvent d’un outil tout-en-un accessible leur permettant de structurer leur vitrine en ligne, suivre leurs stocks, gérer leurs équipes et encaisser en toute confiance.',
        personalContribution:
            'Conception et développement de la plateforme marketplace : architecture backend Spring Boot (Java), API REST, interfaces acheteurs et console de gestion commerçant sous React et React Native, ainsi que le déploiement Docker et AWS.',
        architectureSummary:
            'Plateforme orientée marketplace séparant la vitrine publique (recherche, boutiques partenaires, fiches produits, panier) d’une console de gestion commerçant (sous-boutiques, catalogue, commandes en ligne & POS, portefeuille et séquestre).',
        architecturePoints: [
            'Architecture orientée marketplace multi-boutiques avec gestion des succursales et des équipes.',
            'Séparation claire entre flux acheteurs (découverte, panier, suivi de commande) et console d’administration commerçant.',
            'Modélisation des données commerciales : produits, catégories, commandes en ligne, ventes physiques et portefeuille.',
            'API REST Spring Boot pensée pour servir le portail web React et les applications mobiles React Native.',
        ],
        implementedFeatures: [
            'Vitrine marketplace avec catalogue multi-boutiques et recherche de produits.',
            'Console de gestion commerçant : vue d’ensemble, succursales, catalogue et stocks.',
            'Suivi structuré des commandes en ligne et des ventes physiques (POS).',
            'Module Portefeuille & Retraits intégrant la logique de solde disponible et fonds en séquestre.',
            'Gestion des partenaires logistiques et des approvisionnements.',
        ],
        technologies: [
            'Spring Boot (Java)',
            'React',
            'React Native',
            'Docker',
            'AWS',
            'API REST',
        ],
        liveUrl: 'https://marunas.nb-mind.com',
        featuredImage: '/assets/projects/marunas-marketplace.png',
        featuredAlt:
            'Interface marketplace MarUnas présentant la recherche produits et les services boutiques certifiées',
        accentColor: 'emerald',
        gallery: [
            {
                type: 'image',
                src: '/assets/projects/marunas-marketplace.png',
                alt: 'Page d’accueil de la marketplace MarUnas avec barre de recherche et points forts',
                caption: 'Vitrine marketplace MarUnas destinée aux acheteurs et boutiques partenaires.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-wallet.png',
                alt: 'Console de gestion financière MarUnas montrant solde disponible, séquestre et revenus',
                caption: 'Console commerçant : gestion financière, portefeuille et séquestre.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-overview.png',
                alt: 'Tableau de bord général commerçant MarUnas pour commandes et stocks',
                caption: 'Vue d’ensemble commerçant : commandes en ligne, POS, stocks et logistique.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-catalog.png',
                alt: 'Grille de boutiques recommandées et sélection de produits sur MarUnas',
                caption: 'Mise en avant des boutiques certifiées et sélections de produits.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-ecosystem.png',
                alt: 'Présentation de l’infrastructure SaaS multi-tenant MarUnas',
                caption: 'Positionnement technique et architecture SaaS de l’écosystème MarUnas.',
            },
        ],
    },
    {
        id: 'visionlab',
        title: 'VisionLab',
        category: "Application de traitement d'images",
        period: '2026',
        contextBadge: 'Projet académique & expérimental · Université de Yaoundé I',
        tagline:
            'Laboratoire web interactif de traitement numérique d’images combinant manipulation matricielle en temps réel et expérimentation mathématique.',
        shortDescription:
            'Plateforme web interactive réalisée dans un contexte académique à l’Université de Yaoundé I pour explorer, visualiser et appliquer des algorithmes de traitement d’images directement dans le navigateur.',
        problemSolved:
            'Comprendre les transformations mathématiques d’images (histogrammes, convolution, Fourier, contours) est souvent difficile sans retour visuel immédiat. VisionLab rend ces concepts expérimentaux accessibles et interactifs.',
        personalContribution:
            'Conception et développement complet de l’application web interactive sous React et Vite : mise en place du studio d’édition, structuration par chapitres algorithmiques, calculs d’histogrammes en temps réel et déploiement web.',
        architectureSummary:
            'Application web monopage ultra-réactive bâtie avec React et Vite. L’architecture est organisée par chapitres scientifiques indépendants opérant directement sur les buffers de pixels et les histogrammes côté client.',
        architecturePoints: [
            'Architecture modulaire structurée en 4 chapitres de traitement d’images.',
            'Calcul et rendu dynamique de l’histogramme des niveaux d’intensité (0–255).',
            'Import d’images par glisser-déposer (JPG, PNG, WEBP) et export du résultat traité.',
            'Interface Studio sombre conçue pour préserver la perception fidèle des contrastes et couleurs.',
        ],
        implementedFeatures: [
            'Chapitre 1 — Traitement de base : histogramme temps réel, brillance, contraste, niveaux de gris, négatif et égalisation d’histogramme.',
            'Chapitre 2 — Convolution : application de noyaux de filtrage spatial.',
            'Chapitre 3 — Transformée de Fourier : exploration fréquentielle de l’image.',
            'Chapitre 4 — Les contours : détection et mise en évidence des frontières d’objets.',
            'Importation locale glisser-déposer et export direct de l’image transformée.',
        ],
        technologies: ['React', 'Vite', "Traitement d'images", 'Déploiement web'],
        liveUrl: 'https://visionlab.nb-mind.com',
        featuredImage: '/assets/projects/visionlab-studio.png',
        featuredAlt:
            'Interface Studio Pro de VisionLab affichant une image, son histogramme et les curseurs de brillance et contraste',
        accentColor: 'indigo',
        gallery: [
            {
                type: 'image',
                src: '/assets/projects/visionlab-studio.png',
                alt: 'Studio Pro VisionLab avec histogramme 0-255, luminosité, contraste et égalisation',
                caption: 'Studio Pro : histogramme en temps réel et paramètres de traitement de base.',
            },
            {
                type: 'image',
                src: '/assets/projects/visionlab-upload.png',
                alt: 'Écran d’importation par glisser-déposer de VisionLab avec les 4 chapitres scientifiques',
                caption: 'Espace d’importation et navigation par chapitres (Base, Convolution, Fourier, Contours).',
            },
        ],
        videoDemo: {
            src: '/assets/videos/visionlab-demo.webm',
            mimeType: 'video/webm',
            poster: '/assets/videos/visionlab-poster.jpg',
            title: 'Démonstration vidéo : Manipulation interactive dans VisionLab',
            caption:
                'Aperçu vidéo réel des traitements d’images et ajustements en direct dans VisionLab.',
        },
    },
];

