import React from "react";

interface FilePlusIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const FilePlusIcon: React.FC<FilePlusIconProps> = ({
  size = 16,
  color = "white",
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 16 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M9.75 0.75L9.75 4.75C9.75 5.01522 9.85536 5.26957 10.0429 5.45711C10.2304 5.64464 10.4848 5.75 10.75 5.75L14.75 5.75M9.75 0.75L2.75 0.75C2.21957 0.75 1.71086 0.960714 1.33579 1.33579C0.960714 1.71086 0.75 2.21957 0.75 2.75L0.75 16.75C0.75 17.2804 0.960714 17.7891 1.33579 18.1642C1.71086 18.5393 2.21957 18.75 2.75 18.75L12.75 18.75C13.2804 18.75 13.7891 18.5393 14.1642 18.1642C14.5393 17.7891 14.75 17.2804 14.75 16.75L14.75 5.75M9.75 0.75L14.75 5.75M7.75 8.75L7.75 14.75M4.75 11.75H10.75'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
