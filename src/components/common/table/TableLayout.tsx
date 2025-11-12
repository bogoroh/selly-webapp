import React from "react";

export const TableLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='bg-background-table border border-border-table shadow-shadow-table rounded-[10px] w-full h-full p-4'>
      {children}
    </div>
  );
};
