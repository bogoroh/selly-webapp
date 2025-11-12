interface SortZAIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const SortZAIcon = ({
  size = 13,
  strokeWidth = 1.20303,
  color = "#9CA3AF",
  className = "",
}: SortZAIconProps) => {
  return (
    <svg
      width={size}
      height='16'
      viewBox='0 0 13 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M9.25 14.75V11C9.25 9.965 9.715 9.5 10.75 9.5C11.785 9.5 12.25 9.965 12.25 11V14.75M12.25 12.5H9.25M12.25 6.5H9.25L12.25 1.25H9.25M1 10.25L3.25 12.5M3.25 12.5L5.5 10.25M3.25 12.5V3.5'
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
