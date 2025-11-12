import React from "react";

interface BadgeProps {
  text: string;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ text, className = "" }) => {
  return (
    <div
      className={` inline-block relative overflow-visible w-fit h-fit px-2 py-2 text-[10px] rounded-[6px] font-normal text-white bg-gradient-to-b from-white/[0.02] to-white/[0.02] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] ${className}`}
    >
      {/* Gradient border ring */}
      <span
        className='pointer-events-none absolute inset-0 rounded-[6px]'
        style={{
          padding: "1px",
          background:
            "linear-gradient(180.51deg, rgba(255,255,255,0.4) 0.44%, rgba(255,255,255,0) 113.33%)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          transform: "translateZ(0)",
          willChange: "transform",
          filter: "blur(0.5px)",
          WebkitFilter: "blur(0.5px)",
        }}
      />

      {/* Inset shadow */}
      <span className='pointer-events-none absolute inset-0 rounded-[6px] shadow-[inset_0px_-4px_14px_0px_rgba(255,255,255,0.1)]' />

      {/* Badge content */}
      {/* <span className='relative z-10'> */}
      {text}
      {/* </span> */}
    </div>
  );
};

export default Badge;
