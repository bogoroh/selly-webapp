interface CheckSquareIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const CheckSquareIcon = ({
  size = 12,
  strokeWidth = 1.2,
  color = "#35BB89",
  className = "",
}: CheckSquareIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 12 12'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <g filter='url(#filter0_i_4711_22705)'>
        <path
          d='M4.2487 5.41927L5.9987 7.16927L10.6654 2.5026M10.6654 6.0026V9.5026C10.6654 9.81202 10.5424 10.1088 10.3237 10.3276C10.1049 10.5464 9.80812 10.6693 9.4987 10.6693H2.4987C2.18928 10.6693 1.89253 10.5464 1.67374 10.3276C1.45495 10.1088 1.33203 9.81202 1.33203 9.5026V2.5026C1.33203 2.19318 1.45495 1.89644 1.67374 1.67765C1.89253 1.45885 2.18928 1.33594 2.4987 1.33594H7.7487'
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <defs>
        <filter
          id='filter0_i_4711_22705'
          x='0.730469'
          y='0.734375'
          width='10.5352'
          height='11.5312'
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
            result='effect1_innerShadow_4711_22705'
          />
        </filter>
      </defs>
    </svg>
  );
};
