interface FileUploadIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const FileUploadIcon = ({
  size = 16,
  strokeWidth = 2,
  color = "white",
  className = "",
}: FileUploadIconProps) => {
  return (
    <svg
      width={size}
      height={Math.round((size * 21) / 16)}
      viewBox='0 0 16 21'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M10 1.5L10 5.5C10 5.76522 10.1054 6.01957 10.2929 6.20711C10.4804 6.39464 10.7348 6.5 11 6.5L15 6.5M10 1.5L3 1.5C2.46957 1.5 1.96086 1.71071 1.58579 2.08579C1.21071 2.46086 1 2.96957 1 3.5L1 17.5C1 18.0304 1.21071 18.5391 1.58579 18.9142C1.96086 19.2893 2.46957 19.5 3 19.5L13 19.5C13.5304 19.5 14.0391 19.2893 14.4142 18.9142C14.7893 18.5391 15 18.0304 15 17.5L15 6.5M10 1.5L15 6.5M8 9.5L8 15.5M8 9.5L5.5 12M8 9.5L10.5 12'
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
