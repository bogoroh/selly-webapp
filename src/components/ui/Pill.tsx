import React from "react";

interface PillProps {
  text: string;
  className?: string;
}

export const Pill = ({ text, className = "" }: PillProps) => {
  return (
    <div
      className={`
        w-fit inline-flex items-center justify-center
        px-4 py-1 rounded-[100px] gap-2
        border border-border
        bg-surface
        backdrop-blur-glass
        ${className}
      `}
    >
      <p className='text-sm font-normal leading-5 text-center bg-[linear-gradient(92.56deg,#9FD6EF_10.58%,#75C4E8_94.02%)] bg-clip-text text-transparent whitespace-nowrap'>
        {text}
      </p>
    </div>
  );
};
