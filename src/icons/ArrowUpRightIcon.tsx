interface ArrowUpRightIconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export const ArrowUpRightIcon = ({
  size = 10,
  strokeWidth = 1.5,
  className = "",
}: ArrowUpRightIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 10 9'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M8.33464 1.16406L1.66797 7.83073M8.33464 1.16406H2.33464M8.33464 1.16406V7.16406'
        stroke='currentColor'
        strokeWidth={strokeWidth}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
