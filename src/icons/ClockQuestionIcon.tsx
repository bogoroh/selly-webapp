interface ClockQuestionIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const ClockQuestionIcon = ({
  size = 12,
  strokeWidth = 1.2,
  color = "#F0BD38",
  className = "",
}: ClockQuestionIconProps) => {
  return (
    <svg
      width={size}
      height='13'
      viewBox='0 0 12 13'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <g filter='url(#filter0_i_4711_24149)'>
        <path
          d='M11.2354 5.60894C11.1531 4.50742 10.7255 3.45991 10.0134 2.6155C9.30134 1.77108 8.34106 1.17278 7.26924 0.905736C6.19742 0.638692 5.06867 0.716515 4.04364 1.12813C3.01861 1.53974 2.14952 2.26417 1.56006 3.19833C0.970592 4.13248 0.690785 5.22876 0.760457 6.33115C0.830129 7.43353 1.24573 8.48586 1.94811 9.33837C2.6505 10.1909 3.60388 10.8001 4.67257 11.0794C5.74127 11.3587 6.87083 11.2938 7.9005 10.8939M6 3.08305V5.99971L7.16667 7.16638M10.0833 11.833V11.8389M10.0833 10.0831C10.3448 10.0822 10.5985 9.99368 10.8037 9.83161C11.009 9.66954 11.1539 9.4433 11.2153 9.18911C11.2768 8.93492 11.2511 8.66747 11.1426 8.42957C11.034 8.19166 10.8488 7.99705 10.6165 7.87689C10.3844 7.75801 10.119 7.72115 9.8633 7.77231C9.60763 7.82346 9.37679 7.95962 9.20833 8.15864'
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <defs>
        <filter
          id='filter0_i_4711_24149'
          x='0.148438'
          y='0.148438'
          width='11.6992'
          height='13.2891'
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
            result='effect1_innerShadow_4711_24149'
          />
        </filter>
      </defs>
    </svg>
  );
};
