import React from "react";

interface CalendarIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const CalendarIcon: React.FC<CalendarIconProps> = ({
  size = 14,
  color = "#CDD0D5",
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
        fillRule='evenodd'
        clipRule='evenodd'
        d='M3.66667 0C4.03486 0 4.33333 0.298477 4.33333 0.666667V1.33333H9V0.666667C9 0.298477 9.29848 0 9.66667 0C10.0349 0 10.3333 0.298477 10.3333 0.666667V1.34979C12.0178 1.51703 13.3333 2.93822 13.3333 4.66667V10.6667C13.3333 12.5076 11.8409 14 10 14H3.33333C1.49238 14 0 12.5076 0 10.6667V4.66667C0 2.93822 1.31556 1.51703 3 1.34979V0.666667C3 0.298477 3.29848 0 3.66667 0ZM1.44714 4H11.8862C11.6116 3.22321 10.8708 2.66667 10 2.66667H3.33333C2.46252 2.66667 1.72169 3.22321 1.44714 4ZM12 5.33333H1.33333V10.6667C1.33333 11.7712 2.22876 12.6667 3.33333 12.6667H10C11.1046 12.6667 12 11.7712 12 10.6667V5.33333Z'
        fill={color}
      />
    </svg>
  );
};

