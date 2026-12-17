import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TranslationStrings } from '../data/translations';

interface PrivacyDialogProps {
  isOpen: boolean;
  t: TranslationStrings;
  onClose: () => void;
}

export const PrivacyDialog: React.FC<PrivacyDialogProps> = ({ isOpen, t, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-dialog-title"
    >
      <div
        className="bg-[var(--surface-color)] rounded-3xl p-6 w-full max-w-md border border-[var(--surface-border)]"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="privacy-dialog-title" className="text-xl font-bold mb-4">
          {t.privacyTitle}
        </h2>
        <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6">
          {t.privacyDesc}
        </p>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="text-[var(--primary-color)] font-bold text-base px-4 py-2 min-h-[44px] cursor-pointer hover:opacity-80"
          >
            {t.iAgree}
          </button>
        </div>
      </div>
    </div>
  );
};

interface FaqDialogProps {
  isOpen: boolean;
  t: TranslationStrings;
  onClose: () => void;
}

export const FaqDialog: React.FC<FaqDialogProps> = ({ isOpen, t, onClose }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const items = [
    { q: t.faqQ1, a: t.faqA1 },
    { q: t.faqQ2, a: t.faqA2 },
    { q: t.faqQ3, a: t.faqA3 },
    { q: t.faqQ4, a: t.faqA4 },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="faq-dialog-title"
    >
      <div
        className="bg-[var(--surface-color)] rounded-3xl p-6 w-full max-w-md border border-[var(--surface-border)] max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="faq-dialog-title" className="text-xl font-bold mb-3">
          {t.faqTitle}
        </h2>

        <div className="divide-y divide-[var(--surface-border)]">
          {items.map((item, idx) => {
            const expanded = openIndex === idx;
            return (
              <div key={idx} className="py-2">
                <button
                  type="button"
                  onClick={() => setOpenIndex(expanded ? null : idx)}
                  className="w-full flex items-center justify-between py-2.5 text-left font-semibold text-sm min-h-[44px] cursor-pointer"
                  aria-expanded={expanded}
                >
                  <span className="pr-3">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed pb-3">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex justify-end mt-4">
          <button
            type="button"
            onClick={onClose}
            className="text-[var(--primary-color)] font-bold text-base px-4 py-2 min-h-[44px] cursor-pointer hover:opacity-80"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};

interface SuccessDialogProps {
  isOpen: boolean;
  t: TranslationStrings;
  onContinue: () => void;
}

export const SuccessDialog: React.FC<SuccessDialogProps> = ({ isOpen, t, onContinue }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-dialog-title"
    >
      <div className="bg-[var(--surface-color)] rounded-3xl p-6 w-full max-w-md border border-[var(--surface-border)]">
        <h2 id="success-dialog-title" className="text-xl font-bold mb-3">
          {t.paymentVerified}
        </h2>
        <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6">
          {t.welcomePlus}
        </p>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onContinue}
            className="text-[var(--primary-color)] font-bold text-base px-4 py-2 min-h-[44px] cursor-pointer hover:opacity-80"
          >
            {t.continueBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
