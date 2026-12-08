import { useEffect, useRef, useState } from 'react';
import {
    AlertCircle,
    Check,
    CheckCircle2,
    Copy,
    Download,
    ExternalLink,
    Globe,
    Linkedin,
    Mail,
    MapPin,
    Phone,
    Send,
    ShieldCheck,
} from 'lucide-react';
import { profileData } from '../../data/profile';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

interface ContactFormValues {
    name: string;
    email: string;
    subject: string;
    message: string;
    honeypot: string;
}

type FieldName = 'name' | 'email' | 'subject' | 'message';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || '';

export function ContactSection() {
    const [values, setValues] = useState<ContactFormValues>({
        name: '',
        email: '',
        subject: '',
        message: '',
        honeypot: '',
    });

    const [touched, setTouched] = useState<Record<FieldName, boolean>>({
        name: false,
        email: false,
        subject: false,
        message: false,
    });

    const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
    const [submitState, setSubmitState] = useState<
        'idle' | 'submitting' | 'sent-api' | 'prepared-mailto' | 'error'
    >('idle');
    const [statusMessage, setStatusMessage] = useState<string>('');
    const [copiedEmail, setCopiedEmail] = useState(false);

    const mountTimeRef = useRef<number>(Date.now());
    const lastSubmitRef = useRef<number>(0);
    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const subjectRef = useRef<HTMLInputElement>(null);
    const messageRef = useRef<HTMLTextAreaElement>(null);
    const liveStatusRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        mountTimeRef.current = Date.now();
    }, []);

    const validateField = (field: FieldName, value: string): string | undefined => {
        const trimmed = value.trim();
        switch (field) {
            case 'name':
                if (trimmed.length < 2) {
                    return 'Veuillez indiquer votre nom (au moins 2 caractères).';
                }
                return undefined;
            case 'email':
                if (!trimmed) {
                    return 'Veuillez saisir une adresse e-mail.';
                }
                if (!EMAIL_PATTERN.test(trimmed)) {
                    return 'Saisissez une adresse e-mail valide (ex. nom@domaine.com).';
                }
                return undefined;
            case 'subject':
                if (trimmed.length < 3) {
                    return 'Veuillez préciser l’objet de votre message (au moins 3 caractères).';
                }
                return undefined;
            case 'message':
                if (trimmed.length < 10) {
                    return 'Votre message doit contenir au moins 10 caractères.';
                }
                return undefined;
        }
    };

    const handleChange = (field: FieldName, nextValue: string) => {
        setValues((prev) => ({ ...prev, [field]: nextValue }));
        if (touched[field]) {
            const nextErr = validateField(field, nextValue);
            setErrors((prev) => ({ ...prev, [field]: nextErr }));
        }
        if (submitState !== 'idle') {
            setSubmitState('idle');
            setStatusMessage('');
        }
    };

    const handleBlur = (field: FieldName) => {
        if (!values[field] && !touched[field]) return;
        setTouched((prev) => ({ ...prev, [field]: true }));
        const nextErr = validateField(field, values[field]);
        setErrors((prev) => ({ ...prev, [field]: nextErr }));
    };

    const focusFirstInvalid = (nextErrors: Partial<Record<FieldName, string>>) => {
        if (nextErrors.name) nameRef.current?.focus();
        else if (nextErrors.email) emailRef.current?.focus();
        else if (nextErrors.subject) subjectRef.current?.focus();
        else if (nextErrors.message) messageRef.current?.focus();
    };

    const buildFormattedBody = () =>
        `Nom : ${values.name.trim()}\nEmail : ${values.email.trim()}\n\n${values.message.trim()}`;

    const buildMailtoHref = () =>
        `mailto:${profileData.contact.email}?subject=${encodeURIComponent(
            `[Portfolio] ${values.subject.trim()}`
        )}&body=${encodeURIComponent(buildFormattedBody())}`;

    const buildGmailHref = () =>
        `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
            profileData.contact.email
        )}&su=${encodeURIComponent(
            `[Portfolio] ${values.subject.trim()}`
        )}&body=${encodeURIComponent(buildFormattedBody())}`;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Honeypot check (automated spam bots fill hidden fields)
        if (values.honeypot.trim().length > 0) {
            return;
        }

        const nextTouched: Record<FieldName, boolean> = {
            name: true,
            email: true,
            subject: true,
            message: true,
        };
        setTouched(nextTouched);

        const nextErrors: Partial<Record<FieldName, string>> = {
            name: validateField('name', values.name),
            email: validateField('email', values.email),
            subject: validateField('subject', values.subject),
            message: validateField('message', values.message),
        };
        setErrors(nextErrors);

        const hasErrors = Object.values(nextErrors).some(Boolean);
        if (hasErrors) {
            setSubmitState('error');
            setStatusMessage(
                'Certains champs doivent être corrigés avant l’envoi du message.'
            );
            focusFirstInvalid(nextErrors);
            return;
        }

        // Anti-bot rapid submit timing & cooldown protection
        const now = Date.now();
        if (now - mountTimeRef.current < 2000) {
            setSubmitState('error');
            setStatusMessage(
                'Soumission trop rapide détectée. Veuillez patienter un instant et réessayer.'
            );
            return;
        }
        if (now - lastSubmitRef.current < 8000 && lastSubmitRef.current !== 0) {
            setSubmitState('error');
            setStatusMessage(
                'Un envoi vient d’être effectué. Merci de patienter quelques secondes avant de soumettre à nouveau.'
            );
            return;
        }

        lastSubmitRef.current = now;

        if (CONTACT_ENDPOINT) {
            setSubmitState('submitting');
            setStatusMessage('');
            try {
                const response = await fetch(CONTACT_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify({
                        name: values.name.trim(),
                        email: values.email.trim(),
                        subject: values.subject.trim(),
                        message: values.message.trim(),
                        source: 'portfolio-nasaire',
                    }),
                });

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }

                setSubmitState('sent-api');
                setStatusMessage(
                    'Votre message a bien été transmis. Je vous répondrai dans les plus brefs délais.'
                );
                setValues({ name: '', email: '', subject: '', message: '', honeypot: '' });
                setTouched({ name: false, email: false, subject: false, message: false });
                setErrors({});
            } catch {
                setSubmitState('error');
                setStatusMessage(
                    `L’envoi via le service configuré a échoué. Vous pouvez m’écrire directement à ${profileData.contact.email}.`
                );
            }
            return;
        }

        // Static site fallback when no VITE_CONTACT_ENDPOINT is configured
        const mailtoLink = buildMailtoHref();
        window.location.href = mailtoLink;
        setSubmitState('prepared-mailto');
        setStatusMessage(
            'Votre message est prêt dans votre client e-mail. Si aucune application ne s’est ouverte, utilisez les options directes ci-dessous.'
        );
    };

    const copyEmailAddress = async () => {
        try {
            await navigator.clipboard.writeText(profileData.contact.email);
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 2500);
        } catch {
            // Fallback silent
        }
    };

    const fieldClass = (field: FieldName) => {
        const hasError = Boolean(touched[field] && errors[field]);
        const isValid = Boolean(touched[field] && !errors[field] && values[field].trim());
        return `contact-control w-full rounded-xl border px-4 py-3 text-base text-slate-900 transition-colors bg-white dark:bg-midnight-950 dark:text-slate-100 ${
            hasError
                ? 'user-invalid-fallback border-red-600 dark:border-red-500'
                : isValid
                  ? 'user-valid-fallback border-emerald-600/70 dark:border-emerald-500/60'
                  : 'border-slate-300 hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-600'
        }`;
    };

    return (
        <section
            id="contact"
            tabIndex={-1}
            className="bg-offwhite py-20 sm:py-28 dark:bg-midnight-950"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeader
                    index="06"
                    eyebrow="Contact & Collaboration"
                    title="Échangeons sur vos projets et opportunités"
                    description="Recruteurs, équipes techniques, entreprises ou porteurs de projets : contactez-moi directement ou via le formulaire ci-dessous."
                />

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                    {/* Direct Contact Coordinates & CV Card */}
                    <Reveal className="space-y-6 lg:col-span-5">
                        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-midnight-900/85">
                            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                                Coordonnées professionnelles
                            </h3>
                            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                                {profileData.fullName} — {profileData.mainRoleTitle}
                            </p>

                            <dl className="mt-6 space-y-4">
                                <div className="flex items-start gap-3.5">
                                    <dt className="sr-only">Localisation</dt>
                                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-700 dark:bg-sky-500/15 dark:text-sky-400">
                                        <MapPin size={18} aria-hidden="true" />
                                    </div>
                                    <dd className="text-sm">
                                        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                            Localisation
                                        </span>
                                        <span className="font-semibold text-slate-900 dark:text-white">
                                            {profileData.location}
                                        </span>
                                    </dd>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <dt className="sr-only">Adresse e-mail</dt>
                                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-700 dark:bg-sky-500/15 dark:text-sky-400">
                                        <Mail size={18} aria-hidden="true" />
                                    </div>
                                    <dd className="min-w-0 flex-1 text-sm">
                                        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                            E-mail
                                        </span>
                                        <div className="mt-0.5 flex flex-wrap items-center gap-2">
                                            <a
                                                href={`mailto:${profileData.contact.email}`}
                                                className="break-all font-semibold text-blue-700 hover:underline dark:text-sky-400"
                                            >
                                                {profileData.contact.email}
                                            </a>
                                            <button
                                                type="button"
                                                onClick={copyEmailAddress}
                                                aria-label="Copier l'adresse e-mail"
                                                className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-midnight-950 dark:text-slate-300"
                                            >
                                                {copiedEmail ? (
                                                    <>
                                                        <Check size={13} aria-hidden="true" />
                                                        <span>Copié</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Copy size={13} aria-hidden="true" />
                                                        <span>Copier</span>
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </dd>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <dt className="sr-only">Téléphone</dt>
                                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-700 dark:bg-sky-500/15 dark:text-sky-400">
                                        <Phone size={18} aria-hidden="true" />
                                    </div>
                                    <dd className="text-sm">
                                        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                            Téléphone
                                        </span>
                                        <a
                                            href={profileData.contact.phoneHref}
                                            className="font-semibold text-slate-900 hover:text-blue-700 dark:text-white dark:hover:text-sky-300"
                                        >
                                            {profileData.contact.phone}
                                        </a>
                                    </dd>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <dt className="sr-only">LinkedIn</dt>
                                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-700 dark:bg-sky-500/15 dark:text-sky-400">
                                        <Linkedin size={18} aria-hidden="true" />
                                    </div>
                                    <dd className="min-w-0 text-sm">
                                        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                            LinkedIn
                                        </span>
                                        <a
                                            href={profileData.contact.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 break-all font-semibold text-blue-700 hover:underline dark:text-sky-400"
                                        >
                                            <span>linkedin.com/in/nasaire</span>
                                            <ExternalLink size={13} aria-hidden="true" />
                                        </a>
                                    </dd>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <dt className="sr-only">Portfolio</dt>
                                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-700 dark:bg-sky-500/15 dark:text-sky-400">
                                        <Globe size={18} aria-hidden="true" />
                                    </div>
                                    <dd className="min-w-0 text-sm">
                                        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                            Portfolio en ligne
                                        </span>
                                        <a
                                            href={profileData.contact.portfolio}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 break-all font-semibold text-slate-900 hover:text-blue-700 dark:text-white dark:hover:text-sky-300"
                                        >
                                            <span>portfolioperso-2opi.onrender.com</span>
                                            <ExternalLink size={13} aria-hidden="true" />
                                        </a>
                                    </dd>
                                </div>
                            </dl>

                            <div className="mt-7 border-t border-slate-200 pt-5 dark:border-slate-800">
                                <a
                                    href={profileData.cv.url}
                                    download={profileData.cv.fileName}
                                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-sky-500 dark:text-midnight-950 dark:hover:bg-sky-400"
                                >
                                    <Download size={17} aria-hidden="true" />
                                    <span>{profileData.cv.label} (PDF)</span>
                                </a>
                            </div>
                        </div>
                    </Reveal>

                    {/* Contact Form */}
                    <Reveal delay={0.08} className="lg:col-span-7">
                        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-midnight-900/85">
                            <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                                        Envoyer un message
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                                        Tous les champs marqués d’un astérisque (*) sont requis.
                                    </p>
                                </div>
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-300">
                                    <ShieldCheck size={14} aria-hidden="true" />
                                    Anti-spam actif
                                </span>
                            </div>

                            <form onSubmit={handleSubmit} noValidate className="space-y-5">
                                {/* Honeypot field hidden from human users & assistive tech */}
                                <div className="visually-hidden" aria-hidden="true">
                                    <label htmlFor="contact-company-website">
                                        Site web (ne pas remplir)
                                    </label>
                                    <input
                                        id="contact-company-website"
                                        name="company_website"
                                        type="text"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        value={values.honeypot}
                                        onChange={(e) =>
                                            setValues((prev) => ({
                                                ...prev,
                                                honeypot: e.target.value,
                                            }))
                                        }
                                    />
                                </div>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="contact-name"
                                            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                                        >
                                            Nom complet <span aria-hidden="true">*</span>
                                        </label>
                                        <input
                                            ref={nameRef}
                                            id="contact-name"
                                            name="name"
                                            type="text"
                                            required
                                            minLength={2}
                                            autoComplete="name"
                                            enterKeyHint="next"
                                            value={values.name}
                                            onChange={(e) => handleChange('name', e.target.value)}
                                            onBlur={() => handleBlur('name')}
                                            aria-invalid={
                                                touched.name && errors.name ? 'true' : 'false'
                                            }
                                            aria-describedby={
                                                touched.name && errors.name
                                                    ? 'contact-name-error'
                                                    : undefined
                                            }
                                            placeholder="Ex. Jean Dupont"
                                            className={fieldClass('name')}
                                        />
                                        {touched.name && errors.name && (
                                            <p
                                                id="contact-name-error"
                                                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                                            >
                                                <AlertCircle size={14} aria-hidden="true" />
                                                <span>{errors.name}</span>
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact-email"
                                            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                                        >
                                            Adresse e-mail <span aria-hidden="true">*</span>
                                        </label>
                                        <span
                                            id="contact-email-hint"
                                            className="mb-1.5 block text-xs text-slate-500 dark:text-slate-400"
                                        >
                                            Format attendu : nom@domaine.com
                                        </span>
                                        <input
                                            ref={emailRef}
                                            id="contact-email"
                                            name="email"
                                            type="email"
                                            required
                                            autoComplete="email"
                                            autoCorrect="off"
                                            autoCapitalize="none"
                                            spellCheck={false}
                                            enterKeyHint="next"
                                            value={values.email}
                                            onChange={(e) => handleChange('email', e.target.value)}
                                            onBlur={() => handleBlur('email')}
                                            aria-invalid={
                                                touched.email && errors.email ? 'true' : 'false'
                                            }
                                            aria-describedby={
                                                touched.email && errors.email
                                                    ? 'contact-email-hint contact-email-error'
                                                    : 'contact-email-hint'
                                            }
                                            placeholder="vous@entreprise.com"
                                            className={fieldClass('email')}
                                        />
                                        {touched.email && errors.email && (
                                            <p
                                                id="contact-email-error"
                                                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                                            >
                                                <AlertCircle size={14} aria-hidden="true" />
                                                <span>{errors.email}</span>
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-subject"
                                        className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                                    >
                                        Objet <span aria-hidden="true">*</span>
                                    </label>
                                    <input
                                        ref={subjectRef}
                                        id="contact-subject"
                                        name="subject"
                                        type="text"
                                        required
                                        minLength={3}
                                        enterKeyHint="next"
                                        value={values.subject}
                                        onChange={(e) => handleChange('subject', e.target.value)}
                                        onBlur={() => handleBlur('subject')}
                                        aria-invalid={
                                            touched.subject && errors.subject ? 'true' : 'false'
                                        }
                                        aria-describedby={
                                            touched.subject && errors.subject
                                                ? 'contact-subject-error'
                                                : undefined
                                        }
                                        placeholder="Ex. Collaboration technique, stage, projet web/mobile..."
                                        className={fieldClass('subject')}
                                    />
                                    {touched.subject && errors.subject && (
                                        <p
                                            id="contact-subject-error"
                                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                                        >
                                            <AlertCircle size={14} aria-hidden="true" />
                                            <span>{errors.subject}</span>
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-message"
                                        className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
                                    >
                                        Message <span aria-hidden="true">*</span>
                                    </label>
                                    <textarea
                                        ref={messageRef}
                                        id="contact-message"
                                        name="message"
                                        required
                                        minLength={10}
                                        rows={5}
                                        value={values.message}
                                        onChange={(e) => handleChange('message', e.target.value)}
                                        onBlur={() => handleBlur('message')}
                                        aria-invalid={
                                            touched.message && errors.message ? 'true' : 'false'
                                        }
                                        aria-describedby={
                                            touched.message && errors.message
                                                ? 'contact-message-error'
                                                : undefined
                                        }
                                        placeholder="Décrivez votre besoin, contexte ou proposition..."
                                        className={`${fieldClass('message')} min-h-[140px] resize-y`}
                                    />
                                    {touched.message && errors.message && (
                                        <p
                                            id="contact-message-error"
                                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                                        >
                                            <AlertCircle size={14} aria-hidden="true" />
                                            <span>{errors.message}</span>
                                        </p>
                                    )}
                                </div>

                                <div
                                    ref={liveStatusRef}
                                    role="status"
                                    aria-live="polite"
                                    className={
                                        submitState === 'idle' || submitState === 'submitting'
                                            ? 'sr-only'
                                            : ''
                                    }
                                >
                                    {(submitState === 'sent-api' ||
                                        submitState === 'prepared-mailto') && (
                                        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-200">
                                            <div className="flex items-start gap-2.5">
                                                <CheckCircle2
                                                    size={18}
                                                    aria-hidden="true"
                                                    className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                                                />
                                                <div className="space-y-2">
                                                    <p className="font-medium">{statusMessage}</p>
                                                    {submitState === 'prepared-mailto' && (
                                                        <div className="flex flex-wrap gap-2 pt-1">
                                                            <a
                                                                href={buildGmailHref()}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-midnight-950"
                                                            >
                                                                <span>Ouvrir dans Gmail</span>
                                                                <ExternalLink
                                                                    size={13}
                                                                    aria-hidden="true"
                                                                />
                                                            </a>
                                                            <a
                                                                href={`mailto:${profileData.contact.email}`}
                                                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-emerald-600/40 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:bg-midnight-900 dark:text-emerald-200"
                                                            >
                                                                <Mail size={13} aria-hidden="true" />
                                                                <span>Lien mail direct</span>
                                                            </a>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {submitState === 'error' && statusMessage && (
                                        <div className="rounded-2xl border border-red-500/30 bg-red-50 p-4 text-sm text-red-800 dark:border-red-400/25 dark:bg-red-500/10 dark:text-red-200">
                                            <div className="flex items-start gap-2.5">
                                                <AlertCircle
                                                    size={18}
                                                    aria-hidden="true"
                                                    className="mt-0.5 shrink-0 text-red-600 dark:text-red-400"
                                                />
                                                <p className="font-medium">{statusMessage}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                                    <button
                                        type="submit"
                                        disabled={submitState === 'submitting'}
                                        className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-sky-500 dark:text-midnight-950 dark:hover:bg-sky-400"
                                    >
                                        <Send size={17} aria-hidden="true" />
                                        <span>
                                            {submitState === 'submitting'
                                                ? 'Envoi en cours...'
                                                : CONTACT_ENDPOINT
                                                  ? 'Envoyer le message'
                                                  : 'Préparer & envoyer par e-mail'}
                                        </span>
                                    </button>

                                    <a
                                        href={`mailto:${profileData.contact.email}`}
                                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-sky-400"
                                    >
                                        <Mail size={16} aria-hidden="true" />
                                        <span>Écrire directement par e-mail</span>
                                    </a>
                                </div>
                            </form>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
