"use client";

import React, { ButtonHTMLAttributes } from "react";

interface SecondaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isLoading?: boolean;
}

export const SecondaryButton = ({
  children,
  isLoading = false,
  className = "",
  disabled,
  ...props
}: SecondaryButtonProps) => {
  const isDisabled = disabled || isLoading;

  return (
    <button
      {...props}
      disabled={isDisabled}
      style={
        isDisabled
          ? {
              background: "#1E1E1F",
              border: "none",
              boxShadow: "none",
            }
          : {
              background:
                "linear-gradient(0deg, #1787BF, #1787BF), radial-gradient(100% 100% at 50% 0%, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 100%)",
              border: "1px solid #09273D",
              boxShadow:
                "0px 1px 0.5px 0.5px rgba(255, 255, 255, 0.44) inset, 0px 2px 2px 0px rgba(7, 29, 46, 0.06)",
            }
      }
      className={`
        px-6
        py-[10px]
        rounded-[8px]
        text-sm
        font-medium
        text-white
        transition-all
        hover:cursor-pointer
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
