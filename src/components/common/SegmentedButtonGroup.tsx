import React, { useRef, useEffect, useState, useCallback } from "react";

type SegmentedButtonOption<T extends string> = {
  value: T;
  label: string;
};

type SegmentedButtonGroupProps<T extends string> = {
  options: SegmentedButtonOption<T>[] | readonly T[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  activeClassName?: string;
  inactiveClassName?: string;
};

export const SegmentedButtonGroup = <T extends string>({
  options,
  value,
  onChange,
  className = "",
  activeClassName = "!text-white",
  inactiveClassName = "text-[#6B7280] hover:text-white/70",
}: SegmentedButtonGroupProps<T>) => {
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
      (option) => (typeof option === "string" ? option : option.value) === value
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
  }, [value, options]);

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
      className={`relative flex items-center gap-1 p-[3px] rounded-[12px] bg-bg-segmented-button-group ${className}`}
    >
      {/* Sliding indicator */}
      <div
        ref={indicatorRef}
        className='absolute rounded-[10px] segmented-button-active transition-all duration-300 ease-out'
        style={{
          left: `${indicatorStyle.left}px`,
          width: `${indicatorStyle.width}px`,
          top: `${indicatorStyle.top}px`,
          height: `calc(100% - 6px)`,
        }}
      />

      {options.map((option) => {
        const optionValue = typeof option === "string" ? option : option.value;
        const label = typeof option === "string" ? option : option.label;
        const isActive = value === optionValue;

        return (
          <button
            key={optionValue}
            onClick={() => onChange(optionValue)}
            className={`relative z-10 flex-1 px-[14px] py-2 rounded-[10px] text-sm font-medium capitalize transition-colors duration-200 hover:cursor-pointer ${
              isActive ? activeClassName : inactiveClassName
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};

export default SegmentedButtonGroup;
