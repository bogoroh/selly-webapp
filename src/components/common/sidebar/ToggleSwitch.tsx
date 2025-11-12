import React from 'react';

export interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  disabled = false,
  className = '',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'w-8 h-[18px]',
    md: 'w-10 h-5',
    lg: 'w-12 h-6',
  };

  const thumbSizeClasses = {
    sm: 'w-[14px] h-[14px]',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const thumbPositionClasses = {
    sm: checked ? 'translate-x-[14px]' : 'translate-x-0.5',
    md: checked ? 'translate-x-5' : 'translate-x-0.5',
    lg: checked ? 'translate-x-6' : 'translate-x-0.5',
  };

  // Custom styling for sm size to match specifications
  if (size === 'sm') {
    return (
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`
          relative inline-flex items-center rounded-full transition-colors focus:outline-none w-8 h-[18px] p-0.5
          shadow-[inset_0px_3.02px_4.02px_0px_#0F0F1012] dark:shadow-[inset_0px_3.02px_4.02px_0px_#0F0F1091] border 
        ${
          checked
            ? 'bg-[#375DFB] dark:bg-[#1787BF] !border-[#00000017] !shadow-[inset_0px_3.02px_4.02px_0px_#0F0F1033] '
            : 'bg-[#E2E4E9] dark:bg-[#FFFFFF29] border-[#00000008] dark:border-[#00000017]'
        }
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          ${className}
        `}
        style={{
          width: '32px',
          height: '18px',
          borderRadius: '100.56px',
          padding: '2px',
          opacity: 1,
        }}
      >
        <span
          className="inline-block rounded-full shadow transform transition-transform duration-200 ease-in-out w-[14px] h-[14px]"
          style={{
            transform: checked ? 'translateX(12px)' : 'translateX(0px)',
            backgroundColor: checked ? '#FFFFFF' : '#FFFFFFB2',
          }}
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`
        relative inline-flex items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
        ${sizeClasses[size]}
        shadow-[inset_0px_3.02px_4.02px_0px_#0F0F1012] dark:shadow-[inset_0px_3.02px_4.02px_0px_#0F0F1091] border 
        ${
          checked
            ? 'bg-[#375DFB] dark:bg-[#1787BF] '
            : 'bg-[#E2E4E9] dark:bg-[#FFFFFF29] border-[#00000008] dark:border-[#00000017]'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
    >
      <span
        className={`
          inline-block rounded-full bg-white shadow transform transition-transform duration-200 ease-in-out
          ${thumbSizeClasses[size]}
          ${thumbPositionClasses[size]}
        `}
      />
    </button>
  );
};
