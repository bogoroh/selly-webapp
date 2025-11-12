interface ListIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const ListIcon = ({
  size = 13,
  strokeWidth = 1.20303,
  color = "#9CA3AF",
  className = "",
}: ListIconProps) => {
  return (
    <svg
      width={size}
      height='12'
      viewBox='0 0 13 12'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M3.75 1.5H12M3.75 6H12M3.75 10.5H12M0.75 1.5V1.5075M0.75 6V6.0075M0.75 10.5V10.5075'
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
