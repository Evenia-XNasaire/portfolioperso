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
        role: 'Développeur Principal Full-Stack — Evenia Ticket',
        organization: 'ARITeD (Evenia Anngara / Evenia Ticket)',
        organizationUrl: 'https://evenia.arited.org',
        period: '2023 – présent',
        summary:
            'Pilotage technique et contribution active à la conception, à l’évolution et à l’intégration des composantes frontend, backend et base de données de la plateforme de billetterie.',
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
        role: 'Concepteur & Développeur Full-Stack — Plateformes Web & Mobiles',
        organization: 'Academia Connect · MarUnas · VisionLab',
        period: '2025 – présent',
        summary:
            'Conception complète de systèmes multi-acteurs et d’applications scientifiques : de la modélisation UML/BPMN aux API REST Spring Boot et au déploiement Docker/AWS.',
        bullets: [
            'Academia Connect : plateforme multi-établissements de gestion académique et administrative.',
            'MarUnas : marketplace e-commerce orientée digitalisation des commerçants et logistique.',
            'VisionLab : laboratoire web interactif de traitement d’images réalisé à l’Université de Yaoundé I.',
        ],
    },
];

