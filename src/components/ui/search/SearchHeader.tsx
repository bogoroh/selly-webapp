"use client";

import { SearchIcon, CloseIcon } from "@/icons";

interface SearchHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onClose: () => void;
}

export const SearchHeader = ({
  searchQuery,
  onSearchChange,
  onClose,
}: SearchHeaderProps) => {
  return (
    <div className='px-[24px] py-[16px] border-b border-search-modal-border-header'>
      <div className='flex items-center gap-3'>
        {/* Search Icon */}
        <SearchIcon
          size={20}
          className='text-search-modal-text-secondary flex-shrink-0'
        />

        {/* Search Input */}
        <input
          type='text'
          placeholder='Search anything here'
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className='flex-1 bg-transparent border-none outline-none text-base font-normal text-search-modal-text-primary placeholder:text-search-modal-text-secondary'
          autoFocus
        />

        {/* Close Button */}
        <button
          onClick={onClose}
          className='flex items-center justify-center w-8 h-8 rounded-lg hover:bg-surface transition-colors focus:outline-none'
          aria-label='Close'
        >
          <CloseIcon size={10} className='text-search-modal-text-secondary' />
        </button>
      </div>
    </div>
  );
};
