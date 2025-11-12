"use client";

import Image from "next/image";
import { SearchResultItem as SearchResultItemType } from "./types";
import { PackageIcon, ArrowUpRightIcon } from "@/icons";
import { StatusBadge } from "@/components/common/StatusBadge";

interface SearchResultItemProps {
  item: SearchResultItemType;
}

export const SearchResultItem = ({ item }: SearchResultItemProps) => {
  const handleClick = () => {
    // Handle navigation based on item type
    console.log("Navigate to:", item.type, item.id);
  };

  return (
    <button
      onClick={handleClick}
      className='w-full flex items-center gap-3 p-3 rounded-lg hover:bg-search-modal-hover transition-colors group'
    >
      {/* Icon/Image */}
      <div className='flex-shrink-0'>
        {item.image ? (
          <div className='w-10 h-10 rounded-lg overflow-hidden bg-surface'>
            <Image
              src={item.image}
              alt={item.title}
              width={40}
              height={40}
              className='w-full h-full object-cover'
            />
          </div>
        ) : item.icon ? (
          <div className='search-item-icon-container flex items-center justify-center'>
            {item.icon}
          </div>
        ) : (
          <div className='search-item-icon-container flex items-center justify-center'>
            <PackageIcon size={20} className='text-search-item-icon-color' />
          </div>
        )}
      </div>

      {/* Content */}
      <div className='flex-1 min-w-0 text-left'>
        <h4 className='text-sm font-normal text-search-modal-text-primary truncate'>
          {item.title}
        </h4>
        <div className='flex items-center gap-2 mt-0.5'>
          <span className='text-xs font-normal text-search-modal-text-secondary'>
            {item.subtitle}
          </span>
          {item.time && (
            <>
              {/* dot */}
              <span className='w-1 h-1 rounded-full bg-[#D9D9D9]'></span>
              <span className='text-xs font-normal text-search-modal-text-secondary'>
                {item.time}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Status Badge for sales, Arrow for listings, or Shortcut for suggestions */}
      <div className='flex-shrink-0 flex items-center gap-2'>
        {item.type === "sale" && item.status && (
          <StatusBadge status={item.status} type='order' />
        )}
        {item.type === "listing" && !item.shortcut && (
          <ArrowUpRightIcon
            size={10}
            className='text-search-modal-text-secondary'
          />
        )}
        {item.shortcut && (
          <div className='flex items-center gap-0.5 px-1 py-1 rounded border w-fit h-4 bg-gray-100/8 border-gray-200/5'>
            <span className='text-xs font-mono text-gray-400'>
              {item.shortcut}
            </span>
          </div>
        )}
      </div>
    </button>
  );
};
