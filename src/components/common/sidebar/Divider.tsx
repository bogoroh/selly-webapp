import React from "react";

export interface DividerProps {
  /** Divider orientation */
  orientation?: "horizontal" | "vertical";
  /** Divider thickness */
  thickness?: "thin" | "medium" | "thick";
  /** Divider color */
  color?: string;
  /** Custom class name */
  className?: string;
  /** Spacing around the divider */
  spacing?: "none" | "sm" | "md" | "lg";
}

export const Divider: React.FC<DividerProps> = ({
  orientation = "horizontal",
  thickness = "thin",
  color = "gray-700",
  className = "",
  spacing = "md",
}) => {
  const thicknessClasses = {
    thin: "h-px",
    medium: "h-0.5",
    thick: "h-1",
  };

  const spacingClasses = {
    none: "",
    sm: orientation === "horizontal" ? "my-1" : "mx-1",
    md: orientation === "horizontal" ? "my-2" : "mx-2",
    lg: orientation === "horizontal" ? "my-4" : "mx-4",
  };

  const orientationClasses = {
    horizontal: "w-full",
    vertical: "h-full",
  };

  return (
    <div
      className={`
        ${orientationClasses[orientation]}
        ${thicknessClasses[thickness]}
        ${spacingClasses[spacing]}
        bg-${color}
        ${className}
      `}
    />
  );
};
