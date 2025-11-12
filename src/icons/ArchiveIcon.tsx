interface ArchiveIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const ArchiveIcon = ({
  size = 12,
  strokeWidth = 1.2,
  color = "#96A9F9",
  className = "",
}: ArchiveIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 12 12'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <g filter='url(#filter0_i_4711_13524)'>
        <path
          d='M10.0833 3.66927C10.3928 3.66927 10.6895 3.54635 10.9083 3.32756C11.1271 3.10877 11.25 2.81202 11.25 2.5026C11.25 2.19318 11.1271 1.89644 10.9083 1.67765C10.6895 1.45885 10.3928 1.33594 10.0833 1.33594H1.91667C1.60725 1.33594 1.3105 1.45885 1.09171 1.67765C0.872916 1.89644 0.75 2.19318 0.75 2.5026C0.75 2.81202 0.872916 3.10877 1.09171 3.32756C1.3105 3.54635 1.60725 3.66927 1.91667 3.66927M10.0833 3.66927H1.91667M10.0833 3.66927V9.5026C10.0833 9.81202 9.96042 10.1088 9.74162 10.3276C9.52283 10.5464 9.22609 10.6693 8.91667 10.6693H3.08333C2.77391 10.6693 2.47717 10.5464 2.25838 10.3276C2.03958 10.1088 1.91667 9.81202 1.91667 9.5026V3.66927M4.83333 6.0026H7.16667'
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <defs>
        <filter
          id='filter0_i_4711_13524'
          x='0.148438'
          y='0.734375'
          width='11.7031'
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
            result='effect1_innerShadow_4711_13524'
          />
        </filter>
      </defs>
    </svg>
  );
};
