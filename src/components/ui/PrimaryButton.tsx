"use client";

import React, { ButtonHTMLAttributes } from "react";

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isLoading?: boolean;
}

export const PrimaryButton = ({
  children,
  isLoading = false,
  className = "",
  disabled,
  ...props
}: PrimaryButtonProps) => {
  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      style={{
        backgroundImage:
          "linear-gradient(0deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05)), linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.2) 330.26%)",
        outline: "1px solid #FFFFFF0F",
        outlineOffset: "-1px",
        boxShadow: "0px 4px 12px -5px rgba(0, 0, 0, 0.66)",
      }}
      className={`
        px-6
        py-[10px]
        rounded-[8px]
        text-sm
        font-normal
        text-text-primary
        transition-all
        hover:opacity-90
        active:scale-[0.98]
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${className}
      `}
    >
      {isLoading ? (
        <div className='flex items-center justify-center gap-2'>
          <svg
            className='animate-spin h-4 w-4'
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 0 24 24'
          >
            <circle
              className='opacity-25'
              cx='12'
              cy='12'
              r='10'
              stroke='currentColor'
              strokeWidth='4'
            ></circle>
            <path
              className='opacity-75'
              fill='currentColor'
              d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
            ></path>
          </svg>
          <span>{children}</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
};
