export type ThemeMode = 'system' | 'light' | 'dark';

export interface ProjectMedia {
    type: 'image' | 'video';
    src: string;
    poster?: string;
    alt: string;
    caption: string;
}

export interface ProjectItem {
    id: string;
    title: string;
    category: string;
    period: string;
    tagline: string;
    shortDescription: string;
    problemSolved: string;
    personalContribution: string;
    architectureSummary: string;
    architecturePoints: string[];
    implementedFeatures: string[];
    inProgressFeatures?: string[];
    technologies: string[];
    liveUrl: string;
    githubUrl?: string;
    featuredImage: string;
    featuredAlt: string;
    accentColor: 'blue' | 'cyan' | 'emerald' | 'indigo';
    roleBadge: string;
    teamSummary: string;
    gallery: ProjectMedia[];
    videoDemo?: {
        src: string;
        mimeType: string;
        poster: string;
        title: string;
        caption: string;
    };
    contextBadge: string;
}

export interface SkillCategory {
    id: string;
    code: string;
    title: string;
    subtitle: string;
    description: string;
    items: string[];
    iconName: 'code' | 'layers' | 'database' | 'server' | 'sparkles';
}

export interface EducationItem {
    id: string;
    degree: string;
    specialization: string;
    institution: string;
    location: string;
    period: string;
    status: 'En cours' | 'Obtenu / Validé';
    highlights: string[];
}

export interface ExperienceItem {
    id: string;
    role: string;
    organization: string;
    organizationUrl?: string;
    period: string;
    summary: string;
    bullets: string[];
    hasCertificate?: boolean;
    certificateImage?: string;
}

export interface InterestItem {
    id: string;
    title: string;
    description: string;
    iconName: 'brain' | 'network' | 'terminal' | 'compass';
}

export interface ScientificDomain {
    id: string;
    title: string;
    focus: string;
}

export interface ArchitectureArtifact {
    id: string;
    kind: 'UML' | 'BPMN';
    title: string;
    subtitle: string;
    description: string;
    src: string;
    alt: string;
    tags: string[];
}

