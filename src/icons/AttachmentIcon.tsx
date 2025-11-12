import React from "react";

interface AttachmentIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const AttachmentIcon: React.FC<AttachmentIconProps> = ({
  size = 14,
  color = "#868C98",
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 14 14'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M8.32597 3.57843L3.99264 7.91176C3.72742 8.17698 3.57843 8.53669 3.57843 8.91176C3.57843 9.28683 3.72742 9.64654 3.99264 9.91176C4.25786 10.177 4.61757 10.326 4.99264 10.326C5.36771 10.326 5.72742 10.177 5.99264 9.91176L10.326 5.57843C10.8564 5.04799 11.1544 4.32857 11.1544 3.57843C11.1544 2.82828 10.8564 2.10886 10.326 1.57843C9.79554 1.04799 9.07612 0.75 8.32597 0.75C7.57583 0.75 6.85641 1.04799 6.32597 1.57843L1.99264 5.91176C1.19699 6.70741 0.75 7.78654 0.75 8.91176C0.75 10.037 1.19699 11.1161 1.99264 11.9118C2.78829 12.7074 3.86742 13.1544 4.99264 13.1544C6.11786 13.1544 7.19699 12.7074 7.99264 11.9118L12.326 7.57843'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
