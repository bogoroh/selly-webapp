"use client";
import { formatMoney } from "@/utils";
import React from "react";

const goal: number = 1200;
const current: number = 1052.98;
const progressPercent = Math.min((current / goal) * 100, 100);

const RevenueGoalsChart = () => {
  // SVG configuration - make it responsive and fill full space
  const strokeWidth = 16;
  const radius = 160; // Reduced radius to prevent cropping
  const centerX = 200; // Center X coordinate
  const centerY = 160; // Moved centerY up to reduce top spacing

  // Arc calculations (semi-circle from 180° to 0°)
  const circumference = Math.PI * radius; // Half circle circumference
  const progressLength = (progressPercent / 100) * circumference;
  const remainingLength = circumference - progressLength;

  // Calculate the end point of the progress arc
  // Progress should go from 180° (left) to 0° (right), staying in upper half
  // The dot should be at the END of the progress arc, not the start
  // For 12.6% progress, we need to find where the progress arc ends
  const progressAngle = 180 - (progressPercent / 100) * 180;
  const angleInRadians = (progressAngle * Math.PI) / 180;
  const endX = centerX + radius * Math.cos(angleInRadians);
  const endY = centerY - radius * Math.sin(angleInRadians);

  return (
    <div className='relative w-full h-64 min-h-64 max-h-80'>
      {/* Chart Container */}
      {/* SVG Gauge */}
      <svg
        className='w-full h-full relative'
        viewBox='0 0 400 200'
        preserveAspectRatio='xMidYMid meet'
      >
        {/* Background arc (dark gray) */}
        <path
          d={`M ${centerX - radius} ${centerY} A ${radius} ${radius} 0 0 1 ${
            centerX + radius
          } ${centerY}`}
          fill='none'
          stroke='#2A2A2E'
          strokeWidth={strokeWidth}
          strokeLinecap='round'
        />

        {/* Progress arc (light blue) */}
        <path
          d={`M ${centerX - radius} ${centerY} A ${radius} ${radius} 0 0 1 ${
            centerX + radius
          } ${centerY}`}
          fill='none'
          stroke='#9FE0FF'
          strokeWidth={strokeWidth}
          strokeLinecap='round'
          strokeDasharray={`${progressLength} ${remainingLength}`}
          style={{
            transition: "stroke-dasharray 0.6s ease-in-out",
          }}
        />

        {/* End dot/pointer positioned at the end of progress line */}
        <circle
          cx={endX}
          cy={endY}
          r={12}
          fill='#9FE0FF'
          stroke='#FFFFFF'
          strokeWidth='8'
          style={{
            filter: "drop-shadow(0 2px 8px rgba(159, 224, 255, 0.6))",
            transition: "cx 0.6s ease-in-out, cy 0.6s ease-in-out",
          }}
        />
      </svg>

      {/* Center text */}
      <div className='absolute top-[120px] right-0 left-0 flex flex-col items-center justify-end'>
        <div className='text-3xl font-normal text-text-primary'>
          {formatMoney(current)}
        </div>
        <div className='text-base font-normal text-text-secondary-performance mt-2'>
          of {formatMoney(goal)}
        </div>
      </div>
    </div>
  );
};

export default RevenueGoalsChart;
