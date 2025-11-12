import React, { useState } from "react";
import { SearchIcon } from "../../../icons";

export interface SearchInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onClick?: () => void;
  shortcut?: string;
  disabled?: boolean;
  className?: string;
  name?: string;
  id?: string;
  autoFocus?: boolean;
}
export const SearchInput = ({
  placeholder = "Search...",
  value = "",
  onChange,
  onClick,
  shortcut = "⌘ K",
  disabled = false,
  className = "",
  name,
  id,
  autoFocus = false,
}: SearchInputProps) => {
  const [searchValue, setSearchValue] = useState(value);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
    setSearchValue(e.target.value);
  };

  const handleClick = () => {
    onClick?.();
  };

  return (
    <div
      className={`relative text-search-text text-[#9CA3AF] overflow-hidden rounded-[8px] border border-search-border gap-[8px] ${className}`}
    >
      <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
        <SearchIcon size={16} className='text-sidebar-text' />
      </div>

      <input
        type='text'
        id={id}
        name={name}
        value={searchValue}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        onChange={handleChange}
        onClick={handleClick}
        className='h-[32px] w-full bg-search-background pl-10 pr-12 text-sm font-aeonik focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed placeholder:text-[#9CA3AF] cursor-pointer'
      />
      {shortcut && (
        <div className='absolute inset-y-0 right-0 pr-3 flex items-center'>
          <span className='font-aeonik tracking-[2px] text-[10px] px-[4px] py-[2px] rounded-[4px] bg-search-shortcut-bg border border-sidebar-border inline-flex items-center justify-center w-[27px] h-[16px]'>
            {shortcut}
          </span>
        </div>
      )}
    </div>
  );
};
