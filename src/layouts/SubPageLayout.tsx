import BreadCrumb from "@/components/common/BreadCrumb";
import React from "react";

export const SubPageLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <BreadCrumb />
      {children}
    </div>
  );
};
