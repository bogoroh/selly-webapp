import React from "react";

interface ChevronRightIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const ChevronRightIcon: React.FC<ChevronRightIconProps> = ({
  size = 16,
  color = "white",
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 6 10'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M0.75 0.75L4.75 4.75L0.75 8.75'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
