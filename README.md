# Portfolio Personnel — NASSARAMADJI Nasaire

Vitrine professionnelle de **NASSARAMADJI Nasaire** (*Full-Stack Developer | DevOps Engineer | Data Science Enthusiast*), étudiant en Master 1 Informatique (spécialisation Data Science) à l'Université de Yaoundé I.

## Stack technique

- **Framework** : React 19 + TypeScript
- **Build Tool** : Vite 6
- **Styles** : Tailwind CSS + CSS Custom Properties (`light-dark()`, `:user-invalid`, `scroll-timeline`, `@starting-style`)
- **Animations** : Framer Motion + Canvas 3D temps réel (`NetworkCanvas`) avec respect de `prefers-reduced-motion`
- **Icônes** : Lucide React

## Structure du projet

```text
public/
  cv-nassaramadji-nasaire.pdf   # CV téléchargeable directement
  favicon.svg / robots.txt / sitemap.xml
  assets/
    portrait-hero.jpg / portrait-about.jpg / certificat-arited.jpg
    projects/                    # Captures réelles (Evenia Ticket, Academia Connect, MarUnas, VisionLab)
    architecture/                # Diagrammes UML et BPMN 2.0
    videos/                      # Démos vidéo optimisées (Academia Connect, VisionLab)
src/
  types/portfolio.ts             # Contrats TypeScript
  data/                          # Données centralisées (profil, compétences, projets, formation, intérêts, architecture)
  hooks/                         # useTheme, useScrollSpy, useReducedMotion
  components/
    hero/                        # HeroSection, NetworkCanvas
    layout/                      # Navbar, ScrollProgress, Footer
    sections/                    # About, Skills, Projects, Education, Interests, Contact
    modals/                      # Modales natives <dialog> (Projets, Certificat, Diagrammes)
    ui/                          # SectionHeader, Reveal, TechBadge, ThemeToggle
```

## Démarrage en local

```bash
npm install
npm run dev
```

## Vérification et build de production

```bash
npm run build
npm run preview
```

## Formulaire de contact et envoi direct d'e-mail

Le formulaire valide les données côté client, applique une protection anti-spam (champ honeypot `_honey`, délai minimum de saisie, cooldown anti-rafale) et envoie directement les messages via `https://formsubmit.co/ajax/nasairenassaramadji40@gmail.com` (avec repli automatique vers Gmail Web prérempli / `mailto:` en cas d'indisponibilité).

> Lors de la toute première soumission en ligne, FormSubmit envoie un e-mail d'activation unique (« Activate Form ») à `nasairenassaramadji40@gmail.com` pour confirmer la réception directe.

Pour utiliser un autre endpoint (hash FormSubmit anonyme, Formspree ou API personnalisée) :

1. Copiez `.env.example` vers `.env` (ou configurez la variable d'environnement sur Render).
2. Renseignez :
   ```env
   VITE_CONTACT_ENDPOINT=https://formsubmit.co/ajax/votre_hash_ou_endpoint
   ```
3. Redémarrez le serveur ou relancez le build.

## Déploiement sur Render

Le dépôt inclut [`render.yaml`](./render.yaml) configuré pour un service statique :
- **Build Command** : `npm install && npm run build`
- **Publish Directory** : `dist`
- **Rewrite** : `/* -> /index.html`

