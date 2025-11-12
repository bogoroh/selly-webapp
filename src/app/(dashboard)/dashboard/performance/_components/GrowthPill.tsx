import { ArrowDown, ArrowUp } from "lucide-react";
import React from "react";

type GrowthPillProps = {
  percentageChange: number;
  isPositive: boolean;
  timePeriod?: string;
};

export const GrowthPill = ({
  percentageChange,
  isPositive,
  timePeriod,
}: GrowthPillProps) => {
  return (
    <div className='flex items-center gap-1'>
      <div
        className={`text-xs font-normal bg-growth-pill p-[2px] rounded-sm border border-border-growth-pill ${
          isPositive ? "text-text-primary" : "text-text-primary"
        }`}
      >
        <div className='flex items-center gap-1'>
          {isPositive ? (
            <ArrowUp className='text-text-primary w-3 h-3' />
          ) : (
            <ArrowDown className='text-text-primary w-3 h-3' />
          )}{" "}
          {percentageChange}%
        </div>
      </div>
      {timePeriod && (
        <p className='text-xs text-soft400 font-normal'>{timePeriod}</p>
      )}
    </div>
  );
};
