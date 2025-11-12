import React from "react";

interface HashtagIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const HashtagIcon: React.FC<HashtagIconProps> = ({
  size = 11,
  color = "#868C98",
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={13}
      viewBox='0 0 11 13'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M0.75 4.08333H10.0833M0.75 8.08333H10.0833M4.75 0.75L2.08333 11.4167M8.75 0.75L6.08333 11.4167'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
