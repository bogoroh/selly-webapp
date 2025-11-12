import React from "react";

interface ArrowRightIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const ArrowRightIcon: React.FC<ArrowRightIconProps> = ({
  size = 16,
  color = "#868C98",
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={size * 0.6875} // Maintains aspect ratio (11/16)
      viewBox='0 0 16 11'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M1 5.57812H15M15 5.57812L11 9.57812M15 5.57812L11 1.57812'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
