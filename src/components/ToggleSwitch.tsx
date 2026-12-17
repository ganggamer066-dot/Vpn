import React from 'react';

interface ToggleSwitchProps {
  id: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel: string;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  id,
  checked,
  disabled = false,
  onChange,
  ariaLabel,
}) => {
  return (
    <label
      htmlFor={id}
      className={`relative inline-flex items-center shrink-0 min-w-[50px] min-h-[44px] ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      }`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only peer"
      />
      <span className="w-[50px] h-[28px] bg-[var(--text-secondary)]/60 rounded-full peer peer-checked:bg-[var(--primary-color)] transition-colors duration-300 relative after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:w-[20px] after:h-[20px] after:bg-white after:rounded-full after:transition-transform after:duration-300 peer-checked:after:translate-x-[22px]" />
    </label>
  );
};
