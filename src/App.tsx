import { useMemo, useState } from 'react';
import { useTheme } from './hooks/useTheme';
import { useScrollSpy } from './hooks/useScrollSpy';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/hero/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { EducationSection } from './components/sections/EducationSection';
import { InterestsSection } from './components/sections/InterestsSection';
import { ContactSection } from './components/sections/ContactSection';
import { ProjectDetailModal } from './components/modals/ProjectDetailModal';
import { CertificateModal } from './components/modals/CertificateModal';
import { DiagramModal } from './components/modals/DiagramModal';
import type { ArchitectureArtifact, ProjectItem } from './types/portfolio';

export function App() {
    const { isDark, toggleTheme } = useTheme();
    const sectionIds = useMemo(
        () => ['accueil', 'a-propos', 'competences', 'projets', 'formation', 'contact'],
        []
    );
    const activeSection = useScrollSpy(sectionIds, 'accueil');

    const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
    const [certificateImage, setCertificateImage] = useState<string | null>(null);
    const [selectedDiagram, setSelectedDiagram] = useState<ArchitectureArtifact | null>(
        null
    );

    return (
        <div className="min-h-dvh bg-offwhite text-slate-900 transition-colors dark:bg-midnight-950 dark:text-slate-100">
            <a
                href="#accueil"
                className="skip-link visually-hidden"
            >
                Aller au contenu principal
            </a>

            <ScrollProgress />

            <Navbar
                activeSection={activeSection}
                isDark={isDark}
                onToggleTheme={toggleTheme}
            />

            <main>
                <HeroSection isDark={isDark} />
                <AboutSection />
                <SkillsSection />
                <ProjectsSection
                    onSelectProject={setSelectedProject}
                    onSelectDiagram={setSelectedDiagram}
                />
                <EducationSection onOpenCertificate={setCertificateImage} />
                <InterestsSection />
                <ContactSection />
            </main>

            <Footer />

            <ProjectDetailModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
            <CertificateModal
                imageSrc={certificateImage}
                onClose={() => setCertificateImage(null)}
            />
            <DiagramModal
                artifact={selectedDiagram}
                onClose={() => setSelectedDiagram(null)}
            />
        </div>
    );
}

export default App;
