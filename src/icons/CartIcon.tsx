interface CartIconProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

export const CartIcon = ({
  size = 14,
  strokeWidth = 1.2,
  color = "#35BB89",
  className = "",
}: CartIconProps) => {
  return (
    <svg
      width={size}
      height='12'
      viewBox='0 0 14 12'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <g filter='url(#filter0_i_4711_6231)'>
        <path
          d='M1.16797 0.75H1.7513C2.06072 0.75 2.35747 0.872916 2.57626 1.09171C2.79505 1.3105 2.91797 1.60725 2.91797 1.91667V7.75C2.91797 8.05942 3.04088 8.35616 3.25968 8.57496C3.47847 8.79375 3.77522 8.91667 4.08464 8.91667H12.8346M5.2513 4.25C5.2513 3.78587 5.43568 3.34075 5.76386 3.01256C6.09205 2.68437 6.53717 2.5 7.0013 2.5H9.33464C9.79876 2.5 10.2439 2.68437 10.5721 3.01256C10.9003 3.34075 11.0846 3.78587 11.0846 4.25V5.41667C11.0846 5.8808 10.9003 6.32591 10.5721 6.6541C10.2439 6.98229 9.79876 7.16667 9.33464 7.16667H7.0013C6.53717 7.16667 6.09205 6.98229 5.76386 6.6541C5.43568 6.32591 5.2513 5.8808 5.2513 5.41667V4.25ZM4.08464 10.0833C4.08464 10.3928 4.20755 10.6895 4.42634 10.9083C4.64514 11.1271 4.94188 11.25 5.2513 11.25C5.56072 11.25 5.85747 11.1271 6.07626 10.9083C6.29505 10.6895 6.41797 10.3928 6.41797 10.0833C6.41797 9.77391 6.29505 9.47717 6.07626 9.25838C5.85747 9.03958 5.56072 8.91667 5.2513 8.91667C4.94188 8.91667 4.64514 9.03958 4.42634 9.25838C4.20755 9.47717 4.08464 9.77391 4.08464 10.0833ZM9.33464 10.0833C9.33464 10.3928 9.45755 10.6895 9.67634 10.9083C9.89514 11.1271 10.1919 11.25 10.5013 11.25C10.8107 11.25 11.1075 11.1271 11.3263 10.9083C11.5451 10.6895 11.668 10.3928 11.668 10.0833C11.668 9.77391 11.5451 9.47717 11.3263 9.25838C11.1075 9.03958 10.8107 8.91667 10.5013 8.91667C10.1919 8.91667 9.89514 9.03958 9.67634 9.25838C9.45755 9.47717 9.33464 9.77391 9.33464 10.0833Z'
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </g>
      <defs>
        <filter
          id='filter0_i_4711_6231'
          x='0.566406'
          y='0.148438'
          width='12.8672'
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
            result='effect1_innerShadow_4711_6231'
          />
        </filter>
      </defs>
    </svg>
  );
};
