import React from "react";
import { InfoCard } from "./_components/InfoCard";
import { ChartBar, ChevronDown } from "lucide-react";
import {
  CalendarIcon,
  CoinsIcon,
  LegacyCalculatorIcon,
  PriceTagIcon,
  RefreshIcon,
} from "@/icons";
import IconButton from "@/components/ui/IconButton";
import Header from "../_components/Header";
import { PerformancePageCard } from "./_components/Card";
import MarketplaceActivityCard from "./_components/MarketplaceActivityCard";
import SalesPerformanceChart from "./_components/SalesPerformanceChart";
import RevenueGoalsChart from "./_components/RevenueGoalsChart";
import TimeSavedChart from "./_components/TimeSavedChart";
import { ActivityHeatmap } from "./_components/ActivityHeatmap";
import { GrowthPill } from "./_components/GrowthPill";

const marketplaceActivityData = [
  {
    marketName: "Ebay",
    value: 22129.72,
    percentageChange: 1.1,
    isPositive: true,
  },
  {
    marketName: "Goat",
    value: 13819.31,
    percentageChange: 1.1,
    isPositive: true,
  },
  {
    marketName: "Mercari",
    value: 8891.43,
    percentageChange: 1.1,
    isPositive: true,
  },
  {
    marketName: "Facebook",
    value: 38490.1,
    percentageChange: 1.1,
    isPositive: true,
  },
];

const PerformancePage = () => {
  return (
    <div className=''>
      <Header
        title='Performance'
        description='Track your performance and metrices.'
        actionButton={false}
      />
      {/* info cards */}
      <div className='flex gap-4 mb-6'>
        <InfoCard
          title='Sales'
          value={36456.66}
          percentageChange={2.6}
          timePeriod='1M'
          icon={<PriceTagIcon className='text-text-primary' />}
        />
        <InfoCard
          title='Expenses'
          value={5655.21}
          percentageChange={1.1}
          timePeriod='1M'
          icon={
            <LegacyCalculatorIcon size={24} className='text-text-primary' />
          }
        />
        <InfoCard
          title='Profit'
          value={30801.5}
          percentageChange={2.6}
          timePeriod='1M'
          isPositive={false}
          icon={<CoinsIcon size={24} className='text-text-primary' />}
        />
      </div>

      {/* Middle row - Sales Performance and Marketplace Activity */}
      <div className='grid grid-cols-3 gap-4 mb-6'>
        {/* Sales Performance - Left side (takes width of 2 InfoCards) */}
        <div className='col-span-2'>
          <PerformancePageCard
            title='Sales Performance'
            refreshButton={true}
            timePeriodButton={true}
            dropdownButton={true}
            // buttonText='Sales'
          >
            <SalesPerformanceChart />
          </PerformancePageCard>
        </div>

        {/* Marketplace Activity - Right side (takes width of 1 InfoCard) */}
        <div className='col-span-1'>
          <PerformancePageCard
            title='Marketplace Activity'
            timePeriodButton={true}
            // buttonText='12M'
          >
            <div className='flex flex-col gap-3'>
              {marketplaceActivityData.map((item, index) => (
                <MarketplaceActivityCard
                  key={item.marketName}
                  {...item}
                  isLast={index === marketplaceActivityData.length - 1}
                />
              ))}
            </div>
          </PerformancePageCard>
        </div>
      </div>

      {/* Bottom row - Three cards */}
      <div className='grid grid-cols-3 gap-4'>
        {/* Revenue Goals */}
        <div className='flex flex-col'>
          <PerformancePageCard
            title='Revenue Goals'
            description='Data from Jan 1 - 31 2025'
            refreshButton={false}
            timePeriodButton={false}
            dropdownButton={false}
            buttonText='Set Goal'
          >
            <RevenueGoalsChart />
            <div className='flex justify-center mt-[-22px]'>
              <div
                className='text-xs text-center font-normal text-text-primary rounded-[6px] px-4 py-3'
                style={{
                  background: "var(--background-gradient-goals-tab)",
                }}
              >
                Your revenue is about 95% close to revenue goal
              </div>
            </div>
          </PerformancePageCard>
        </div>

        {/* Time Saved */}
        <div className='flex flex-col'>
          <PerformancePageCard
            title='Time Saved'
            description='Data from Jan 1 - 31 2025'
            refreshButton={false}
            timePeriodButton={false}
            dropdownButton={false}
            buttonText='View Report'
          >
            <TimeSavedChart />
          </PerformancePageCard>
        </div>

        {/* Shipping */}
        <div className='flex flex-col'>
          <PerformancePageCard
            title='Shipping'
            description='Data from Jan 1 - 31 2025'
            refreshButton={false}
            timePeriodButton={false}
            dropdownButton={false}
            buttonText='View Report'
          >
            <div className='flex flex-col gap-6 mt-4'>
              <div className='flex items-center justify-between'>
                {/* left section */}
                <div className='flex flex-col gap-[4px]'>
                  <p className='text-xs font-normal text-text-secondary-performance'>
                    Total Shipments
                  </p>
                  <p className='text-base font-normal text-text-primary'>
                    124 Total
                  </p>
                </div>
                {/* right section */}
                <div className='flex flex-col gap-[4px]'>
                  <p className='text-xs font-normal text-text-secondary-performance'>
                    Current Streak
                  </p>
                  <div className='flex items-center gap-[10px]'>
                    <p className='text-base font-normal text-text-primary'>
                      4 Days
                    </p>
                    <GrowthPill percentageChange={2} isPositive={true} />
                  </div>
                </div>
              </div>
              <ActivityHeatmap />
              {/* legend */}
              <div className='flex items-center justify-center gap-[5px] px-4 py-3'>
                <p className='text-xs font-normal text-text-secondary-performance'>
                  Less
                </p>
                <div className='w-[22px] h-[22px] rounded-[6px] bg-bg-heatmap-low' />
                <div className='w-[22px] h-[22px] rounded-[6px] bg-bg-heatmap-medium' />
                <div className='w-[22px] h-[22px] rounded-[6px] bg-bg-heatmap-high' />
                <div className='w-[22px] h-[22px] rounded-[6px] bg-bg-heatmap-very-high' />

                <p className='text-xs font-normal text-text-secondary-performance'>
                  More
                </p>
              </div>
            </div>
          </PerformancePageCard>
        </div>
      </div>
    </div>
  );
};

export default PerformancePage;
