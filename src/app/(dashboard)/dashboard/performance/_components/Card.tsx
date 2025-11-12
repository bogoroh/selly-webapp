import IconButton from "@/components/ui/IconButton";
import { CalendarIcon, RefreshIcon } from "@/icons";
import { ChevronDown } from "lucide-react";
import React from "react";

type PerformancePageCardProps = {
  title: string;
  refreshButton?: boolean;
  timePeriodButton?: boolean;
  dropdownButton?: boolean;
  children: React.ReactNode;
  buttonText?: string;
  description?: string;
};

export const PerformancePageCard = ({
  title,
  children,
  buttonText,
  refreshButton,
  timePeriodButton,
  dropdownButton,
  description,
}: PerformancePageCardProps) => {
  return (
    <div className='bg-bg-performance-card border border-border-performance-card shadow-shadow-performance-card rounded-2xl p-6 h-full flex flex-col'>
      <div className='flex justify-between items-center pb-6'>
        <div>
          <h2 className='text-base font-normal text-text-primary'>{title}</h2>
          <p className='text-xs text-text-secondary-performance'>
            {description}
          </p>
        </div>

        <div className='flex items-center gap-3'>
          {/* refresh button */}
          {refreshButton && <RefreshIcon size={16} color='#767676' />}
          {/* time period button */}
          {timePeriodButton && (
            <IconButton className='!w-fit !h-fit !p-1 !text-sm !text-text-disabled300 flex items-center gap-[5px] !px-2'>
              <CalendarIcon size={16} color='#CDD0D5' />
              <p className='text-xs text-text-disabled300'>1M</p>
            </IconButton>
          )}

          {/* dropdown button */}
          {dropdownButton && (
            <IconButton className='!w-fit !h-fit !p-1 !text-sm !text-text-disabled300 flex items-center gap-[5px] !px-2'>
              <p className='text-xs text-text-disabled300'>Sales</p>
              <ChevronDown size={16} color='#CDD0D5' />
            </IconButton>
          )}
          {/* button text */}
          {buttonText && (
            // <div className='flex items-center gap-1 rounded-md px-2 py-1 bg-bg-time-filter shadow-shadow-time-filter'>
            //   <div className='w-full flex items-center gap-[5px]'>
            //     <p className='text-xs text-text-disabled300'>{buttonText}</p>
            //   </div>
            // </div>
            <IconButton className='!w-fit !h-fit !p-1 !text-xs !text-text-disabled300 !px-2'>
              {buttonText}
            </IconButton>
          )}
        </div>
      </div>
      <div className='flex-1 flex flex-col'>{children}</div>
    </div>
  );
};
