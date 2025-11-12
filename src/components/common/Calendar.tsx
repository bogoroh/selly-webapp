"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { SecondaryButton } from "../ui/SecondaryButton";
import { PrimaryButton } from "../ui/PrimaryButton";

interface CalendarProps {
  value?: Date;
  onChange?: (date: Date) => void;
  onCancel?: () => void;
  onSave?: () => void;
  className?: string;
}

export const Calendar: React.FC<CalendarProps> = ({
  value = new Date(),
  onChange,
  onCancel,
  onSave,
  className = "",
}) => {
  const [currentDate, setCurrentDate] = useState(value);
  const [selectedDate, setSelectedDate] = useState(value);
  const [showYearDropdown, setShowYearDropdown] = useState(false);
  const yearDropdownRef = useRef<HTMLDivElement>(null);

  // Update states when value prop changes
  React.useEffect(() => {
    setCurrentDate(value);
    setSelectedDate(value);
  }, [value]);

  // Close year dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        yearDropdownRef.current &&
        !yearDropdownRef.current.contains(event.target as Node)
      ) {
        setShowYearDropdown(false);
      }
    };

    if (showYearDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showYearDropdown]);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  const currentDay = selectedDate.getDate();

  // Generate calendar days
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  const firstDayWeekday = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const days = [];

  // Previous month's trailing days
  const prevMonth = new Date(currentYear, currentMonth - 1, 0);
  for (let i = firstDayWeekday - 1; i >= 0; i--) {
    days.push({
      day: prevMonth.getDate() - i,
      isCurrentMonth: false,
      isSelected: false,
    });
  }

  // Current month's days
  for (let day = 1; day <= daysInMonth; day++) {
    const isSelected =
      day === currentDay &&
      currentDate.getMonth() === selectedDate.getMonth() &&
      currentDate.getFullYear() === selectedDate.getFullYear();

    days.push({
      day,
      isCurrentMonth: true,
      isSelected,
    });
  }

  // Next month's leading days
  const remainingDays = 42 - days.length; // 6 rows × 7 days
  for (let day = 1; day <= remainingDays; day++) {
    days.push({
      day,
      isCurrentMonth: false,
      isSelected: false,
    });
  }

  const handleDateClick = (day: number, isCurrentMonth: boolean) => {
    if (isCurrentMonth) {
      const newDate = new Date(currentYear, currentMonth, day);
      setSelectedDate(newDate);
      // Don't call onChange immediately, wait for Save button
    } else {
      // Navigate to the month of the clicked day
      if (day < 15) {
        // Previous month
        const newDate = new Date(currentYear, currentMonth - 1, day);
        setCurrentDate(newDate);
      } else {
        // Next month
        const newDate = new Date(currentYear, currentMonth + 1, day);
        setCurrentDate(newDate);
      }
    }
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1));
  };

  const handleYearSelect = (year: number) => {
    setCurrentDate(new Date(year, currentMonth));
    setShowYearDropdown(false);
  };

  const generateYearOptions = () => {
    const years = [];
    const startYear = currentYear - 10;
    const endYear = currentYear + 10;

    for (let year = startYear; year <= endYear; year++) {
      years.push(year);
    }
    return years;
  };

  return (
    <div
      className={`w-[294px] h-fit rounded-lg flex flex-col ${className}`}
      style={{
        background:
          "linear-gradient(0deg, #28282A, #28282A), linear-gradient(0deg, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0.02))",
        border: "1.11px solid #FFFFFF0D",
        boxShadow:
          "0px 28.79px 34.36px -15.52px #00000066, 0px 1.11px 2.22px 0px #5258660F, 0px 0px 15.52px -9.97px #00000026 inset",
      }}
    >
      {/* Calendar Header */}
      <div className='flex items-center justify-between mb-1 px-4 pt-2 pb-1'>
        {/* Month Navigation */}
        <div className='flex items-center gap-2'>
          <button
            onClick={handlePrevMonth}
            className='w-6 h-6 flex items-center justify-center text-white hover:bg-white/10 rounded transition-colors'
            type='button'
          >
            <ChevronLeft className='w-4 h-4' />
          </button>
          <span className='text-sm font-medium text-white'>
            {months[currentMonth]}
          </span>
          <button
            onClick={handleNextMonth}
            className='w-6 h-6 flex items-center justify-center text-white hover:bg-white/10 rounded transition-colors'
            type='button'
          >
            <ChevronRight className='w-4 h-4' />
          </button>
        </div>

        {/* Year Selector */}
        <div className='relative' ref={yearDropdownRef}>
          <button
            onClick={() => setShowYearDropdown(!showYearDropdown)}
            className='flex items-center gap-1 px-2 py-1 text-sm font-medium text-white hover:bg-white/10 rounded transition-colors'
            type='button'
          >
            <span>{currentYear}</span>
            <ChevronDown className='w-4 h-4' />
          </button>

          {showYearDropdown && (
            <div
              className='absolute top-full right-0 mt-1 w-20 max-h-24 overflow-y-auto custom-scrollbar rounded-lg border border-white/5'
              style={{
                background:
                  "linear-gradient(0deg, #28282A, #28282A), linear-gradient(0deg, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0.02))",
                boxShadow:
                  "0px 28.79px 34.36px -15.52px #00000066, 0px 1.11px 2.22px 0px #5258660F, 0px 0px 15.52px -9.97px #00000026 inset",
              }}
            >
              {generateYearOptions().map((year) => (
                <button
                  key={year}
                  onClick={() => handleYearSelect(year)}
                  className={`w-full px-2 py-1 text-sm text-white hover:bg-white/10 text-left transition-colors ${
                    year === currentYear ? "bg-white/15" : ""
                  }`}
                  type='button'
                >
                  {year}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Calendar Grid */}
      <div className='grid grid-cols-7 gap-1/2 flex-1 px-4 pb-2'>
        {days.map((dayData, index) => (
          <button
            key={index}
            onClick={() => handleDateClick(dayData.day, dayData.isCurrentMonth)}
            className={`w-[37.43px] h-9 flex items-center justify-center text-sm font-normal rounded transition-colors ${
              dayData.isCurrentMonth
                ? "text-white hover:bg-white/10"
                : "text-[#525866] hover:bg-white/5"
            } ${dayData.isSelected ? "bg-primary text-white font-medium" : ""}`}
            type='button'
          >
            {dayData.day}
          </button>
        ))}
      </div>

      {/* Calendar Footer */}
      <div className='border-t border-white/5 py-2'>
        <div className='flex justify-between px-4'>
          <SecondaryButton onClick={onCancel}>Cancel</SecondaryButton>
          <PrimaryButton
            onClick={() => {
              onChange?.(selectedDate);
              onSave?.();
            }}
          >
            Save
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
