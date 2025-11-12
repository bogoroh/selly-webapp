import React from "react";

interface InTransitIconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const InTransitIcon: React.FC<InTransitIconProps> = ({
  size = 13,
  color = "#F0BD38",
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 13 13'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <g filter='url(#filter0_i_4968_4568)'>
        <path
          d='M11.1016 5.85156C11.1016 4.81321 10.7937 3.79818 10.2168 2.93482C9.6399 2.07146 8.81996 1.39856 7.86065 1.0012C6.90134 0.603837 5.84574 0.49987 4.82734 0.702442C3.80894 0.905015 2.87348 1.40503 2.13925 2.13925C1.40503 2.87348 0.905015 3.80894 0.702442 4.82734C0.49987 5.84574 0.603837 6.90134 1.0012 7.86065C1.39856 8.81996 2.07146 9.6399 2.93482 10.2168C3.79818 10.7937 4.81321 11.1016 5.85156 11.1016M5.85156 2.9349V5.85156L6.4349 6.4349M8.1849 8.1849H11.6849V11.6849H8.1849V8.1849Z'
          stroke={color}
          strokeWidth='1.2'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <defs>
        <filter
          id='filter0_i_4968_4568'
          x='0'
          y='0'
          width='12.2852'
          height='13.2812'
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
            result='effect1_innerShadow_4968_4568'
          />
        </filter>
      </defs>
    </svg>
  );
};
