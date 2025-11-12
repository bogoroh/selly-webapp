import { formatMoney } from "@/utils";
import { ArrowDown, ArrowUp } from "lucide-react";
import Image from "next/image";
import React from "react";

type MarketplaceActivityCardProps = {
  marketName: string;
  value: number;
  percentageChange: number;
  isPositive: boolean;
  isLast?: boolean;
};

const MarketplaceActivityCard = ({
  marketName,
  value,
  percentageChange,
  isPositive,
  isLast = false,
}: MarketplaceActivityCardProps) => {
  return (
    <div
      className={`flex items-center justify-between pb-5 ${
        !isLast
          ? "border-b border-dashed border-border-marketplace-activity-card"
          : ""
      }`}
    >
      <div className='flex items-center gap-2'>
        <Image
          src={`/icons/marketplace/${marketName.toLowerCase()}.svg`}
          alt='marketplace activity'
          width={32}
          height={32}
        />
        <div className='flex flex-col gap-1/2'>
          <h3 className='text-sm font-normal text-text-primary'>
            {marketName}
          </h3>
          <div className='flex items-center gap-1'>
            {/* percentage change */}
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
            <p className='text-xs font-normal text-[#767676]'>vs last year</p>
          </div>
        </div>
      </div>
      <p className='text-base font-normal text-text-primary'>
        {formatMoney(value || 0)}
      </p>
    </div>
  );
};

export default MarketplaceActivityCard;
