"use client";
import React, { useState } from "react";
import { formatDateFull } from "@/utils/dateUtils";
import { getColorClass } from "@/utils/activityHeatmapUtils";
import { ACTIVITY_HEATMAP_DATA } from "@/constants/activityHeatmapData";

export const ActivityHeatmap = () => {
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Use constant data for 30 days
  const data = ACTIVITY_HEATMAP_DATA;

  const handleMouseEnter = (index: number, event: React.MouseEvent) => {
    setHoveredDay(index);
    setMousePosition({ x: event.clientX, y: event.clientY });
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    if (hoveredDay !== null) {
      setMousePosition({ x: event.clientX, y: event.clientY });
    }
  };

  const handleMouseLeave = () => {
    setHoveredDay(null);
  };

  return (
    <div className='w-full h-fit pt-4 relative'>
      <div className='flex gap-[5px] flex-wrap'>
        {data.map((dayData, index) => (
          <div
            key={index}
            className={`w-[30px] h-[30px] rounded-[6px] ${getColorClass(
              dayData.deliveries
            )} cursor-pointer`}
            onMouseEnter={(e) => handleMouseEnter(index, e)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          />
        ))}
      </div>

      {/* Hover Tooltip */}
      {hoveredDay !== null && (
        <div
          className='fixed z-50 rounded-lg px-3 py-2 bg-bg-heatmap-details-card border border-border-heatmap-details-card shadow-shadow-heatmap-details-card backdrop-blur-[34px] pointer-events-none'
          style={{
            left: mousePosition.x + 10,
            top: mousePosition.y - 10,
            transform: "translateY(-100%)",
          }}
        >
          <div className='flex flex-col items-start gap-2'>
            <div className='flex items-center gap-2.5'>
              <div
                className={`w-[10px] h-[10px] rounded-xs ${getColorClass(
                  data[hoveredDay!].deliveries
                )}`}
              />
              <p className='text-xs font-normal text-text-heatmap-date'>
                {/* date in format Month Day, Year */}
                {formatDateFull(data[hoveredDay!].date)}
              </p>
            </div>

            <p className='text-text-primary text-sm font-normal'>
              {data[hoveredDay!].deliveries} Deliveries
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
