import { ClipboardIcon } from "@/components/common/table/ClipboardIcon";
import { TableIconButton } from "@/components/common/table/TableIconButton";
import IconButton from "@/components/ui/IconButton";
import { Filter, SearchIcon } from "lucide-react";
import React from "react";

const TableHeader = ({ title = "List Order" }: { title?: string }) => {
  return (
    <div className='flex items-center justify-between'>
      {/* left */}
      <div className='flex items-center gap-3'>
        <TableIconButton icon={<ClipboardIcon className='w-4 h-4' />} />
        <h3 className='text-base font-normal text-text-primary'>{title}</h3>
      </div>

      {/* right */}
      <div className='flex items-center gap-2'>
        <IconButton className='w-[126px] !justify-start p-3'>
          <div className='flex items-center justify-start gap-[7px]'>
            <SearchIcon className='w-4 h-4 text-text-primary' />
            <p className='text-sm text-soft400'>Search</p>
          </div>
        </IconButton>
        <IconButton className='w-fit p-3'>
          <div className='flex items-center justify-start gap-[7px]'>
            <Filter className='w-4 h-4 text-text-primary' />
            <p className='text-sm text-text-primary'>Filter</p>
          </div>
        </IconButton>
      </div>
    </div>
  );
};

export default TableHeader;
