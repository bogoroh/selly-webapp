import Image from "next/image";
import React from "react";
import { ArrowDown, ArrowUp, MoveDownLeft, MoveUpRight } from "lucide-react";
import { formatMoney } from "@/utils";
import { GrowthPill } from "./GrowthPill";

interface InfoCardProps {
  title: string;
  value: number;
  percentageChange: number;
  timePeriod: string;
  icon: React.ReactNode;
  isPositive?: boolean;
}

export const InfoCard = ({
  title,
  value,
  percentageChange,
  timePeriod,
  icon: Icon,
  isPositive = true,
}: InfoCardProps) => {
  return (
    <div className='bg-background-tertiary rounded-[10px] p-2 flex flex-col gap-2 flex-1 border border-border-card shadow-infoCard'>
      {/* top section */}
      <div className='flex justify-between items-center px-[7px]'>
        <p className='text-[16px] text-text-lightGrey'>{title}</p>
        {/* time period filter */}
        <div className='flex items-center gap-1 rounded-md px-2 py-1 bg-bg-time-filter shadow-shadow-time-filter'>
          <Image
            src='/icons/dashboard/calendar-empty.svg'
            alt='calendar'
            width={16}
            height={16}
            className='w-4 h-4'
          />
          <p className='text-xs font-medium text-text-primary'>{timePeriod}</p>
        </div>
      </div>

      {/* bottom section */}
      <div className='bg-background-light rounded-[9px] p-4 border border-border-card shadow-dashboard-card flex justify-between items-end'>
        {/* info content*/}
        <div className='flex flex-col gap-[11px]'>
          <h2 className='text-3xl font-normal text-text-primary'>
            {formatMoney(value || 0)}
          </h2>
          <GrowthPill
            percentageChange={percentageChange}
            isPositive={isPositive}
            timePeriod='vs last month'
          />
        </div>

        {/* icon box */}
        <div className='h-14 w-14 rounded-md flex items-center justify-center info-card-icon-box'>
          {Icon}
        </div>
      </div>
    </div>
  );
};
