import React from "react";

type ChatBubbleIconProps = {
  className?: string;
  size?: number;
};

export const ChatBubbleIcon = ({
  className = "",
  size = 15,
}: ChatBubbleIconProps) => {
  return (
    <svg
      width={size}
      height={size - 1} // 14 for 15 size
      viewBox='0 0 15 14'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
    >
      <path
        d='M4.08333 4.08333H9.41667M4.08333 6.75H8.08333M7.08333 11.75L6.75 12.0833L4.75 10.0833H2.75C2.21957 10.0833 1.71086 9.87262 1.33579 9.49755C0.960714 9.12247 0.75 8.61377 0.75 8.08333V2.75C0.75 2.21957 0.960714 1.71086 1.33579 1.33579C1.71086 0.960714 2.21957 0.75 2.75 0.75H10.75C11.2804 0.75 11.7891 0.960714 12.1642 1.33579C12.5393 1.71086 12.75 2.21957 12.75 2.75V6.41667M9.41667 10.75H13.4167M11.4167 8.75V12.75'
        stroke='#CDD0D5'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export default ChatBubbleIcon;
