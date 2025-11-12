interface CheckIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const CheckIcon = ({
  size = 11,
  strokeWidth = 1.2,
  color = "#35BB89",
  className = "",
}: CheckIconProps) => {
  return (
    <svg
      width={size}
      height='8'
      viewBox='0 0 11 8'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <g filter='url(#filter0_i_4711_2789)'>
        <path
          d='M0.917969 4.0026L3.83464 6.91927L9.66797 1.08594'
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <defs>
        <filter
          id='filter0_i_4711_2789'
          x='0.316406'
          y='0.484375'
          width='9.95312'
          height='8.03125'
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
            result='effect1_innerShadow_4711_2789'
          />
        </filter>
      </defs>
    </svg>
  );
};
