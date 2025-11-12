"use client";

import { SearchResultGroup as SearchResultGroupType } from "./types";
import { SearchResultItem } from "./SearchResultItem";

interface SearchResultGroupProps {
  group: SearchResultGroupType;
}

export const SearchResultGroup = ({ group }: SearchResultGroupProps) => {
  return (
    <div className='border-b border-search-modal-border-header last:border-b-0'>
      {/* Group Title */}
      <div className='px-[16px] pt-[16px] pb-[8px]'>
        <h3 className='text-base font-normal text-search-modal-text-primary'>
          {group.title}
        </h3>
      </div>

      {/* Group Items */}
      <div className='px-[16px] pb-[16px] flex flex-col gap-2'>
        {group.items.map((item) => (
          <SearchResultItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};
