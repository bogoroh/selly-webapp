import Image from "next/image";
import React from "react";
import { ArrowDownRightIcon, ArrowUpRightIcon } from "@/icons";

interface InfoCardProps {
  title: string;
  value: number;
  percentageChange: number;
  timePeriod: string;
  icon: React.ReactNode;
  isPositive?: boolean;
}

const InfoCard = ({
  title,
  value,
  percentageChange,
  timePeriod,
  icon,
  isPositive = true,
}: InfoCardProps) => {
  return (
    <div className='bg-background-tertiary rounded-[10px] p-2 flex flex-col gap-2 w-[269px] border border-border-card shadow-infoCard'>
      {/* top section */}
      <div className='flex justify-between items-center px-[7px]'>
        <p className='text-sm text-text-lightGrey'>{title}</p>
        {/* time period filter */}
        <div className='flex items-center gap-1 rounded-md px-2 py-1 bg-bg-time-filter shadow-shadow-time-filter'>
          <Image
            src='/icons/dashboard/calendar-empty.svg'
            alt='calendar'
            width={16}
            height={16}
            className='w-4 h-4'
          />
          <p className='text-xs font-normal text-text-primary'>{timePeriod}</p>
        </div>
      </div>

      {/* bottom section */}
      <div className='bg-background-light rounded-[9px] p-4 border border-border-card shadow-dashboard-card flex justify-between items-center'>
        {/* info content*/}
        <div className='flex flex-col gap-[11px]'>
          <h2 className='text-2xl font-normal text-text-primary'>{value}</h2>
          <div className='flex items-center gap-1'>
            <div
              className={`text-sm font-normal ${
                isPositive ? "text-text-success" : "text-text-error"
              }`}
            >
              <div className='flex items-center gap-1'>
                {isPositive ? (
                  <ArrowUpRightIcon className='text-text-success w-2 h-2' />
                ) : (
                  <ArrowDownRightIcon className='text-text-error w-2 h-2' />
                )}{" "}
                {percentageChange}%
              </div>
            </div>
            <p className='text-sm text-soft400 font-normal'>since last month</p>
          </div>
        </div>

        {/* icon box */}
        <div className='h-8 w-8 rounded-md flex items-center justify-center info-card-icon-box'>
          <div className='flex items-center justify-center w-full h-full'>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoCard;
