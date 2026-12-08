import type { SkillCategory } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
    {
        id: 'languages',
        code: 'A',
        title: 'Langages de programmation',
        subtitle: 'Polyvalence algorithmique, web, mobile et calcul scientifique',
        description:
            'Maîtrise d’un socle multi-paradigme couvrant le développement applicatif, le backend typé, le scripting et l’analyse quantitative.',
        iconName: 'code',
        items: [
            'Python',
            'R',
            'MATLAB',
            'JavaScript',
            'TypeScript',
            'Java',
            'PHP',
            'Kotlin',
        ],
    },
    {
        id: 'fullstack',
        code: 'B',
        title: 'Développement Full-Stack',
        subtitle: 'Interfaces web, applications mobiles et APIs backend',
        description:
            'Conception complète d’applications modernes : interfaces utilisateur réactives, services REST métiers et clients mobiles natifs ou cross-platform.',
        iconName: 'layers',
        items: [
            'React.js',
            'HTML5',
            'CSS3',
            'Vite',
            'Node.js',
            'Express.js',
            'Laravel',
            'Spring Boot',
            'React Native',
            'Android',
        ],
    },
    {
        id: 'data',
        code: 'C',
        title: 'Data Science et bases de données',
        subtitle: 'Modélisation relationnelle, exploration et valorisation des données',
        description:
            'Structuration de schémas relationnels fiables, requêtage avancé et exploitation analytique des jeux de données.',
        iconName: 'database',
        items: ['Data Science', 'Analyse de données', 'PostgreSQL', 'MySQL'],
    },
    {
        id: 'devops',
        code: 'D',
        title: 'DevOps et infrastructures',
        subtitle: 'Environnements Linux, conteneurisation et déploiement cloud',
        description:
            'Mise en place de chaînes de livraison propres, isolation de services avec Docker et hébergement sur plateformes cloud et VPS.',
        iconName: 'server',
        items: [
            'Linux',
            'Git',
            'Docker',
            'AWS',
            'Render',
            'Vercel',
            'Contabo',
            'Hostinger',
        ],
    },
    {
        id: 'ai',
        code: 'E',
        title: 'Intelligence artificielle et outils',
        subtitle: 'Assistance au développement, structuration de prompts et intégration LLM',
        description:
            'Exploitation raisonnée des modèles génératifs pour l’accélération de la conception, la revue technique et l’intégration de services IA.',
        iconName: 'sparkles',
        items: [
            'Intelligence artificielle générative',
            'Prompt Engineering',
            'ChatGPT',
            'Claude',
            'Gemini',
        ],
    },
];

