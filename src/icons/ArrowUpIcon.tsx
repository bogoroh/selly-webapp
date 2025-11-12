interface ArrowUpIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const ArrowUpIcon = ({
  size = 6,
  strokeWidth = 1.2,
  color = "#FFFFFF",
  className = "",
}: ArrowUpIconProps) => {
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
        d='M3.0013 0.914062V9.08073M3.0013 0.914062L5.33464 3.2474M3.0013 0.914062L0.667969 3.2474'
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
