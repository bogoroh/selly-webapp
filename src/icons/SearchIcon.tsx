export interface SearchIconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export const SearchIcon = ({
  size = 16,
  strokeWidth = 1,
  className = "",
}: SearchIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 16 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <g clipPath='url(#clip0_3939_17171)'>
        <path
          d='M11.666 11.6719L14.666 14.6719'
          stroke='currentColor'
          strokeWidth={strokeWidth}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M13.332 7.33594C13.332 4.02223 10.6457 1.33594 7.33203 1.33594C4.01832 1.33594 1.33203 4.02223 1.33203 7.33594C1.33203 10.6496 4.01832 13.3359 7.33203 13.3359C10.6457 13.3359 13.332 10.6496 13.332 7.33594Z'
          stroke='currentColor'
          strokeWidth={strokeWidth}
          strokeLinejoin='round'
        />
      </g>
      <defs>
        <clipPath id='clip0_3939_17171'>
          <rect width='16' height='16' fill='white' />
        </clipPath>
      </defs>
    </svg>
  );
};
