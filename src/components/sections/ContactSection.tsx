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
    Loader2,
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
const CUSTOM_CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || '';
const ACTIVE_CONTACT_ENDPOINT =
    CUSTOM_CONTACT_ENDPOINT || `https://formsubmit.co/ajax/${profileData.contact.email}`;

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
        'idle' | 'submitting' | 'sent-api' | 'activation-needed' | 'error'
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

    const buildFormattedBody = () => {
        const parts: string[] = [];
        if (values.name.trim()) parts.push(`Nom : ${values.name.trim()}`);
        if (values.email.trim()) parts.push(`Email : ${values.email.trim()}`);
        if (values.message.trim()) {
            if (parts.length > 0) parts.push('');
            parts.push(values.message.trim());
        }
        return parts.join('\n');
    };

    const buildMailtoHref = () => {
        const subjectText = values.subject.trim()
            ? `[Portfolio] ${values.subject.trim()}`
            : 'Contact via Portfolio';
        const bodyText = buildFormattedBody();
        return `mailto:${profileData.contact.email}?subject=${encodeURIComponent(subjectText)}${
            bodyText ? `&body=${encodeURIComponent(bodyText)}` : ''
        }`;
    };

    const buildGmailHref = () => {
        const subjectText = values.subject.trim()
            ? `[Portfolio] ${values.subject.trim()}`
            : 'Contact via Portfolio';
        const bodyText = buildFormattedBody();
        return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
            profileData.contact.email
        )}&su=${encodeURIComponent(subjectText)}${
            bodyText ? `&body=${encodeURIComponent(bodyText)}` : ''
        }`;
    };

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

        setSubmitState('submitting');
        setStatusMessage('Envoi direct du message en cours...');

        const trimmedName = values.name.trim();
        const trimmedEmail = values.email.trim();
        const trimmedSubject = values.subject.trim();
        const trimmedMessage = values.message.trim();

        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 12000);

        try {
            let response: Response;
            if (CUSTOM_CONTACT_ENDPOINT) {
                response = await fetch(ACTIVE_CONTACT_ENDPOINT, {
                    method: 'POST',
                    signal: controller.signal,
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify({
                        name: trimmedName,
                        email: trimmedEmail,
                        subject: trimmedSubject,
                        message: trimmedMessage,
                        _subject: `[Portfolio] ${trimmedSubject}`,
                        _replyto: trimmedEmail,
                        _template: 'table',
                        _captcha: 'false',
                        _honey: values.honeypot,
                        _url: window.location.href,
                        source: 'portfolio-nasaire',
                    }),
                });
            } else {
                // FormData avoids an extra CORS preflight OPTIONS request on FormSubmit AJAX
                const formData = new FormData();
                formData.append('name', trimmedName);
                formData.append('email', trimmedEmail);
                formData.append('subject', trimmedSubject);
                formData.append('message', trimmedMessage);
                formData.append('_subject', `[Portfolio] ${trimmedSubject}`);
                formData.append('_replyto', trimmedEmail);
                formData.append('_template', 'table');
                formData.append('_captcha', 'false');
                formData.append('_honey', values.honeypot);
                formData.append('_url', window.location.href);
                formData.append('source', 'portfolio-nasaire');

                response = await fetch(ACTIVE_CONTACT_ENDPOINT, {
                    method: 'POST',
                    signal: controller.signal,
                    headers: {
                        Accept: 'application/json',
                    },
                    body: formData,
                });
            }

            const payload = (await response.json().catch(() => null)) as {
                success?: boolean | string;
                message?: string;
            } | null;

            const isExplicitFailure =
                payload?.success === false || payload?.success === 'false';
            const needsActivation =
                isExplicitFailure &&
                typeof payload?.message === 'string' &&
                /activat/i.test(payload.message);

            if (needsActivation) {
                setSubmitState('activation-needed');
                setStatusMessage(
                    `Première activation du relais e-mail requise : un lien d’activation unique vient d’être envoyé à ${profileData.contact.email}. Vous pouvez aussi envoyer ce message immédiatement via Gmail ci-dessous.`
                );
                return;
            }

            if (!response.ok || isExplicitFailure) {
                throw new Error(payload?.message || `HTTP ${response.status}`);
            }

            lastSubmitRef.current = now;
            setSubmitState('sent-api');
            setStatusMessage(
                `Votre message a bien été envoyé directement à ${profileData.contact.email}. Je vous répondrai dans les plus brefs délais.`
            );
            setValues({ name: '', email: '', subject: '', message: '', honeypot: '' });
            setTouched({ name: false, email: false, subject: false, message: false });
            setErrors({});
        } catch (err) {
            const isTimeout = err instanceof DOMException && err.name === 'AbortError';
            setSubmitState('error');
            setStatusMessage(
                isTimeout
                    ? 'Le serveur de messagerie met trop de temps à répondre. Utilisez « Envoyer via Gmail Web » ci-dessous pour transmettre immédiatement votre message déjà saisi.'
                    : 'L’envoi direct n’a pas abouti pour le moment. Vous pouvez transmettre ce message en un clic via Gmail Web ou votre client e-mail.'
            );
        } finally {
            window.clearTimeout(timeoutId);
        }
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
                                            <span>nasaire.nassaramadji.portfolio.nb-mind.com</span>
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
                                {/* Honeypot field hidden from human users & password managers */}
                                <div className="visually-hidden" aria-hidden="true">
                                    <label htmlFor="contact-trap-hp">
                                        Ne pas remplir ce champ
                                    </label>
                                    <input
                                        id="contact-trap-hp"
                                        name="_gotcha"
                                        type="text"
                                        tabIndex={-1}
                                        autoComplete="new-password"
                                        data-lpignore="true"
                                        data-1p-ignore="true"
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
                                    className={submitState === 'idle' ? 'sr-only' : ''}
                                >
                                    {submitState === 'submitting' && (
                                        <div className="rounded-2xl border border-blue-500/30 bg-blue-50 p-4 text-sm text-blue-900 dark:border-sky-400/25 dark:bg-sky-500/10 dark:text-sky-200">
                                            <div className="flex items-center gap-2.5">
                                                <Loader2
                                                    size={18}
                                                    aria-hidden="true"
                                                    className="shrink-0 animate-spin text-blue-600 dark:text-sky-400"
                                                />
                                                <p className="font-medium">{statusMessage}</p>
                                            </div>
                                        </div>
                                    )}
                                    {submitState === 'sent-api' && (
                                        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-400/25 dark:bg-emerald-500/10 dark:text-emerald-200">
                                            <div className="flex items-start gap-2.5">
                                                <CheckCircle2
                                                    size={18}
                                                    aria-hidden="true"
                                                    className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                                                />
                                                <p className="font-medium">{statusMessage}</p>
                                            </div>
                                        </div>
                                    )}

                                    {submitState === 'activation-needed' && (
                                        <div className="rounded-2xl border border-amber-500/35 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-100">
                                            <div className="flex items-start gap-2.5">
                                                <AlertCircle
                                                    size={18}
                                                    aria-hidden="true"
                                                    className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
                                                />
                                                <div className="space-y-2">
                                                    <p className="font-medium">{statusMessage}</p>
                                                    <div className="flex flex-wrap gap-2 pt-1">
                                                        <a
                                                            href={buildGmailHref()}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-sky-500 dark:text-midnight-950"
                                                        >
                                                            <span>Envoyer via Gmail Web</span>
                                                            <ExternalLink
                                                                size={13}
                                                                aria-hidden="true"
                                                            />
                                                        </a>
                                                        <a
                                                            href={buildMailtoHref()}
                                                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-amber-600/40 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 dark:bg-midnight-900 dark:text-amber-200"
                                                        >
                                                            <Mail size={13} aria-hidden="true" />
                                                            <span>Ouvrir client mail</span>
                                                        </a>
                                                    </div>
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
                                                <div className="space-y-2">
                                                    <p className="font-medium">{statusMessage}</p>
                                                    {values.message.trim().length >= 3 && (
                                                        <div className="flex flex-wrap gap-2 pt-1">
                                                            <a
                                                                href={buildGmailHref()}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-800 dark:bg-red-500 dark:text-white"
                                                            >
                                                                <span>Envoyer via Gmail Web</span>
                                                                <ExternalLink
                                                                    size={13}
                                                                    aria-hidden="true"
                                                                />
                                                            </a>
                                                            <a
                                                                href={buildMailtoHref()}
                                                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-red-600/35 bg-white px-3 py-1.5 text-xs font-semibold text-red-800 dark:bg-midnight-900 dark:text-red-200"
                                                            >
                                                                <Mail size={13} aria-hidden="true" />
                                                                <span>Ouvrir client mail</span>
                                                            </a>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                                    <button
                                        type="submit"
                                        disabled={submitState === 'submitting'}
                                        className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-blue-700 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition-all hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-sky-500 dark:text-midnight-950 dark:hover:bg-sky-400"
                                    >
                                        {submitState === 'submitting' ? (
                                            <Loader2
                                                size={17}
                                                aria-hidden="true"
                                                className="animate-spin"
                                            />
                                        ) : (
                                            <Send size={17} aria-hidden="true" />
                                        )}
                                        <span>
                                            {submitState === 'submitting'
                                                ? 'Envoi en cours...'
                                                : 'Envoyer le message'}
                                        </span>
                                    </button>

                                    <a
                                        href={buildGmailHref()}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-blue-700 dark:text-slate-300 dark:hover:text-sky-400"
                                    >
                                        <Mail size={16} aria-hidden="true" />
                                        <span>Envoyer via Gmail Web</span>
                                        <ExternalLink size={13} aria-hidden="true" />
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

