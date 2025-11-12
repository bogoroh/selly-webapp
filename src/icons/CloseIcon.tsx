interface CloseIconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export const CloseIcon = ({
  size = 10,
  strokeWidth = 1.5,
  className = "",
}: CloseIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 10 10'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M9 1L1 9M1 1L9 9'
        stroke='currentColor'
        strokeWidth={strokeWidth}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
