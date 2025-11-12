"use client";

import React, { forwardRef, TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  labelstyles?: string;
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      labelstyles = "text-text-secondary",
      label,
      error,
      className = "",
      id,
      ...props
    },
    ref
  ) => {
    const textareaId =
      id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className='flex flex-col gap-[2px] w-full'>
        {label && (
          <label
            htmlFor={textareaId}
            className={`text-xs font-normal ${labelstyles}`}
          >
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          {...props}
          className={`
            w-full
            rounded-lg
            px-[14px]
            py-[7px]
            text-sm
            font-normal
            text-text-primary
            placeholder:text-text-tertiary
            focus:outline-none
            focus:shadow-[0px_0px_0px_2px_rgba(138,217,255,0.3)]
            transition-all
            resize-none
            ${error ? "!shadow-[0px_0px_0px_1px_#ef4444]" : ""}
            ${className}
          `}
          style={{
            backgroundColor: "var(--background-modal-input)",
            boxShadow: "var(--shadow-modal-input)",
          }}
        />

        {error && <p className='text-xs text-red-500 mt-1'>{error}</p>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
