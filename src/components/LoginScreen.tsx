import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import { TranslationStrings } from '../data/translations';

interface LoginScreenProps {
  t: TranslationStrings;
  onLoginSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ t, onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      setError(false);
      onLoginSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center px-6 py-8 bg-[var(--bg-color)] text-[var(--text-primary)]">
      <div className="w-full max-w-md flex flex-col items-center">
        <header className="w-full py-4 mb-4 text-center">
          <h1 className="text-xl font-bold tracking-tight">{t.loginTitle}</h1>
        </header>

        <div className="mb-8 flex items-center justify-center text-[var(--primary-color)]">
          <Shield className="w-20 h-20 stroke-[1.75]" />
        </div>

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <div>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (error) setError(false);
              }}
              placeholder={t.loginEmail}
              aria-label={t.loginEmail}
              className="w-full px-4 py-4 bg-transparent border border-[var(--text-secondary)]/50 rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--primary-color)] transition-colors text-base"
            />
          </div>

          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(false);
              }}
              placeholder={t.loginPassword}
              aria-label={t.loginPassword}
              className="w-full px-4 py-4 bg-transparent border border-[var(--text-secondary)]/50 rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--primary-color)] transition-colors text-base"
            />
          </div>

          {error && (
            <p className="text-sm text-[var(--error-color)] text-center font-medium">
              {t.loginError}
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] py-3.5 px-6 rounded-full bg-[var(--primary-color)] text-white font-semibold text-base hover:opacity-95 active:opacity-80 transition-opacity cursor-pointer mt-2"
          >
            {t.loginBtn}
          </button>
        </form>

        <div className="my-6 text-sm text-[var(--text-secondary)] font-medium">
          {t.loginOr}
        </div>

        <button
          type="button"
          onClick={onLoginSuccess}
          className="w-full min-h-[48px] py-3.5 px-6 rounded-full bg-transparent border border-[var(--text-secondary)]/60 text-[var(--text-primary)] font-semibold text-base hover:bg-[var(--surface-color)] active:opacity-80 transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
            />
          </svg>
          <span>{t.loginGoogle}</span>
        </button>
      </div>
    </div>
  );
};
