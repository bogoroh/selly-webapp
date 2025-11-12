"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";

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

export const BillingToggleExmp = ({
  options,
  selectedValue,
  onChange,
  className = "",
}: BillingToggleProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({
    left: 0,
    width: 0,
    top: 0,
  });

  const updateIndicatorPosition = useCallback(() => {
    if (!containerRef.current) return;

    const activeIndex = options.findIndex(
      (option) => option.value === selectedValue
    );

    if (activeIndex === -1) return;

    const container = containerRef.current;
    const buttons = container.querySelectorAll("button");
    const activeButton = buttons[activeIndex];

    if (activeButton) {
      const containerRect = container.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();

      setIndicatorStyle({
        left: buttonRect.left - containerRect.left,
        width: buttonRect.width,
        top: buttonRect.top - containerRect.top,
      });
    }
  }, [selectedValue, options]);

  useEffect(() => {
    // Use requestAnimationFrame to ensure DOM is ready
    requestAnimationFrame(() => {
      updateIndicatorPosition();
    });

    // Handle window resize
    const handleResize = () => {
      updateIndicatorPosition();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [updateIndicatorPosition]);

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex p-1 rounded-[10px] border backdrop-blur-light bg-bg-billing-toggle border-border-billing-toggle ${className}`}
      role='tablist'
    >
      {/* Sliding indicator */}
      <div
        ref={indicatorRef}
        className='absolute rounded-[8px] transition-all duration-300 ease-out pointer-events-none'
        style={{
          left: `${indicatorStyle.left}px`,
          width: `${indicatorStyle.width}px`,
          top: `${indicatorStyle.top}px`,
          height: `calc(100% - 8px)`,
          backgroundImage: [
            "linear-gradient(0deg, rgba(255,255,255,0.02), rgba(255,255,255,0.02))",
            "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 100%)",
          ].join(","),
          borderRadius: "8px",
          boxShadow: "0px 4px 4px 0px rgba(0,0,0,0.25)",
        }}
      >
        {/* Gradient border ring */}
        <span
          className='pointer-events-none absolute inset-0 rounded-[8px]'
          style={{
            borderRadius: "8px",
            padding: "1px",
            background:
              "linear-gradient(180.51deg, rgba(255,255,255,0.4) 0.44%, rgba(255,255,255,0) 113.33%)",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            filter: "blur(0.5px)",
            WebkitFilter: "blur(0.5px)",
          }}
        />
        {/* Inset shadow */}
        <span
          className='pointer-events-none absolute inset-0 rounded-[8px]'
          style={{
            borderRadius: "8px",
            boxShadow: "inset 0px -4px 14px 0px rgba(255,255,255,0.1)",
          }}
        />
      </div>

      {options.map((option) => {
        const isSelected = selectedValue === option.value;
        return (
          <button
            key={option.value}
            type='button'
            onClick={() => onChange(option.value)}
            className={`relative z-10 px-4 py-[5px] text-xs font-normal leading-5 text-center transition-colors duration-200 hover:cursor-pointer ${
              isSelected ? "text-white" : "text-white/60 hover:text-white"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};
