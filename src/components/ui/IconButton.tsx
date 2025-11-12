import React from "react";

interface IconButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  showBadge?: boolean;
  badgeColor?: string;
  variant?: "primary";
  background?: string;
}

const IconButton = ({
  background = "#FFFFFF0D",
  children,
  onClick,
  className = "",
  disabled = false,
  showBadge = false,
  badgeColor = "#FF4D6D",
  variant = "primary",
}: IconButtonProps) => {
  // Variant styles
  const variantStyles = {
    primary: {
      background: background,
      backgroundImage:
        "linear-gradient(0deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05)), linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.2) 330.26%)",
      boxShadow: "var(--shadow-icon-button)",
    },
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative
        w-9 h-9
        text-white
        flex items-center justify-center
        rounded-md
        p-0 px-2 py-2
        shadow-shadow-icon
        cursor-pointer
        transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      style={variantStyles[variant]}
    >
      {/* Badge indicator */}
      {showBadge && (
        <div
          className='absolute top-2 right-2 w-2 h-2 rounded-full'
          style={{ backgroundColor: badgeColor }}
        />
      )}

      {/* Icon content */}
      {children}
    </button>
  );
};

export default IconButton;
