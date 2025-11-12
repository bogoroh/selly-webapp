interface EditIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const EditIcon = ({
  size = 15,
  strokeWidth = 1.20303,
  color = "#9CA3AF",
  className = "",
}: EditIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 15 15'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M3.25 4.25009H2.5C2.10218 4.25009 1.72064 4.40813 1.43934 4.68943C1.15804 4.97074 1 5.35227 1 5.75009V12.5001C1 12.8979 1.15804 13.2794 1.43934 13.5608C1.72064 13.8421 2.10218 14.0001 2.5 14.0001H9.25C9.64782 14.0001 10.0294 13.8421 10.3107 13.5608C10.592 13.2794 10.75 12.8979 10.75 12.5001V11.7501M10 2.75009L12.25 5.00009M13.2888 3.93883C13.5841 3.64345 13.7501 3.24282 13.7501 2.82508C13.7501 2.40734 13.5841 2.00672 13.2888 1.71133C12.9934 1.41595 12.5927 1.25 12.175 1.25C11.7573 1.25 11.3566 1.41595 11.0613 1.71133L4.75 8.00008V10.2501H7L13.2888 3.93883Z'
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
