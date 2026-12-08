import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface CertificateModalProps {
    imageSrc: string | null;
    onClose: () => void;
}

export function CertificateModal({ imageSrc, onClose }: CertificateModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (imageSrc) {
            if (!dialog.open) dialog.showModal();
        } else if (dialog.open) {
            dialog.close();
        }
    }, [imageSrc]);

    const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
        if (event.target === dialogRef.current) {
            onClose();
        }
    };

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="certificate-modal-title"
            onClick={handleBackdropClick}
            onClose={onClose}
            className="w-[min(94dvw,64rem)] overflow-hidden bg-white text-slate-900 dark:bg-midnight-900 dark:text-slate-100"
        >
            {imageSrc && (
                <div className="flex h-[min(90dvh,54rem)] flex-col">
                    <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
                        <h1
                            id="certificate-modal-title"
                            className="font-display text-lg font-bold text-slate-900 dark:text-white"
                        >
                            Attestation de stage — ARITeD (Evenia Anngara)
                        </h1>
                        <button
                            type="button"
                            autoFocus
                            onClick={onClose}
                            aria-label="Fermer l’attestation"
                            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-midnight-800"
                        >
                            <X size={20} aria-hidden="true" />
                        </button>
                    </div>
                    <div className="min-h-0 flex-1 overflow-auto bg-slate-100 p-4 sm:p-6 dark:bg-midnight-950">
                        <img
                            src={imageSrc}
                            alt="Attestation de stage ARITeD délivrée à NASSARAMADJI Nasaire pour le projet Evenia"
                            className="mx-auto max-h-full w-auto rounded-xl border border-slate-200 object-contain shadow-lg dark:border-slate-800"
                        />
                    </div>
                </div>
            )}
        </dialog>
    );
}

