import React from "react";

interface RefreshIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const RefreshIcon: React.FC<RefreshIconProps> = ({
  size = 14,
  color = "#767676",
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
        d='M12.6484 5.88723C12.465 4.56739 11.8527 3.34448 10.9059 2.40685C9.95909 1.46923 8.73025 0.86892 7.40869 0.698395C6.08713 0.527871 4.74615 0.796592 3.59234 1.46317C2.43852 2.12974 1.53587 3.15718 1.02344 4.38723M0.648438 1.38723V4.38723H3.64844M0.648438 7.38727C0.831857 8.7071 1.44414 9.93002 2.39096 10.8676C3.33778 11.8053 4.56662 12.4056 5.88818 12.5761C7.20975 12.7466 8.55072 12.4779 9.70454 11.8113C10.8584 11.1448 11.761 10.1173 12.2734 8.88727M12.6484 11.8873V8.88727H9.64844'
        stroke={color}
        strokeWidth='1.3'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
