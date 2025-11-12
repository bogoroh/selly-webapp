interface TruckIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const TruckIcon = ({
  size = 12,
  strokeWidth = 1.2,
  color = "#96A9F9",
  className = "",
}: TruckIconProps) => {
  return (
    <svg
      width={size}
      height='10'
      viewBox='0 0 12 10'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <g filter='url(#filter0_i_4711_5301)'>
        <path
          d='M1.91667 7.91406C1.91667 8.22348 2.03958 8.52023 2.25838 8.73902C2.47717 8.95781 2.77391 9.08073 3.08333 9.08073C3.39275 9.08073 3.6895 8.95781 3.90829 8.73902C4.12708 8.52023 4.25 8.22348 4.25 7.91406M1.91667 7.91406C1.91667 7.60464 2.03958 7.3079 2.25838 7.0891C2.47717 6.87031 2.77391 6.7474 3.08333 6.7474C3.39275 6.7474 3.6895 6.87031 3.90829 7.0891C4.12708 7.3079 4.25 7.60464 4.25 7.91406M1.91667 7.91406H0.75V1.4974C0.75 1.34269 0.811458 1.19431 0.920854 1.08492C1.03025 0.975521 1.17862 0.914062 1.33333 0.914062H6.58333V7.91406M4.25 7.91406H7.75M7.75 7.91406C7.75 8.22348 7.87292 8.52023 8.09171 8.73902C8.3105 8.95781 8.60725 9.08073 8.91667 9.08073C9.22609 9.08073 9.52283 8.95781 9.74162 8.73902C9.96042 8.52023 10.0833 8.22348 10.0833 7.91406M7.75 7.91406C7.75 7.60464 7.87292 7.3079 8.09171 7.0891C8.3105 6.87031 8.60725 6.7474 8.91667 6.7474C9.22609 6.7474 9.52283 6.87031 9.74162 7.0891C9.96042 7.3079 10.0833 7.60464 10.0833 7.91406M10.0833 7.91406H11.25V4.41406M11.25 4.41406H6.58333M11.25 4.41406L9.5 1.4974H6.58333'
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <defs>
        <filter
          id='filter0_i_4711_5301'
          x='0.148438'
          y='0.3125'
          width='11.7031'
          height='10.3672'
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
            result='effect1_innerShadow_4711_5301'
          />
        </filter>
      </defs>
    </svg>
  );
};
