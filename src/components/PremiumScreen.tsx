import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Crown, Loader2 } from 'lucide-react';
import { TranslationStrings } from '../data/translations';
import { SuccessDialog } from './Dialogs';

interface PremiumScreenProps {
  t: TranslationStrings;
  onBack: () => void;
  onUpgrade: () => void;
}

export const PremiumScreen: React.FC<PremiumScreenProps> = ({
  t,
  onBack,
  onUpgrade,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<1 | 2>(1);
  const [transactionId, setTransactionId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const handleVerify = () => {
    if (!transactionId.trim() || isVerifying) return;
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setShowSuccessDialog(true);
    }, 2000);
  };

  const features = [t.feat1, t.feat2, t.feat3, t.feat4];

  return (
    <div className="min-h-screen w-full bg-[var(--bg-color)] text-[var(--text-primary)] flex flex-col">
      <header className="sticky top-0 z-20 flex items-center justify-between px-5 py-3 bg-[var(--bg-color)] border-b border-[var(--surface-border)]">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-[var(--surface-color)] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold">{t.premiumTitle}</h1>
        <div className="w-[44px]" />
      </header>

      <main className="flex-1 w-full max-w-xl mx-auto px-6 py-8 flex flex-col items-center">
        <Crown className="w-20 h-20 text-[var(--secondary-color)] mb-4" />
        <h2 className="text-3xl font-bold mb-2 text-center">{t.upgradePlus}</h2>
        <p className="text-[var(--text-secondary)] text-base mb-6 text-center">
          {t.upgradeDesc}
        </p>

        <div className="w-full space-y-3 mb-8">
          {features.map((feat, idx) => (
            <div key={idx} className="flex items-center gap-3 text-[15px]">
              <CheckCircle2 className="w-5 h-5 text-[var(--secondary-color)] shrink-0" />
              <span>{feat}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 w-full mb-6">
          <button
            type="button"
            onClick={() => setSelectedPlan(1)}
            className={`rounded-2xl p-4 text-center border-2 transition-colors cursor-pointer ${
              selectedPlan === 1
                ? 'bg-[var(--primary-transparent)] border-[var(--primary-color)]'
                : 'bg-[var(--surface-color)] border-transparent'
            }`}
          >
            <div className="font-bold text-base">{t.month1}</div>
            <div className="text-2xl font-bold text-[var(--primary-color)] mt-2 tabular-nums">
              ₹49
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedPlan(2)}
            className={`rounded-2xl p-4 text-center border-2 transition-colors cursor-pointer ${
              selectedPlan === 2
                ? 'bg-[var(--primary-transparent)] border-[var(--primary-color)]'
                : 'bg-[var(--surface-color)] border-transparent'
            }`}
          >
            <div className="font-bold text-base">{t.year1}</div>
            <div className="text-2xl font-bold text-[var(--primary-color)] mt-2 tabular-nums">
              ₹299
            </div>
            <div className="text-xs font-medium text-[var(--secondary-color)] mt-1">
              {t.save49}
            </div>
          </button>
        </div>

        <div className="w-full bg-[var(--surface-color)] rounded-3xl p-5 text-center border border-[var(--surface-border)] mb-6">
          <div className="font-bold mb-2">{t.payUpi}</div>
          <div className="text-base font-bold break-all select-all font-mono">
            amresh923417das1674-1@okhdfcbank
          </div>
        </div>

        <div className="w-full mb-5">
          <input
            type="text"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
            placeholder={t.utrPlaceholder}
            aria-label={t.utrPlaceholder}
            className="w-full px-4 py-4 bg-transparent border border-[var(--text-secondary)]/50 rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--primary-color)] text-base"
          />
        </div>

        <button
          type="button"
          onClick={handleVerify}
          disabled={!transactionId.trim() || isVerifying}
          className="w-full min-h-[48px] py-3.5 px-6 rounded-full bg-[var(--primary-color)] text-white font-semibold text-base disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer transition-opacity"
        >
          {isVerifying ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <span>{t.verifyBtn}</span>
          )}
        </button>
      </main>

      <SuccessDialog
        isOpen={showSuccessDialog}
        t={t}
        onContinue={() => {
          setShowSuccessDialog(false);
          onUpgrade();
        }}
      />
    </div>
  );
};
