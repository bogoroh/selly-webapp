import React from "react";

interface MessageIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const MessageIcon: React.FC<MessageIconProps> = ({
  size = 16,
  color = "white",
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={14}
      viewBox='0 0 16 14'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M0.75 12.7659L1.725 9.84091C-0.0179998 7.26316 0.6555 3.9369 3.3 2.0604C5.9445 0.184655 9.7425 0.338405 12.1838 2.4204C14.625 4.50315 14.955 7.86991 12.9555 10.2962C10.956 12.7224 7.24425 13.4574 4.275 12.0159L0.75 12.7659Z'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
