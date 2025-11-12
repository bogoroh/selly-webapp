import Image from "next/image";
import React from "react";
import {
  ArrowDownIcon,
  EllipsisVertical,
  MoveDownLeft,
  MoveUpRight,
} from "lucide-react";
import IconButton from "@/components/ui/IconButton";
import { ArrowUpIcon, ArrowUpRightIcon } from "@/icons";
import { ArrowDownRightIcon } from "@/icons/ArrowDownRightIcon";

interface InfoCardProps {
  title: string;
  value: number;
  percentageChange: number;
  icon: React.ReactNode;
  isPositive?: boolean;
  isCurrency?: boolean;
}

const InfoCard = ({
  title,
  value,
  percentageChange,
  icon,
  isPositive = true,
  isCurrency = false,
}: InfoCardProps) => {
  const formatValue = (val: number) => {
    if (isCurrency) {
      return `$${val.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    }
    return val.toLocaleString("en-US");
  };
  return (
    <div className='bg-background-tertiary rounded-[10px] p-2 flex flex-col gap-2 w-[269px] border-border-card border shadow-shadow-infoCard'>
      {/* top section */}
      <div className='flex justify-between items-center px-[7px]'>
        <p className='text-sm text-text-lightGrey'>{title}</p>
        {/* time period filter */}
        <div className='flex items-center gap-1 bg-time-filter shadow-time-filter rounded-md p-1'></div>

        <div className='w-6 h-6 rounded-[5px] shadow-shadow-ellipse bg-white/10 flex items-center justify-center'>
          <EllipsisVertical className='w-4 h-4 text-soft400' />
        </div>
      </div>

      {/* bottom section */}
      <div className='bg-background-light rounded-[9px] p-4 border border-border-card shadow-dashboard-card flex justify-between items-end'>
        {/* info content*/}
        <div className='flex flex-col gap-[11px]'>
          <h2 className='text-2xl font-normal text-text-primary'>
            {formatValue(value)}
          </h2>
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
