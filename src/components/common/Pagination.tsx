"use client";
import React from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { ActionButton } from "./table/ActionButton";

interface PaginationProps {
  currentPage?: number;
  totalPages?: number;
  itemsPerPage?: number;
  totalItems?: number;
  onPageChange?: (page: number) => void;
  onItemsPerPageChange?: (items: number) => void;
}

export const Pagination = ({
  currentPage = 1,
  totalPages = 10,
  itemsPerPage = 10,
  totalItems = 50,
  onPageChange,
  onItemsPerPageChange,
}: PaginationProps) => {
  const [activePage, setActivePage] = React.useState(currentPage);

  const handlePageChange = (page: number) => {
    setActivePage(page);
    onPageChange?.(page);
  };

  const handlePrevious = () => {
    if (activePage > 1) {
      handlePageChange(activePage - 1);
    }
  };

  const handleNext = () => {
    if (activePage < totalPages) {
      handlePageChange(activePage + 1);
    }
  };

  const startItem = (activePage - 1) * itemsPerPage + 1;
  const endItem = Math.min(activePage * itemsPerPage, totalItems);

  return (
    <div className='flex items-center justify-between mt-6'>
      {/* Left side - Show entries dropdown */}
      <div className='flex items-center gap-4'>
        <button
          onClick={() => onItemsPerPageChange?.(itemsPerPage)}
          className='bg-background-action-button shadow-action-button rounded-[6px] h-8 w-fit px-3 flex items-center justify-center gap-1 hover:opacity-90 active:scale-95 transition-all duration-200'
        >
          <span className='text-sm text-text-primary'>Show {itemsPerPage}</span>
          <ChevronDown className='w-3 h-3 text-text-primary' />
        </button>
        <span className='text-sm text-text-secondary'>
          Showing {startItem} to {endItem} of {totalItems} entries
        </span>
      </div>

      {/* Right side - Page navigation */}
      <div className='flex items-center gap-6'>
        {/* Previous button */}
        <ActionButton onClick={handlePrevious} width='w-8' height='h-8'>
          <ChevronLeft className='w-[14px] h-[14px] text-soft400' />
        </ActionButton>

        {/* Page numbers */}
        <div className='flex items-center gap-6'>
          {/* Page 1 */}
          {activePage === 1 ? (
            <ActionButton width='w-8' height='h-8'>
              <span className='text-sm text-text-primary'>1</span>
            </ActionButton>
          ) : (
            <span
              className='text-sm text-moderateGrey cursor-pointer hover:text-text-primary transition-colors'
              onClick={() => handlePageChange(1)}
            >
              1
            </span>
          )}

          {/* Page 2 */}
          {activePage === 2 ? (
            <ActionButton width='w-8' height='h-8'>
              <span className='text-sm text-text-primary'>2</span>
            </ActionButton>
          ) : (
            <span
              className='text-sm text-moderateGrey cursor-pointer hover:text-text-primary transition-colors'
              onClick={() => handlePageChange(2)}
            >
              2
            </span>
          )}

          {/* Page 3 */}
          {activePage === 3 ? (
            <ActionButton width='w-8' height='h-8'>
              <span className='text-sm text-text-primary'>3</span>
            </ActionButton>
          ) : (
            <span
              className='text-sm text-moderateGrey cursor-pointer hover:text-text-primary transition-colors'
              onClick={() => handlePageChange(3)}
            >
              3
            </span>
          )}

          {/* Ellipsis */}
          <span className='text-sm text-moderateGrey'>...</span>

          {/* Last page */}
          {activePage === totalPages ? (
            <ActionButton width='w-8' height='h-8'>
              <span className='text-sm text-text-primary'>{totalPages}</span>
            </ActionButton>
          ) : (
            <span
              className='text-sm text-moderateGrey cursor-pointer hover:text-text-primary transition-colors'
              onClick={() => handlePageChange(totalPages)}
            >
              {totalPages}
            </span>
          )}
        </div>

        {/* Next button */}
        <ActionButton onClick={handleNext} width='w-8' height='h-8'>
          <ChevronRight className='w-[14px] h-[14px] text-soft400' />
        </ActionButton>
      </div>
    </div>
  );
};

export default Pagination;
