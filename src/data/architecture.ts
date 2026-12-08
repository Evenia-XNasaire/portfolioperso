import type { ArchitectureArtifact } from '../types/portfolio';

export const architectureArtifacts: ArchitectureArtifact[] = [
    // UML (8)
    {
        id: 'uml-composants',
        kind: 'UML',
        title: 'Diagramme de Composants & Paquetages (CIVICA)',
        subtitle: 'Spring Boot 3.3 · React · React Native · Patrons GoF',
        description:
            'Modélisation complète de l’architecture logicielle d’une plateforme de démarches administratives : contrôleurs REST, services transactionnels, sécurité JWT, 4 patrons GoF (Observer, State, Chain of Responsibility, Adapter) et persistance PostgreSQL.',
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
            'Structuration des entités métier (Utilisateur, Dossier, Démarche, PièceJustificative, HistoriqueDossier, Organisation, ServiceAdministratif) et de leurs cardinalités.',
        src: '/assets/architecture/uml-classes.png',
        alt: 'Diagramme de classes UML du domaine métier CIVICA',
        tags: ['UML Classes', 'Domain Modeling', 'JPA / Hibernate'],
    },
    {
        id: 'uml-use-cases',
        kind: 'UML',
        title: 'Diagramme de Cas d’Utilisation (CIVICA)',
        subtitle: 'Citoyen · Agent · Responsable · Super Admin · Service IA',
        description:
            'Cartographie des interactions fonctionnelles entre les acteurs du système et les services métiers, incluant l’invocation du service externe d’audit LLM.',
        src: '/assets/architecture/uml-use-cases.jpg',
        alt: 'Diagramme de cas d’utilisation UML du système CIVICA',
        tags: ['UML Use Cases', 'Acteurs & Rôles', 'Spécification'],
    },
    {
        id: 'uml-etats',
        kind: 'UML',
        title: 'Automate à États Finis — Cycle de vie d’un dossier',
        subtitle: 'Pattern State · Transitions contrôlées',
        description:
            'Spécification formelle des transitions d’états (Brouillon, Soumis, En vérification, Transféré, Validé, Retiré, Rejeté) garantissant le respect des règles d’instruction.',
        src: '/assets/architecture/uml-etats.jpg',
        alt: 'Diagramme d’états UML détaillant le cycle de vie d’un dossier administratif',
        tags: ['Automate à états', 'Pattern State', 'Règles métier'],
    },
    {
        id: 'uml-sequence-depot',
        kind: 'UML',
        title: 'Diagramme de Séquence — Dépôt d’une demande citoyenne',
        subtitle: 'Flux de soumission & stockage des pièces',
        description:
            'Séquence détaillée entre le portail citoyen, les endpoints d’upload multipart, le stockage sécurisé et l’enregistrement initial du dossier.',
        src: '/assets/architecture/uml-sequence-depot.png',
        alt: 'Diagramme de séquence UML du dépôt d’un dossier citoyen',
        tags: ['UML Séquence', 'Multipart Upload', 'API REST'],
    },
    {
        id: 'uml-sequence-instruction',
        kind: 'UML',
        title: 'Diagramme de Séquence — Instruction & Audit IA',
        subtitle: 'Flux asynchrone & fallback déterministe',
        description:
            'Enchaînement des appels entre l’interface agent, l’API REST, l’audit IA (avec fallback déterministe en cas de timeout) et les observateurs de notification.',
        src: '/assets/architecture/uml-sequence-instruction.png',
        alt: 'Diagramme de séquence UML détaillant l’instruction d’un dossier et le fallback déterministe',
        tags: ['UML Séquence', 'API REST', 'Résilience'],
    },
    {
        id: 'uml-sequence-transfert',
        kind: 'UML',
        title: 'Diagramme de Séquence — Transfert inter-organisations',
        subtitle: 'Routage administratif & traçabilité',
        description:
            'Protocole d’échange et de réaffectation d’un dossier entre services ou organisations distinctes avec historisation complète.',
        src: '/assets/architecture/uml-sequence-transfert.png',
        alt: 'Diagramme de séquence UML du transfert inter-organisations',
        tags: ['UML Séquence', 'Traçabilité', 'Multi-organisations'],
    },
    {
        id: 'uml-activite',
        kind: 'UML',
        title: 'Diagramme d’Activité — Instruction de dossier',
        subtitle: 'Logique décisionnelle & contrôles de conformité',
        description:
            'Modélisation des embranchements conditionnels lors de la vérification documentaire et de la validation ou du rejet motivé.',
        src: '/assets/architecture/uml-activite-instruction.png',
        alt: 'Diagramme d’activité UML du workflow d’instruction',
        tags: ['UML Activité', 'Workflow', 'Contrôle qualité'],
    },

    // BPMN (11)
    {
        id: 'bpmn-circuit-etat-civil',
        kind: 'BPMN',
        title: 'BPMN — Circuit global d’état civil & démarches',
        subtitle: 'Vue consolidée de bout en bout',
        description:
            'Orchestration BPMN 2.0 complète du parcours administratif, du dépôt citoyen jusqu’à la délivrance finale.',
        src: '/assets/architecture/bpmn-circuit-etat-civil.svg',
        alt: 'Diagramme BPMN 2.0 du circuit global d’état civil',
        tags: ['BPMN 2.0', 'Orchestration', 'Bout en bout'],
    },
    {
        id: 'bpmn-p1',
        kind: 'BPMN',
        title: 'BPMN P1 — Création et structuration d’organisation',
        subtitle: 'Initialisation multi-entités & gouvernance',
        description:
            'Processus de création d’une organisation administrative, définition des services et attribution des rôles d’administration.',
        src: '/assets/architecture/bpmn-p1-organisation.svg',
        alt: 'Diagramme BPMN P1 de création d’organisation',
        tags: ['BPMN 2.0', 'Multi-tenant', 'Gouvernance'],
    },
    {
        id: 'bpmn-p2',
        kind: 'BPMN',
        title: 'BPMN P2 — Création de démarches & circuits de validation',
        subtitle: 'Paramétrage dynamique des workflows',
        description:
            'Modélisation de la configuration des démarches administratives, pièces requises et chaînes de validation associées.',
        src: '/assets/architecture/bpmn-p2-demarche-circuits.svg',
        alt: 'Diagramme BPMN P2 de création de démarches et circuits',
        tags: ['BPMN 2.0', 'Configuration', 'Circuits'],
    },
    {
        id: 'bpmn-p3',
        kind: 'BPMN',
        title: 'BPMN P3 — Dépôt de demande par le citoyen',
        subtitle: 'Soumission guidée & pièces justificatives',
        description:
            'Parcours citoyen de sélection d’une démarche, complétion du dossier, dépôt des justificatifs et attribution du numéro de suivi.',
        src: '/assets/architecture/bpmn-p3-depot-citoyen.svg',
        alt: 'Diagramme BPMN P3 du dépôt de demande citoyen',
        tags: ['BPMN 2.0', 'Parcours citoyen', 'Dépôt'],
    },
    {
        id: 'bpmn-p4',
        kind: 'BPMN',
        title: 'BPMN P4 — Traitement et validation de dossier',
        subtitle: 'Instruction agent & chaîne de décision',
        description:
            'Processus d’instruction documentaire par les agents et responsables jusqu’à la décision finale tracée.',
        src: '/assets/architecture/bpmn-validation-dossier.svg',
        alt: 'Diagramme BPMN P4 du traitement et de la validation de dossier',
        tags: ['BPMN 2.0', 'Instruction', 'Validation'],
    },
    {
        id: 'bpmn-p5',
        kind: 'BPMN',
        title: 'BPMN P5 — Transfert inter-organisations',
        subtitle: 'Interopérabilité entre services compétents',
        description:
            'Workflow de redirection sécurisée d’un dossier d’une entité vers un autre service compétent avec journalisation des transitions.',
        src: '/assets/architecture/bpmn-p5-transfert.svg',
        alt: 'Diagramme BPMN P5 du transfert inter-organisations',
        tags: ['BPMN 2.0', 'Interopérabilité', 'Routage'],
    },
    {
        id: 'bpmn-p6',
        kind: 'BPMN',
        title: 'BPMN P6 — Paiement & Répartition financière',
        subtitle: 'Mobile Money · Webhooks signés · Idempotence',
        description:
            'Modélisation BPMN multi-acteurs intégrant la vérification idempotente des webhooks et le crédit du portefeuille institutionnel.',
        src: '/assets/architecture/bpmn-paiement-repartition.svg',
        alt: 'Diagramme BPMN P6 du processus de paiement et de répartition financière',
        tags: ['BPMN 2.0', 'Idempotence', 'Webhooks'],
    },
    {
        id: 'bpmn-p7',
        kind: 'BPMN',
        title: 'BPMN P7 — Retrait financier (principe des 4 yeux)',
        subtitle: 'Double validation & sécurité financière',
        description:
            'Processus de décaissement sécurisé imposant séparation des tâches et double approbation avant exécution.',
        src: '/assets/architecture/bpmn-p7-retrait-4-yeux.svg',
        alt: 'Diagramme BPMN P7 du retrait financier à double validation',
        tags: ['BPMN 2.0', 'Sécurité', 'Double contrôle'],
    },
    {
        id: 'bpmn-p8',
        kind: 'BPMN',
        title: 'BPMN P8 — Notification multicanal',
        subtitle: 'Événements temps réel · E-mail & alertes',
        description:
            'Orchestration événementielle des notifications citoyennes et administratives lors des changements d’état.',
        src: '/assets/architecture/bpmn-p8-notifications.svg',
        alt: 'Diagramme BPMN P8 des notifications multicanal',
        tags: ['BPMN 2.0', 'Observer', 'Notifications'],
    },
    {
        id: 'bpmn-p9',
        kind: 'BPMN',
        title: 'BPMN P9 — Mise à disposition & retrait de l’acte',
        subtitle: 'Clôture du cycle & délivrance',
        description:
            'Processus final de mise à disposition du document validé et enregistrement du retrait effectif.',
        src: '/assets/architecture/bpmn-p9-mise-a-disposition.svg',
        alt: 'Diagramme BPMN P9 de mise à disposition et retrait',
        tags: ['BPMN 2.0', 'Délivrance', 'Clôture'],
    },
    {
        id: 'bpmn-p10',
        kind: 'BPMN',
        title: 'BPMN P10 — Assistance IA sécurisée',
        subtitle: 'Audit documentaire assisté avec contrôle humain',
        description:
            'Processus métier encadrant l’appel au service d’IA générative avec validation humaine obligatoire et repli déterministe.',
        src: '/assets/architecture/bpmn-assistance-ia.svg',
        alt: 'Diagramme BPMN P10 du processus d’assistance IA sécurisée',
        tags: ['BPMN 2.0', 'IA sécurisée', 'Human-in-the-loop'],
    },
];
