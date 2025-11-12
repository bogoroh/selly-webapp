import React from "react";

interface SortIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const SortIcon: React.FC<SortIconProps> = ({
  size = 6,
  color = "#868C98",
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
        d='M0.75 3.08333L2.58333 0.75L4.41667 3.08333M4.41667 6.58333L2.58333 8.91667L0.75 6.58333'
        stroke={color}
        strokeOpacity='0.4'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
