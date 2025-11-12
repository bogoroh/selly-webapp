import React from "react";

interface ArrowLongRightIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const ArrowLeftIcon: React.FC<ArrowLongRightIconProps> = ({
  size = 16,
  color = "white",
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 16 14'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M0.75 6.75H14.75M0.75 6.75L6.75 12.75M0.75 6.75L6.75 0.75'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
