import type { ArchitectureArtifact } from '../types/portfolio';

export const architectureArtifacts: ArchitectureArtifact[] = [
    {
        id: 'uml-composants',
        kind: 'UML',
        title: 'Diagramme de Composants & Paquetages (CIVICA)',
        subtitle: 'Spring Boot 3.3 · React · React Native · Patrons GoF',
        description:
            'Modélisation complète de l’architecture logicielle d’une plateforme de démarches administratives : séparation contrôleurs REST, services transactionnels, sécurité JWT, 4 patrons de conception GoF (Observer, State, Chain of Responsibility, Adapter) et intégration PostgreSQL / LLM.',
        src: '/assets/architecture/uml-composants.png',
        alt: 'Diagramme de composants UML montrant les couches clients React/React Native, backend Spring Boot et infrastructure PostgreSQL',
        tags: ['UML Composants', 'Spring Boot', 'GoF Patterns', 'JWT'],
    },
    {
        id: 'uml-classes',
        kind: 'UML',
        title: 'Diagramme de Classes du Domaine',
        subtitle: 'Modélisation orientée objet & entités JPA',
        description:
            'Structuration des entités métier (Utilisateur, Dossier, Démarche, PièceJustificative, HistoriqueDossier, Organisation, ServiceAdministratif) et de leurs cardinalités pour garantir la traçabilité et l’intégrité des données.',
        src: '/assets/architecture/uml-classes.png',
        alt: 'Diagramme de classes UML du domaine métier CIVICA',
        tags: ['UML Classes', 'Domain Modeling', 'JPA / Hibernate'],
    },
    {
        id: 'uml-etats',
        kind: 'UML',
        title: 'Automate à États Finis — Cycle de vie d’un dossier',
        subtitle: 'Pattern State · Transitions contrôlées',
        description:
            'Spécification formelle des transitions d’états (Brouillon, Soumis, En vérification, Transféré, Validé, Retiré, Rejeté) garantissant qu’aucune opération métier illégale ne contourne les règles d’instruction.',
        src: '/assets/architecture/uml-etats.jpg',
        alt: 'Diagramme d’états UML détaillant le cycle de vie d’un dossier administratif',
        tags: ['Automate à états', 'Pattern State', 'Règles métier'],
    },
    {
        id: 'uml-sequence',
        kind: 'UML',
        title: 'Diagramme de Séquence — Instruction & Audit IA',
        subtitle: 'Flux asynchrone & fallback déterministe',
        description:
            'Enchaînement précis des appels entre l’interface agent, l’API REST, le service d’audit IA (avec fallback déterministe en cas de timeout) et les observateurs d’audit et de notification.',
        src: '/assets/architecture/uml-sequence-instruction.png',
        alt: 'Diagramme de séquence UML détaillant l’instruction d’un dossier et le fallback déterministe',
        tags: ['UML Séquence', 'API REST', 'Résilience'],
    },
    {
        id: 'bpmn-paiement',
        kind: 'BPMN',
        title: 'Workflow BPMN 2.0 — Paiement & Répartition financière',
        subtitle: 'Mobile Money · Webhooks signés · Idempotence',
        description:
            'Modélisation BPMN multi-acteurs (Citoyen, Plateforme, Passerelle Mobile Money) intégrant la vérification idempotente des webhooks et le crédit sécurisé du portefeuille institutionnel.',
        src: '/assets/architecture/bpmn-paiement-repartition.svg',
        alt: 'Diagramme BPMN 2.0 du processus de paiement et de répartition financière',
        tags: ['BPMN 2.0', 'Idempotence', 'Webhooks'],
    },
    {
        id: 'bpmn-ia',
        kind: 'BPMN',
        title: 'Workflow BPMN 2.0 — Assistance IA sécurisée',
        subtitle: 'Audit documentaire assisté avec contrôle humain',
        description:
            'Processus métier encadrant l’appel au service d’IA générative avec validation humaine obligatoire et mécanisme de repli déterministe.',
        src: '/assets/architecture/bpmn-assistance-ia.svg',
        alt: 'Diagramme BPMN 2.0 du processus d’assistance IA sécurisée',
        tags: ['BPMN 2.0', 'IA sécurisée', 'Human-in-the-loop'],
    },
];

