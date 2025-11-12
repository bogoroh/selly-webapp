interface PackageIconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export const PackageIcon = ({
  size = 20,
  strokeWidth = 1.5,
  className = "",
}: PackageIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 18 21'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M17 6L9 1.5L1 6M17 6L17 15L9 19.5M17 6L9 10.5M9 19.5L1 15L1 6M9 19.5L9 10.5M1 6L9 10.5'
        stroke='currentColor'
        strokeWidth={strokeWidth}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
