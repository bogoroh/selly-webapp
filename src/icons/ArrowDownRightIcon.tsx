import React from "react";

interface ArrowDownRightIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const ArrowDownRightIcon: React.FC<ArrowDownRightIconProps> = ({
  size = 7,
  color = "#F65977",
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 7 7'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <g filter='url(#filter0_i_4968_6356)'>
        <path
          d='M5.75 5.75L0.75 0.75M5.75 5.75H1.25M5.75 5.75V1.25'
          stroke={color}
          strokeWidth='1.5'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <defs>
        <filter
          id='filter0_i_4968_6356'
          x='0'
          y='0'
          width='6.5'
          height='7.5'
          filterUnits='userSpaceOnUse'
          colorInterpolationFilters='sRGB'
        >
          <feFlood floodOpacity='0' result='BackgroundImageFix' />
          <feBlend
            mode='normal'
            in='SourceGraphic'
            in2='BackgroundImageFix'
            result='shape'
          />
          <feColorMatrix
            in='SourceAlpha'
            type='matrix'
            values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
            result='hardAlpha'
          />
          <feOffset dy='1' />
          <feGaussianBlur stdDeviation='0.5' />
          <feComposite in2='hardAlpha' operator='arithmetic' k2='-1' k3='1' />
          <feColorMatrix
            type='matrix'
            values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.22 0'
          />
          <feBlend
            mode='normal'
            in2='shape'
            result='effect1_innerShadow_4968_6356'
          />
        </filter>
      </defs>
    </svg>
  );
};
