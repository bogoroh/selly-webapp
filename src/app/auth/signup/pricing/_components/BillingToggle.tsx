"use client";

import React from "react";
import Button from "@/components/ui/Button";

interface BillingToggleOption {
  label: string;
  value: string;
}

interface BillingToggleProps {
  options: BillingToggleOption[];
  selectedValue: string;
  onChange: (value: string) => void;
  className?: string;
}

const BillingToggle = ({
  options,
  selectedValue,
  onChange,
  className = "",
}: BillingToggleProps) => {
  return (
    <div
      className={`inline-flex p-1 rounded-[10px] border backdrop-blur-light bg-bg-billing-toggle border-border-billing-toggle ${className}`}
      role='tablist'
    >
      {options.map((option) => {
        const isSelected = selectedValue === option.value;
        return isSelected ? (
          <Button
            key={option.value}
            onClick={() => onChange(option.value)}
            variant='secondary'
            borderRadius={8}
            className='text-xs font-normal leading-5 !px-4 py-[5px]'
          >
            {option.label}
          </Button>
        ) : (
          <button
            key={option.value}
            type='button'
            onClick={() => onChange(option.value)}
            className='px-4 py-[5px] text-xs font-normal leading-5 text-center text-white/60 hover:text-white transition-colors duration-200'
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

export default BillingToggle;
