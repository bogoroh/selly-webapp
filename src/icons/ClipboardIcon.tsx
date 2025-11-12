import React from "react";

interface ClipboardIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const ClipboardIcon: React.FC<ClipboardIconProps> = ({
  size = 21,
  color = "white",
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 21 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <g filter='url(#filter0_d_4968_20785)'>
        <path
          d='M15.25 2.1249H12.7005C12.3844 1.77103 11.9972 1.48791 11.5641 1.29406C11.1311 1.10021 10.662 1 10.1875 1C9.71304 1 9.24393 1.10021 8.81087 1.29406C8.37782 1.48791 7.99059 1.77103 7.67453 2.1249H5.125C4.82663 2.1249 4.54048 2.24342 4.3295 2.4544C4.11853 2.66538 4 2.95153 4 3.2499V15.0624C4 15.3608 4.11853 15.6469 4.3295 15.8579C4.54048 16.0689 4.82663 16.1874 5.125 16.1874H15.25C15.5484 16.1874 15.8345 16.0689 16.0455 15.8579C16.2565 15.6469 16.375 15.3608 16.375 15.0624V3.2499C16.375 2.95153 16.2565 2.66538 16.0455 2.4544C15.8345 2.24342 15.5484 2.1249 15.25 2.1249ZM10.1875 2.1249C10.7842 2.1249 11.3565 2.36195 11.7785 2.78391C12.2004 3.20586 12.4375 3.77816 12.4375 4.3749H7.9375C7.9375 3.77816 8.17455 3.20586 8.59651 2.78391C9.01847 2.36195 9.59076 2.1249 10.1875 2.1249ZM12.4375 11.1249H7.9375C7.78832 11.1249 7.64524 11.0656 7.53975 10.9601C7.43426 10.8547 7.375 10.7116 7.375 10.5624C7.375 10.4132 7.43426 10.2701 7.53975 10.1647C7.64524 10.0592 7.78832 9.9999 7.9375 9.9999H12.4375C12.5867 9.9999 12.7298 10.0592 12.8352 10.1647C12.9407 10.2701 13 10.4132 13 10.5624C13 10.7116 12.9407 10.8547 12.8352 10.9601C12.7298 11.0656 12.5867 11.1249 12.4375 11.1249ZM12.4375 8.8749H7.9375C7.78832 8.8749 7.64524 8.81564 7.53975 8.71015C7.43426 8.60466 7.375 8.46158 7.375 8.3124C7.375 8.16321 7.43426 8.02014 7.53975 7.91465C7.64524 7.80916 7.78832 7.7499 7.9375 7.7499H12.4375C12.5867 7.7499 12.7298 7.80916 12.8352 7.91465C12.9407 8.02014 13 8.16321 13 8.3124C13 8.46158 12.9407 8.60466 12.8352 8.71015C12.7298 8.81564 12.5867 8.8749 12.4375 8.8749Z'
          fill={color}
        />
      </g>
      <defs>
        <filter
          id='filter0_d_4968_20785'
          x='0'
          y='0'
          width='20.375'
          height='23.1875'
          filterUnits='userSpaceOnUse'
          colorInterpolationFilters='sRGB'
        >
          <feFlood floodOpacity='0' result='BackgroundImageFix' />
          <feColorMatrix
            in='SourceAlpha'
            type='matrix'
            values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
            result='hardAlpha'
          />
          <feOffset dy='3' />
          <feGaussianBlur stdDeviation='2' />
          <feComposite in2='hardAlpha' operator='out' />
          <feColorMatrix
            type='matrix'
            values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0'
          />
          <feBlend
            mode='normal'
            in2='BackgroundImageFix'
            result='effect1_dropShadow_4968_20785'
          />
          <feBlend
            mode='normal'
            in='SourceGraphic'
            in2='effect1_dropShadow_4968_20785'
            result='shape'
          />
        </filter>
      </defs>
    </svg>
  );
};
