import type { InterestItem, ScientificDomain } from '../types/portfolio';

export const personalInterests: InterestItem[] = [
    {
        id: 'ia-ml',
        title: 'Intelligence artificielle et apprentissage automatique',
        description:
            'Compréhension des modèles prédictifs, intégration pragmatique d’IA générative et automatisation intelligente.',
        iconName: 'brain',
    },
    {
        id: 'ds-distributed',
        title: 'Science des données et systèmes distribués',
        description:
            'Structuration des flux de données, traitement à l’échelle et résilience des architectures distribuées.',
        iconName: 'network',
    },
    {
        id: 'swe-devops',
        title: 'Ingénierie logicielle et DevOps',
        description:
            'Architecture propre, patrons de conception, conteneurisation Docker et automatisation des déploiements.',
        iconName: 'terminal',
    },
    {
        id: 'research-innovation',
        title: 'Recherche et innovation technologique',
        description:
            'Veille scientifique continue et passage de la théorie académique à des produits numériques concrets.',
        iconName: 'compass',
    },
];

export const scientificDomains: ScientificDomain[] = [
    {
        id: 'ml',
        title: 'Apprentissage automatique',
        focus: 'Modélisation supervisée/non supervisée et évaluation de modèles sur données réelles.',
    },
    {
        id: 'ai',
        title: 'Intelligence artificielle',
        focus: 'Systèmes d’assistance, traitement intelligent de documents et raisonnement assisté.',
    },
    {
        id: 'ds',
        title: 'Science des données',
        focus: 'Exploration, nettoyage, visualisation et transformation des données en indicateurs fiables.',
    },
    {
        id: 'dist-learning',
        title: 'Apprentissage distribué',
        focus: 'Calcul distribué et orchestration de charges analytiques sur architectures parallèles.',
    },
    {
        id: 'smart-systems',
        title: 'Systèmes et applications intelligents',
        focus: 'Couplage entre services métiers robustes et briques décisionnelles ou vision par ordinateur.',
    },
    {
        id: 'software-eng',
        title: 'Ingénierie logicielle',
        focus: 'Modélisation UML/BPMN, patterns de conception (State, Observer, Adapter) et maintenabilité.',
    },
    {
        id: 'reliability',
        title: 'Déploiement et fiabilité des applications',
        focus: 'Conteneurisation, observabilité, gestion des erreurs et continuité de service en production.',
    },
];

