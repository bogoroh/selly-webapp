"use client";
import React from "react";
import { Check } from "lucide-react";

interface CheckboxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export const Checkbox = ({
  checked = false,
  onChange,
  disabled = false,
  className = "",
}: CheckboxProps) => {
  const handleClick = () => {
    if (!disabled && onChange) {
      onChange(!checked);
    }
  };

  return (
    <button
      type='button'
      onClick={handleClick}
      disabled={disabled}
      className={`
        w-[18px] h-[18px]
        rounded-[5px]
        py-[2px]
        flex items-center justify-center
        bg-background-table-checkbox
        border border-border-table-checkbox
        shadow-table-checkbox
        transition-all duration-200
        hover:opacity-80
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      aria-checked={checked}
      role='checkbox'
    >
      {checked && (
        <Check className='w-3 h-3 text-text-primary' strokeWidth={3} />
      )}
    </button>
  );
};
