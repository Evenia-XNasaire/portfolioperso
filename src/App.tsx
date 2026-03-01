import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
    Github, Linkedin, Mail, ExternalLink, Code2, Database, School,
    Briefcase, ChevronDown, Terminal, Sparkles, Rocket, Globe, Moon, Sun, FileCheck, Send, X
} from 'lucide-react'

const projects = [
    {
        title: "Evenia Tickets (Concerts)",
        description: "Plateforme principale de billetterie pour les concerts. Gestion des réservations, paiements AangaraaPay et tickets sécurisés.",
        tags: ["React", "TypeScript", "Node.js", "Production"],
        link: "https://eveniatickets.onrender.com/",
        github: "https://github.com/Evenia-XNasaire/EveniaTickets",
        image: "/assets/concert1.png",
        icon: <Rocket className="text-pink-500" size={24} />,
        color: "from-pink-500/20 to-purple-500/20"
    },
    {
        title: "Evenia Matches",
        description: "Version spécialisée pour les événements sportifs et matchs, avec une interface optimisée pour le flux de spectateurs.",
        tags: ["React", "Tailwind", "Live Data"],
        link: "https://evenia-frontend.onrender.com/",
        github: "https://github.com/Evenia-XNasaire/EveniaTickets",
        image: "/assets/match2.png",
        icon: <Briefcase className="text-cyan-400" size={24} />,
        color: "from-cyan-500/20 to-blue-500/20"
    },
    {
        title: "Evenia Entreprise",
        description: "Site vitrine et portail de gestion pour l'entreprise Evenia Ticket, présentant l'écosystème et les services.",
        tags: ["Vite", "SEO", "Responsive"],
        link: "https://evenia-entreprises.onrender.com/",
        github: "https://github.com/Evenia-XNasaire/EveniaTickets",
        image: "/assets/eveniaEntreprise.png",
        icon: <Globe className="text-emerald-400" size={24} />,
        color: "from-emerald-500/20 to-teal-500/20"
    }
]

const skills = [
    { name: "Science des Données", level: 85, icon: <Database size={18} /> },
    { name: "Développement React", level: 90, icon: <Code2 size={18} /> },
    { name: "Python / R", level: 80, icon: <Terminal size={18} /> },
    { name: "Architecture Cloud", level: 70, icon: <Globe size={18} /> }
]

function App() {
    const [activeSection, setActiveSection] = useState('hero')
    const [isDark, setIsDark] = useState(false)
    const [showCert, setShowCert] = useState(false)
    const [showContact, setShowContact] = useState(false)
    const { scrollYProgress } = useScroll()

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }

        // Force refresh LinkedIn badge
        const script = document.createElement('script');
        script.src = "https://platform.linkedin.com/badges/js/profile.js";
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, [isDark])

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['hero', 'experience', 'projects', 'about', 'contact']
            const current = sections.find(section => {
                const el = document.getElementById(section)
                if (el) {
                    const rect = el.getBoundingClientRect()
                    return rect.top <= 100 && rect.bottom >= 100
                }
                return false
            })
            if (current) setActiveSection(current)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleEmailSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const subject = formData.get('subject') || 'Contact depuis Portfolio';
        const message = formData.get('message');
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=nasairenassaramadji76@gmail.com&su=${encodeURIComponent(subject as string)}&body=${encodeURIComponent(message as string)}`;
        window.open(gmailUrl, '_blank');
        setShowContact(false);
    };

    return (
        <div className={`min-h-screen transition-colors duration-500 font-sans ${isDark ? 'bg-[#020617] text-slate-200' : 'bg-slate-50 text-slate-900'}`}>
            {/* Animated Background */}
            <div className="fixed inset-0 z-0 opacity-40">
                <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] blur-[120px] rounded-full animate-pulse ${isDark ? 'bg-cyan-600/20' : 'bg-cyan-400/10'}`} />
                <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] blur-[120px] rounded-full animate-pulse ${isDark ? 'bg-purple-600/20' : 'bg-purple-400/10'}`} style={{ animationDelay: '2s' }} />
            </div>

            {/* Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-emerald-400 z-[100] origin-left"
                style={{ scaleX: scrollYProgress }}
            />

            {/* Navbar */}
            <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[90] w-full max-w-2xl px-6">
                <motion.div
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className={`${isDark ? 'bg-slate-900/40 border-white/10' : 'bg-white/70 border-slate-200 shadow-lg'} backdrop-blur-xl border px-6 py-3 rounded-full flex justify-between items-center`}
                >
                    <div className="flex gap-6 items-center">
                        {['Accueil', 'Expérience', 'Projets', 'Contact'].map((item) => {
                            const id = item.toLowerCase() === 'accueil' ? 'hero' : item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                            return (
                                <a
                                    key={item}
                                    href={`#${id}`}
                                    className={`text-sm font-bold transition-all hover:text-cyan-500 ${activeSection === id ? 'text-cyan-500' : isDark ? 'text-slate-400' : 'text-slate-600'}`}
                                >
                                    {item}
                                </a>
                            )
                        })}
                    </div>

                    <button
                        onClick={() => setIsDark(!isDark)}
                        className={`p-2 rounded-full transition-all ${isDark ? 'bg-white/5 hover:bg-white/10 text-yellow-400' : 'bg-slate-900/5 hover:bg-slate-900/10 text-slate-800'}`}
                    >
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </motion.div>
            </nav>

            <main className="relative z-10 max-w-6xl mx-auto px-6">
                {/* Section: Hero */}
                <section id="hero" className="min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative lg:w-48 lg:h-48 w-40 h-40 mb-12"
                    >
                        <div className={`absolute inset-0 bg-gradient-to-tr from-cyan-500 to-purple-500 rounded-full rotate-6 blur-2xl opacity-30 animate-pulse`} />
                        <img
                            src="/assets/monImage.jpeg"
                            alt="Nasaire"
                            className="relative z-10 w-full h-full object-cover rounded-full border-4 border-white shadow-xl"
                            onError={(e) => {
                                (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=Nasaire&background=020617&color=fff&size=512";
                            }}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-4xl flex flex-col items-center"
                    >
                        <div className={`flex items-center gap-3 mb-6 w-fit px-4 py-1.5 rounded-full border ${isDark ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' : 'bg-cyan-50 border-cyan-100 text-cyan-600'}`}>
                            <Sparkles size={16} />
                            <span className="text-xs font-bold uppercase tracking-widest">Disponible pour de nouveaux défis</span>
                        </div>

                        <h1 className={`text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9] ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            NASSARAMADJI NASAIRE <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-emerald-400">
                                DEVELOPPEUR FULL STACK.
                            </span>
                        </h1>

                        <p className={`max-w-2xl text-lg md:text-xl mb-12 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                            Étudiant en <span className={isDark ? 'text-white font-semibold' : 'text-slate-900 font-bold'}>Science des Données (L3)</span> à l'Université de Yaoundé I.
                            Architecte de solutions chez <a href="http://arited.org" target="_blank" rel="noopener noreferrer" className="text-cyan-500 font-bold hover:underline transition-all">ARITeD</a>, je transforme des données complexes en expériences utilisateurs exceptionnelles.
                        </p>

                        <div className="flex flex-wrap gap-6 items-center justify-center">
                            <button
                                onClick={() => setShowContact(true)}
                                className={`group relative px-8 py-4 font-bold rounded-xl overflow-hidden active:scale-95 transition-transform ${isDark ? 'bg-white text-black' : 'bg-slate-900 text-white'}`}
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Me Contacter <Mail size={18} />
                                </span>
                                <div className="absolute inset-0 bg-cyan-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            </button>

                            <div className="flex gap-4">
                                {[
                                    { icon: <Github size={22} />, link: "https://github.com/Evenia-XNasaire/EveniaTickets" },
                                    { icon: <Linkedin size={22} />, link: "https://linkedin.com/in/nasaire-nassaramadji" }
                                ].map((social, i) => (
                                    <motion.a
                                        key={i}
                                        href={social.link}
                                        whileHover={{ y: -3, scale: 1.1 }}
                                        className={`p-3 border rounded-xl transition-colors ${isDark ? 'bg-slate-900 border-white/5 text-slate-400 hover:text-white hover:border-white/20' : 'bg-white border-slate-200 text-slate-600 hover:text-cyan-600 shadow-sm'}`}
                                    >
                                        {social.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 lg:flex hidden"
                    >
                        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
                        <ChevronDown size={20} />
                    </motion.div>
                </section>

                {/* Section: Experience & Education */}
                <section id="experience" className="py-32 grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-12 mb-12">
                        <h2 className={`text-4xl font-bold flex items-center gap-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            <span className="text-cyan-500 font-mono text-xl">01.</span> Parcours Professionnel
                        </h2>
                    </div>

                    {/* Experience Timeline */}
                    <div className="lg:col-span-7 space-y-12">
                        <div className={`relative pl-8 border-l-2 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 ring-4 ring-cyan-500/20" />
                            <div className="mb-4">
                                <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Développeur Full-stack</h3>
                                <p className="text-sm mt-1">
                                    <a href="http://arited.org" target="_blank" rel="noopener noreferrer" className="text-cyan-500 font-bold hover:underline transition-all">ARITeD</a> — Octobre 2025 - Présent
                                </p>
                            </div>
                            <ul className={`space-y-3 leading-relaxed list-disc list-inside ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                <li>Développement de l'infrastructure d'Evenia Ticket.</li>
                                <li>Implémentation de dashboards d'analyse de données avancés.</li>
                                <li>Optimisation des performances frontend et backend.</li>
                            </ul>
                            <button
                                onClick={() => setShowCert(true)}
                                className={`mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-2 border rounded-full transition-all ${isDark ? 'border-white/10 text-slate-400 hover:text-white hover:bg-white/5' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                            >
                                <FileCheck size={16} /> Voir Certificat
                            </button>
                        </div>

                        <div className={`relative pl-8 border-l-2 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-400" />
                            <div className="mb-4">
                                <h3 className={`text-2xl font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>Stagiaire Développeur</h3>
                                <p className="text-sm mt-1">
                                    <a href="http://arited.org" target="_blank" rel="noopener noreferrer" className="text-slate-500 font-bold hover:underline transition-all">ARITeD</a> — Juillet 2025 - Septembre 2025
                                </p>
                            </div>
                            <p className={`leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                Contribution majeure au projet <span className="text-cyan-500 italic font-medium">Evenia Anngara</span>.
                                Apprentissage des méthodes agiles et du travail en équipe.
                            </p>
                        </div>
                    </div>

                    {/* Education & Info Card */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className={`p-8 rounded-3xl border backdrop-blur-sm shadow-sm ${isDark ? 'bg-slate-900/50 border-white/5' : 'bg-white border-slate-100'}`}>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-purple-500/10 rounded-xl text-purple-500">
                                    <School size={24} />
                                </div>
                                <h3 className={`text-xl font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>Éducation</h3>
                            </div>
                            <div>
                                <h4 className={`${isDark ? 'text-white' : 'text-slate-900'} font-bold`}>Licence 3 - Science des Données</h4>
                                <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'} text-sm`}>Université de Yaoundé I</p>
                                <p className="text-slate-500 text-xs mt-3 leading-relaxed italic border-l-2 border-purple-500/30 pl-4">
                                    Spécialisation en Analyse de Données, Big Data et Développement de solutions prédictives.
                                </p>
                            </div>
                        </div>

                        <div className={`p-4 rounded-3xl border flex justify-center overflow-hidden min-h-[220px] items-center ${isDark ? 'bg-white border-white/5' : 'bg-slate-100 border-slate-200 shadow-sm'}`}>
                            <div
                                key={isDark ? 'dark' : 'light'}
                                className="badge-base LI-profile-badge scale-[0.85]"
                                data-locale="fr_FR"
                                data-size="medium"
                                data-theme={isDark ? "dark" : "light"}
                                data-type="VERTICAL"
                                data-vanity="nasaire-nassaramadji"
                                data-version="v1"
                            >
                                <a className="badge-base__link LI-simple-link" href="https://cm.linkedin.com/in/nasaire-nassaramadji?trk=profile-badge">
                                    Nasaire Nassaramadji
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section: Projects (Bento Grid) */}
                <section id="projects" className="py-32">
                    <div className="mb-16">
                        <h2 className={`text-4xl font-bold flex items-center gap-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            <span className="text-purple-500 font-mono text-xl">02.</span> Réalisations
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -8 }}
                                className={`group relative rounded-[2.5rem] border overflow-hidden flex flex-col transition-all duration-300 ${isDark ? 'bg-slate-900/40 border-white/5 hover:border-white/20' : 'bg-white border-slate-200 hover:border-cyan-400/50 shadow-sm hover:shadow-xl'}`}
                            >
                                <div className="h-48 overflow-hidden relative">
                                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    <div className={`absolute top-4 left-4 p-3 rounded-2xl border shadow-2xl ${isDark ? 'bg-slate-950/80 border-white/10 text-white' : 'bg-white/80 border-slate-100 text-slate-800'}`}>
                                        {project.icon}
                                    </div>
                                </div>

                                <div className="p-8 flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className={`text-2xl font-bold mb-4 transition-colors ${isDark ? 'text-white group-hover:text-cyan-400' : 'text-slate-900 group-hover:text-cyan-600'}`}>
                                            {project.title}
                                        </h3>
                                        <p className={`leading-relaxed mb-8 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                            {project.description}
                                        </p>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="flex flex-wrap gap-2 pt-4">
                                            {project.tags.map(tag => (
                                                <span key={tag} className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${isDark ? 'bg-slate-950/50 text-slate-500' : 'bg-slate-100 text-slate-600'}`}>
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex gap-4">
                                            <a
                                                href={project.github}
                                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${isDark ? 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                            >
                                                <Github size={18} /> Code
                                            </a>
                                            <a
                                                href={project.link}
                                                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${isDark ? 'bg-cyan-500 text-white hover:bg-cyan-400' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                                            >
                                                Demo <ExternalLink size={18} />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Section: Contact */}
                <section id="contact" className="py-32">
                    <div className="bg-gradient-to-br from-cyan-600 to-purple-700 rounded-[3rem] p-12 md:p-24 text-center text-white overflow-hidden relative shadow-2xl shadow-cyan-500/10">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20" />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="relative z-10"
                        >
                            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                                Prêt à donner vie <br /> à votre projet ?
                            </h2>
                            <p className="max-w-xl mx-auto text-cyan-50 text-lg mb-12 font-medium opacity-80 leading-relaxed">
                                Qu'il s'agisse de développement full-stack ou d'analyse prédictive, je suis là pour transformer vos idées en réalité.
                            </p>

                            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                                <button
                                    onClick={() => setShowContact(true)}
                                    className="w-full md:w-auto px-10 py-5 bg-white text-black font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
                                >
                                    <Mail size={22} /> Me Contacter
                                </button>
                                <a href="https://linkedin.com/in/nasaire-nassaramadji" className="w-full md:w-auto px-10 py-5 bg-black/20 backdrop-blur-md border border-white/20 text-white font-bold rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                                    <Linkedin size={22} /> LinkedIn
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <footer className={`py-20 flex flex-col items-center gap-8 border-t ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
                    <div className={`text-2xl font-black tracking-tighter ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        N<span className="text-cyan-500">.</span> Portfolio
                    </div>
                    <div className={`flex gap-8 text-sm font-medium ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                        <a href="https://github.com/Evenia-XNasaire/EveniaTickets" className="hover:text-cyan-500 transition-colors">Github</a>
                        <a href="https://linkedin.com/in/nasaire-nassaramadji" className="hover:text-cyan-500 transition-colors">LinkedIn</a>
                        <a href="https://twitter.com" className="hover:text-cyan-500 transition-colors">Twitter</a>
                    </div>
                    <div className="text-slate-500 text-[10px] uppercase font-bold tracking-[0.2em]">
                        © {new Date().getFullYear()} Conçu & Développé par Nasaire
                    </div>
                </footer>
            </main>

            {/* Contact Modal */}
            <AnimatePresence>
                {showContact && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-md flex items-center justify-center p-6"
                        onClick={() => setShowContact(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className={`${isDark ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'} border p-8 rounded-[2.5rem] max-w-lg w-full shadow-2xl relative`}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setShowContact(false)}
                                className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-500/10 transition-colors"
                            >
                                <X size={20} />
                            </button>

                            <h3 className="text-3xl font-black mb-2">Parlons de votre projet</h3>
                            <p className="text-slate-500 text-sm mb-8">Remplissez ce formulaire pour m'envoyer un message via Gmail.</p>

                            <form onSubmit={handleEmailSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest opacity-50">Sujet</label>
                                    <input
                                        name="subject"
                                        required
                                        placeholder="Ex: Collaboration Evenia Ticket"
                                        className={`w-full px-5 py-4 rounded-2xl border outline-none transition-all ${isDark ? 'bg-white/5 border-white/10 focus:border-cyan-500' : 'bg-slate-50 border-slate-200 focus:border-cyan-500'}`}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest opacity-50">Message</label>
                                    <textarea
                                        name="message"
                                        required
                                        rows={4}
                                        placeholder="Votre message ici..."
                                        className={`w-full px-5 py-4 rounded-2xl border outline-none transition-all resize-none ${isDark ? 'bg-white/5 border-white/10 focus:border-cyan-500' : 'bg-slate-50 border-slate-200 focus:border-cyan-500'}`}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full py-5 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold rounded-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
                                >
                                    Envoyer le message <Send size={18} />
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Certificate Modal */}
            <AnimatePresence>
                {showCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowCert(false)}
                        className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative max-w-4xl w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img src="/assets/Certificat-ARITeD.jpg" alt="Certificat ARITeD" className="w-full rounded-2xl shadow-2xl border border-white/10" />
                            <button
                                onClick={() => setShowCert(false)}
                                className="absolute -top-12 right-0 text-white font-bold hover:text-cyan-400 transition-colors"
                            >
                                Fermer
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default App
