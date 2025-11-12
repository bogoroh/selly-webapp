"use client";

import React, { forwardRef, InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  labelstyles?: string;
  label?: string | React.ReactNode;
  gap?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onLeftIconClick?: () => void;
  onRightIconClick?: () => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      labelstyles = "text-text-secondary",
      label,
      gap = "2px",
      error,
      leftIcon,
      rightIcon,
      onLeftIconClick,
      onRightIconClick,
      className = "",
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className={`flex flex-col gap-[${gap}] w-full`}>
        {label && (
          <label
            htmlFor={inputId}
            className={`text-xs font-normal ${labelstyles}`}
          >
            {label}
          </label>
        )}

        <div className='relative'>
          <input
            ref={ref}
            id={inputId}
            {...props}
            className={`
              w-full
              rounded-[8px]
              px-[14px]
              py-[7px]
              text-sm
              font-normal
              text-text-primary
              placeholder:text-text-tertiary
              focus:outline-none
              focus:shadow-[0px_0px_0px_2px_rgba(138,217,255,0.3)]
              transition-all
              ${leftIcon ? "pl-10" : ""}
              ${rightIcon ? "pr-10" : ""}
              ${error ? "!shadow-[0px_0px_0px_1px_#ef4444]" : ""}
              ${className}
            `}
            style={{
              backgroundColor: "var(--background-modal-input)",
              boxShadow: "var(--shadow-modal-input)",
            }}
          />

          {leftIcon && (
            <div
              className={`absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center ${
                onLeftIconClick ? "cursor-pointer" : ""
              }`}
              onClick={onLeftIconClick}
            >
              {leftIcon}
            </div>
          )}

          {rightIcon && (
            <div
              className={`absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center ${
                onRightIconClick ? "cursor-pointer" : ""
              }`}
              onClick={onRightIconClick}
            >
              {rightIcon}
            </div>
          )}
        </div>

        {error && <p className='text-xs text-red-500 mt-1'>{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
