type ActionButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  width?: string;
  height?: string;
};
export const ActionButton = ({
  children,
  onClick,
  width = "w-[26px]",
  height = "h-[26px]",
}: ActionButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`bg-background-action-button shadow-action-button rounded-[6px] ${width} ${height} flex items-center justify-center [&>svg]:w-[14px] [&>svg]:h-[14px] [&>svg]:stroke-[1.3px] hover:opacity-90 active:scale-95 transition-all duration-200`}
    >
      {children}
    </button>
  );
};
