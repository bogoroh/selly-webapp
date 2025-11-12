interface ArrowDownIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const ArrowDownIcon = ({
  size = 6,
  strokeWidth = 1.2,
  color = "#FFFFFF",
  className = "",
}: ArrowDownIconProps) => {
  return (
    <svg
      width={size}
      height='10'
      viewBox='0 0 6 10'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M3.0013 0.914062V9.08073M3.0013 9.08073L5.33464 6.7474M3.0013 9.08073L0.667969 6.7474'
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
