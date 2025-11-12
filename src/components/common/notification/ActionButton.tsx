import React from "react";

type ActionButtonProps = {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
};

export const ActionButton = ({
  variant = "primary",
  children,
  onClick,
  className = "",
}: ActionButtonProps) => {
  const baseStyles =
    "cursor-pointer px-4 py-[6px] rounded-lg text-sm font-medium w-fit transition-all duration-150 hover:opacity-90 active:scale-95 active:opacity-80";

  const variantStyles = {
    primary: "notif-btn-primary text-white",
    secondary: "notif-btn-secondary text-white",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
