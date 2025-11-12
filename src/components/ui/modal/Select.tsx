"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Search } from "lucide-react";
import { StatusBadge } from "../../common/StatusBadge";

interface SelectOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface SelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

export const Select = ({
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  error,
  disabled = false,
}: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const selectRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // Filter options based on search term
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className='flex flex-col gap-[2px] w-full' ref={selectRef}>
      {label && (
        <label className='text-xs font-normal text-text-primary'>{label}</label>
      )}

      <div className='relative'>
        <button
          type='button'
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={`
            w-full
            rounded-lg
            px-[14px]
            py-[7px]
            text-sm
            font-normal
            text-text-primary
            focus:outline-none
            focus:shadow-[0px_0px_0px_2px_rgba(138,217,255,0.3)]
            transition-all
            flex
            items-center
            justify-between
            ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
            ${error ? "!shadow-[0px_0px_0px_1px_#ef4444]" : ""}
          `}
          style={{
            backgroundColor: "var(--background-modal-input)",
            boxShadow: "var(--shadow-modal-input)",
          }}
        >
          <div className='flex items-center gap-2'>
            {label === "Status" ? (
              selectedOption ? (
                <StatusBadge status={selectedOption.label} type='order' />
              ) : (
                <span className='text-text-tertiary'>{placeholder}</span>
              )
            ) : (
              <>
                {selectedOption?.icon && selectedOption.icon}
                <span className={selectedOption ? "" : "text-text-tertiary"}>
                  {selectedOption?.label || placeholder}
                </span>
              </>
            )}
          </div>
          <ChevronDown
            className={`w-4 h-4 text-text-secondary transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div
            className='shadow-shadow-status-dropdown absolute top-full left-0 right-0 mt-2 z-[9999] max-h-60 overflow-y-auto custom-scrollbar rounded-lg flex flex-col p-0 border border-white/5'
            style={{
              background: "var(--background-status-dropdown)",
            }}
          >
            {/* Dropdown Label */}
            {label && (
              <div className='px-4 py-2'>
                <span className='text-xs font-normal text-text-secondary-dashborad'>
                  {label}
                </span>
              </div>
            )}

            <div className='py-1'>
              {filteredOptions.map((option) => (
                <button
                  key={option.value}
                  type='button'
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                    setSearchTerm("");
                  }}
                  className='w-full flex items-center gap-2.5 px-4 py-3 hover:bg-white/5 transition-colors text-left cursor-pointer'
                >
                  {label === "Status" ? (
                    <StatusBadge status={option.label} type='order' />
                  ) : (
                    <>
                      {option.icon && option.icon}
                      <span className='text-sm text-text-primary'>
                        {option.label}
                      </span>
                    </>
                  )}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className='mt-2'>
              <div className='relative'>
                <input
                  type='text'
                  placeholder='Type here'
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className='w-full pl-3 pr-10 py-2 text-sm bg-transparent rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-white/20'
                />
                <Search className='absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white' />
              </div>
            </div>
          </div>
        )}
      </div>

      {error && <p className='text-xs text-red-500 mt-1'>{error}</p>}
    </div>
  );
};
