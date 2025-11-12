interface LoaderIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const LoaderIcon = ({
  size = 12,
  strokeWidth = 1.2,
  color = "#96A9F9",
  className = "",
}: LoaderIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 12 12'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <g filter='url(#filter0_i_4711_3394)'>
        <path
          d='M6 2.5V0.75M8.47917 3.52089L9.73333 2.26672M9.5 6H11.25M8.47917 8.47917L9.73333 9.73333M6 9.5V11.25M3.52089 8.47917L2.26672 9.73333M2.5 6H0.75M3.52089 3.52089L2.26672 2.26672'
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <defs>
        <filter
          id='filter0_i_4711_3394'
          x='0.148438'
          y='0.148438'
          width='11.7031'
          height='12.7031'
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
            result='effect1_innerShadow_4711_3394'
          />
        </filter>
      </defs>
    </svg>
  );
};
