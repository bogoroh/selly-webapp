import React from "react";

interface ReadReceiptIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const ReadReceiptIcon = ({
  size = 15,
  color = "#375DFB",
  className = "",
}: ReadReceiptIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 15 9'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M4.08333 4.08333L7.41667 7.41667L14.0833 0.75M0.75 4.08333L4.08333 7.41667M7.41667 4.08333L10.75 0.75'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
