import React from "react";

interface FileArrowLeftIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const FileArrowLeftIcon: React.FC<FileArrowLeftIconProps> = ({
  size = 16,
  color = "white",
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 16 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M10 1L10 5C10 5.26522 10.1054 5.51957 10.2929 5.70711C10.4804 5.89464 10.7348 6 11 6L15 6M10 1L3 1C2.46957 1 1.96086 1.21071 1.58579 1.58579C1.21071 1.96086 1 2.46957 1 3L1 17C1 17.5304 1.21071 18.0391 1.58579 18.4142C1.96086 18.7893 2.46957 19 3 19L13 19C13.5304 19 14.0391 18.7893 14.4142 18.4142C14.7893 18.0391 15 17.5304 15 17L15 6M10 1L15 6M11 13H5M5 13L7.5 15.5M5 13L7.5 10.5'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
