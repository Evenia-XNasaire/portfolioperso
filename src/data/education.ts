import type { EducationItem, ExperienceItem } from '../types/portfolio';

export const educationTimeline: EducationItem[] = [
    {
        id: 'master-1',
        degree: 'Master 1 Informatique',
        specialization: 'Spécialisation Data Science',
        institution: 'Université de Yaoundé I',
        location: 'Yaoundé, Cameroun',
        period: 'Année académique 2026–2027',
        status: 'En cours',
        highlights: [
            'Approfondissement en science des données, apprentissage automatique et modélisation statistique.',
            'Systèmes distribués, ingénierie logicielle avancée et traitement numérique d’images (VisionLab).',
        ],
    },
    {
        id: 'licence-3',
        degree: 'Licence en Informatique',
        specialization: 'Parcours Sciences des données',
        institution: 'Université de Yaoundé I',
        location: 'Yaoundé, Cameroun',
        period: 'Licence 3 · Année académique 2025–2026',
        status: 'Obtenu / Validé',
        highlights: [
            'Fondamentaux de l’informatique, algorithmique, génie logiciel et bases de données relationnelles.',
            'Analyse de données, probabilités, statistiques et conception d’applications web & mobiles.',
        ],
    },
];

export const experienceItems: ExperienceItem[] = [
    {
        id: 'arited-fullstack',
        role: 'Développeur Full-Stack (Binôme avec tuteur technique) — Evenia Ticket',
        organization: 'ARITeD (Evenia Anngara / Evenia Ticket)',
        organizationUrl: 'https://evenia.arited.org',
        period: '2023 – présent',
        summary:
            'Développement réalisé en équipe de deux avec mon tuteur technique : participation au pilotage du développement, à la conception et à l’intégration des composantes frontend, backend et base de données.',
        bullets: [
            'Architecture applicative Laravel / PHP / React et modélisation PostgreSQL.',
            'Génération de QR Codes, contrôle d’accès, gestion des organisateurs et tableaux de bord.',
            'Stage de Développeur Backend certifié (juillet – septembre 2025) sur le projet Evenia Anngara.',
        ],
        hasCertificate: true,
        certificateImage: '/assets/certificat-arited.jpg',
    },
    {
        id: 'independent-platforms',
        role: 'Développeur unique (Cycle complet) — MarUnas, Academia Connect & VisionLab',
        organization: 'Projet personnel & Réalisations indépendantes',
        period: '2025 – présent',
        summary:
            'Conception, modélisation, codification, déploiement et maintenance assurés en tant que seul développeur sur trois plateformes complètes (dont MarUnas comme projet personnel).',
        bullets: [
            'MarUnas (projet personnel) : marketplace e-commerce multi-boutiques, catalogues, commandes et logistique.',
            'Academia Connect : plateforme multi-établissements de gestion académique et administrative.',
            'VisionLab : laboratoire web interactif de traitement d’images réalisé à l’Université de Yaoundé I.',
        ],
    },
];
