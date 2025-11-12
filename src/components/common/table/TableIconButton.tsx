import React from "react";

interface TableIconButtonProps {
  icon: React.ReactNode;
  className?: string;
}

export const TableIconButton = ({
  icon,
  className = "",
}: TableIconButtonProps) => {
  return (
    <div
      className={`w-7 h-7 bg-bg-table-header-icon-button flex items-center justify-center p-1 shadow-table-header-icon-button relative ${className}`}
      style={{
        borderRadius: "6px",
        border: "0.5px solid rgba(255, 255, 255, 0.1)",
        // boxShadow: "0px 0px 0px 1.5px #0000003D, 0px 1px 1px 0px #00000066",
      }}
    >
      {/* Gradient overlay for the top border */}
      <div
        className=' h-[0.5px] pointer-events-none'
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.2) 100%)",
        }}
      />
      {icon}
    </div>
  );
};
