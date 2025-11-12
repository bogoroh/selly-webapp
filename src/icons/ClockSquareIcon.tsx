interface ClockSquareIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const ClockSquareIcon = ({
  size = 13,
  strokeWidth = 1.2,
  color = "#F0BD38",
  className = "",
}: ClockSquareIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 13 13'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <g filter='url(#filter0_i_4711_4991)'>
        <path
          d='M11.25 6C11.25 4.96165 10.9421 3.94662 10.3652 3.08326C9.78834 2.2199 8.9684 1.54699 8.00909 1.14963C7.04978 0.752275 5.99418 0.648307 4.97578 0.85088C3.95738 1.05345 3.02192 1.55347 2.28769 2.28769C1.55347 3.02192 1.05345 3.95738 0.85088 4.97578C0.648307 5.99418 0.752275 7.04978 1.14963 8.00909C1.54699 8.9684 2.2199 9.78834 3.08326 10.3652C3.94662 10.9421 4.96165 11.25 6 11.25M6 3.08333V6L6.58333 6.58333M8.33333 8.33333H11.8333V11.8333H8.33333V8.33333Z'
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <defs>
        <filter
          id='filter0_i_4711_4991'
          x='0.148438'
          y='0.148438'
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
            result='effect1_innerShadow_4711_4991'
          />
        </filter>
      </defs>
    </svg>
  );
};
