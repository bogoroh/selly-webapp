import React from "react";

interface ClipboardIconProps {
  width?: number;
  height?: number;
  strokeWidth?: number;
  opacity?: number;
  className?: string;
}

export const ClipboardIcon = ({
  width = 14,
  height = 18,
  strokeWidth = 1.5,
  opacity = 0.85,
  className = "",
}: ClipboardIconProps) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 16 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M5 3L3 3C2.46957 3 1.96086 3.21071 1.58579 3.58579C1.21071 3.96086 1 4.46957 1 5L1 17C1 17.5304 1.21071 18.0391 1.58579 18.4142C1.96086 18.7893 2.46957 19 3 19L13 19C13.5304 19 14.0391 18.7893 14.4142 18.4142C14.7893 18.0391 15 17.5304 15 17L15 5C15 4.46957 14.7893 3.96086 14.4142 3.58579C14.0391 3.21071 13.5304 3 13 3H11M5 3C5 2.46957 5.21071 1.96086 5.58579 1.58579C5.96086 1.21071 6.46957 1 7 1L9 1C9.53043 1 10.0391 1.21071 10.4142 1.58579C10.7893 1.96086 11 2.46957 11 3M5 3C5 3.53043 5.21071 4.03914 5.58579 4.41421C5.96086 4.78929 6.46957 5 7 5H9C9.53043 5 10.0391 4.78929 10.4142 4.41421C10.7893 4.03914 11 3.53043 11 3M5 10H5.01M9 10H11M5 14H5.01M9 14H11'
        stroke='white'
        strokeWidth={strokeWidth}
        strokeLinecap='round'
        strokeLinejoin='round'
        opacity={opacity}
      />
    </svg>
  );
};
