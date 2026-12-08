import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
    {
        id: 'evenia-ticket',
        title: 'Evenia Ticket',
        category: 'Plateforme de billetterie événementielle',
        period: '2023 – aujourd’hui',
        contextBadge: 'Production & Évolution continue',
        roleBadge: 'Équipe de 2 · Avec mon tuteur technique',
        teamSummary:
            'Développé en binôme (équipe de 2) avec mon tuteur et encadrant technique.',
        tagline:
            'Écosystème de billetterie numérique pour concerts, événements sportifs et organisateurs avec validation par QR Code.',
        shortDescription:
            'Plateforme complète permettant aux organisateurs de créer et piloter leurs événements, émettre des billets électroniques sécurisés par QR Code et contrôler les accès sur le terrain.',
        problemSolved:
            'La billetterie traditionnelle souffre de fraudes, de billets dupliqués, de files d’attente lentes à l’entrée et d’un manque de visibilité temps réel sur les ventes et la fréquentation pour les organisateurs.',
        personalContribution:
            'Développé à deux avec mon tuteur (celui qui me supervise et me contrôle). J’ai participé activement au pilotage du développement, à la conception, à l’évolution et à l’intégration des composantes frontend, backend et base de données.',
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
            'Tableau de bord organisateur : suivi des billets vendus, gestion des événements et du staff.',
            'Interface d’administration, gestion des organisateurs, utilisateurs et données.',
            'Portail vitrine dédié Entreprise Evenia et déclinaisons par vertical.',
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
        githubUrl: 'https://github.com/Evenia-XNasaire',
        featuredImage: '/assets/projects/evenia-concerts.png',
        featuredAlt:
            'Interface Evenia Ticket affichant les événements à l’affiche et le filtrage par catégorie',
        accentColor: 'blue',
        gallery: [
            {
                type: 'image',
                src: '/assets/projects/evenia-concerts.png',
                alt: 'Catalogue principal Evenia Ticket avec filtres par catégorie et fiches événements',
                caption: 'Portail principal Evenia Ticket : événements à l’affiche et filtres.',
            },
            {
                type: 'image',
                src: '/assets/projects/evenia-featured.png',
                alt: 'Page d’accueil Evenia Ticket avec barre de recherche multi-critères',
                caption: 'Accueil Evenia Ticket : recherche d’événements par titre, lieu et date.',
            },
            {
                type: 'image',
                src: '/assets/projects/evenia-analytics.png',
                alt: 'Espace organisateur Evenia Ticket présentant la liste des événements créés',
                caption: 'Hub Organisateur : suivi des événements publiés, tarifs et capacités.',
            },
        ],
    },
    {
        id: 'academia-connect',
        title: 'Academia Connect',
        category: 'Plateforme de gestion académique et administrative',
        period: '2025 – présent',
        contextBadge: 'Architecture multi-établissements · Web & Mobile',
        roleBadge: 'Seul développeur · Cycle complet',
        teamSummary:
            'Seul développeur sur le projet : conception, modélisation, codification, déploiement et maintenance.',
        tagline:
            'Plateforme centralisée reliant fondateurs, direction, enseignants, élèves et parents autour de processus académiques unifiés.',
        shortDescription:
            'Solution numérique multi-établissements dotée d’une architecture centralisée et d’interfaces web, desktop et mobiles pour orchestrer les données scolaires et administratives via API REST.',
        problemSolved:
            'Dans de nombreux établissements, la gestion des inscriptions, des notes, des absences, des paiements et de la communication avec les familles reste fragmentée sur des outils disparates ou des supports papier.',
        personalContribution:
            'Seul développeur du projet : j’assure l’intégralité du cycle — conception fonctionnelle, modélisation des données, codification (backend Spring Boot, frontend React et mobile React Native), déploiement Docker/AWS et maintenance.',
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
            {
                type: 'image',
                src: '/assets/projects/academia-signup.png',
                alt: 'Interface d’inscription multi-rôles Academia Connect pour Fondateur d’école ou Parent d’élève',
                caption: 'Création de compte et orientation selon le rôle (Fondateur ou Parent).',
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
        contextBadge: 'Projet personnel · Entrepreneuriat & Tech',
        roleBadge: 'Projet personnel · Seul développeur',
        teamSummary:
            'Projet personnel conçu et réalisé en tant que développeur unique (conception, modélisation, codification, déploiement et maintenance).',
        tagline:
            'Environnement de commerce numérique multi-boutiques structuré pour digitaliser les activités des commerçants et simplifier le parcours acheteur.',
        shortDescription:
            'Marketplace e-commerce orientée digitalisation des activités commerciales : gestion de boutiques et succursales, catalogues produits, commandes en ligne/POS et services logistiques et financiers associés.',
        problemSolved:
            'Les commerçants locaux manquent souvent d’un outil tout-en-un accessible leur permettant de structurer leur vitrine en ligne, suivre leurs stocks, gérer leurs équipes et encaisser en toute confiance.',
        personalContribution:
            'Projet personnel dont je suis l’unique développeur : j’ai mené de bout en bout la conception produit, la modélisation des données commerciales, le développement backend Spring Boot (Java), les interfaces React / React Native, le déploiement Docker/AWS et la maintenance.',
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
                src: '/assets/projects/marunas-catalog.png',
                alt: 'Grille de boutiques recommandées et sélection de produits sur MarUnas',
                caption: 'Boutiques recommandées et sélections de produits.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-console-notifications.png',
                alt: 'Console de gestion commerçant MarUnas avec vue d’ensemble et notifications',
                caption: 'Console de gestion commerçant : vue d’ensemble et notifications.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-wallet.png',
                alt: 'Console de gestion financière MarUnas montrant solde disponible, séquestre et revenus',
                caption: 'Portefeuille & Retraits : suivi du solde disponible et des fonds en séquestre.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-overview.png',
                alt: 'Présentation du standard logiciel E-Commerce MarUnas',
                caption: 'Infrastructure SaaS multi-tenant et gouvernance de la plateforme.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-vision.png',
                alt: 'Présentation de l’opportunité E-Commerce sur MarUnas',
                caption: 'Analyse du marché et réponse aux défis structurels du e-commerce.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-ecosystem.png',
                alt: 'Fenêtre d’accès à l’application mobile MarUnas sur Android et iOS',
                caption: 'Déclinaison mobile Android & iOS de la plateforme MarUnas.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-login.png',
                alt: 'Écran de connexion sécurisée à l’espace utilisateur MarUnas',
                caption: 'Écran d’authentification sécurisée (email et Google OAuth).',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-loading-skeleton.png',
                alt: 'États de chargement squelettes pour le catalogue et les boutiques MarUnas',
                caption: 'Optimisation UX : états de chargement squelettes des boutiques.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-returns.png',
                alt: 'Page politique de retour et garantie satisfaction MarUnas',
                caption: 'Politique de retour et cadre de garantie acheteur.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-legal.png',
                alt: 'Page Mentions Légales et CGU de MarUnas',
                caption: 'Mentions légales, conditions générales et conformité.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-flyer-1.jpg',
                alt: 'Support visuel MarUnas présentant le parcours en 5 étapes du commerçant',
                caption: 'Support de présentation : parcours commerçant sur MarUnas.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-flyer-2.jpg',
                alt: 'Support visuel MarUnas sur la création de boutique en ligne',
                caption: 'Support de présentation : création et personnalisation de boutique.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-flyer-3.jpg',
                alt: 'Support visuel MarUnas présentant l’écosystème e-commerce',
                caption: 'Support de présentation : écosystème vendeurs, paiements et logistique.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-flyer-4.jpg',
                alt: 'Support visuel MarUnas destiné aux acheteurs',
                caption: 'Support de présentation : expérience acheteur multi-boutiques.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-flyer-5.jpg',
                alt: 'Support visuel MarUnas dédié aux partenaires logistiques',
                caption: 'Support de présentation : module partenaires logistiques.',
            },
            {
                type: 'image',
                src: '/assets/projects/marunas-flyer-6.jpg',
                alt: 'Planche de présentation globale MarUnas',
                caption: 'Planche récapitulative de l’écosystème MarUnas.',
            },
        ],
        videoDemo: {
            src: '/assets/videos/DemoMarUnas.webm',
            mimeType: 'video/webm',
            poster: '/assets/videos/marunas-poster.jpg',
            title: 'Démonstration vidéo : Parcours complet MarUnas',
            caption:
                'Démonstration en conditions réelles de la marketplace, de la gestion de boutique et de la console commerçant MarUnas (chargement à la demande).',
        },
    },
    {
        id: 'visionlab',
        title: 'VisionLab',
        category: "Application de traitement d'images",
        period: '2026',
        contextBadge: 'Contexte académique · Université de Yaoundé I',
        roleBadge: 'Seul développeur · Cycle complet',
        teamSummary:
            'Seul développeur sur le projet : conception, modélisation, codification, déploiement web et maintenance.',
        tagline:
            'Laboratoire web interactif de traitement numérique d’images combinant manipulation matricielle en temps réel et expérimentation mathématique.',
        shortDescription:
            'Plateforme web interactive réalisée dans un contexte académique à l’Université de Yaoundé I pour explorer, visualiser et appliquer des algorithmes de traitement d’images directement dans le navigateur.',
        problemSolved:
            'Comprendre les transformations mathématiques d’images (histogrammes, convolution, Fourier, contours) est souvent difficile sans retour visuel immédiat. VisionLab rend ces concepts expérimentaux accessibles et interactifs.',
        personalContribution:
            'Seul développeur du projet : j’ai pris en charge la conception de l’outil, la modélisation des pipelines algorithmiques, la codification complète sous React et Vite, le déploiement web et la maintenance.',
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
