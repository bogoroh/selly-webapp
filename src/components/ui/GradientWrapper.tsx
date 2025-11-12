import React from "react";
import Button from "@/components/ui/Button";

const ButtonWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='min-w-full rounded-[10px] p-1 relative antialiased'>
      <div
        className='absolute inset-0 rounded-[10px] pointer-events-none'
        style={{
          padding: "1px",
          background:
            "linear-gradient(0deg, rgba(138, 217, 255, 0.2), rgba(138, 217, 255, 0.2)), linear-gradient(299.74deg, rgba(79, 185, 232, 0) 79.8%, #4FB9E8 92.93%)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          transform: "translateZ(0)",
          backfaceVisibility: "hidden",
          WebkitFontSmoothing: "antialiased",
        }}
      />
      {children}
    </div>
  );
};

export default ButtonWrapper;
