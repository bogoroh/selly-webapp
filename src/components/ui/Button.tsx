import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  width?: "fit" | "full";
  disabled?: boolean;
  className?: string;

  borderAlpha?: number;
  borderThickness?: number;
  borderRadius?: number;

  variant?: "primary" | "secondary";
  buttonTextClassName?: string;
};

const Button = ({
  children,
  onClick,
  width = "fit",
  disabled = false,
  className = "",
  borderAlpha = 0.18,
  borderThickness = 1,
  borderRadius = 10,
  variant = "primary",
  buttonTextClassName = "",
}: ButtonProps) => {
  const outerRadius = `${borderRadius}px`;

  /** PRIMARY (as-is) **/
  const primaryWrapperStyle: React.CSSProperties = {
    background:
      "linear-gradient(180deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0) 100%)",
  };

  const primaryButtonStyle: React.CSSProperties = {
    backgroundColor: "#8AD9FF", // primary color
    backgroundImage: [
      "linear-gradient(180deg, rgba(0,0,0,0.18) 0%, #000 100%)",
      "linear-gradient(317.25deg, rgba(255,255,255,0) 27.75%, rgba(255,255,255,0.15) 39.82%, rgba(255,255,255,0) 49.83%)",
      "linear-gradient(313.75deg, rgba(255,255,255,0) 53.3%, rgba(255,255,255,0.15) 69.5%, rgba(255,255,255,0) 82.93%)",
    ].join(","),
    backgroundBlendMode: "overlay, overlay, overlay",
    boxShadow: "0px 1px 2px 0px rgba(37,62,167,0.48)",
  };

  /** SECONDARY (gradient stroke + blur + dual shadows) **/
  const secondaryWrapperStyle: React.CSSProperties = {
    background: "transparent",
  };

  const secondaryButtonStyle: React.CSSProperties = {
    backgroundImage: [
      "linear-gradient(0deg, rgba(255,255,255,0.02), rgba(255,255,255,0.02))",
      "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 100%)",
    ].join(","),
    borderRadius: outerRadius,
    position: "relative",
    overflow: "visible", // Changed from "hidden" to allow outer shadow
    // Outer shadow should be visible
    boxShadow: "0px 4px 4px 0px rgba(0,0,0,0.25)",
  };

  const wrapperStyle =
    variant === "primary" ? primaryWrapperStyle : secondaryWrapperStyle;
  const buttonStyle =
    variant === "primary" ? primaryButtonStyle : secondaryButtonStyle;

  return (
    <div
      className={` ${width === "full" ? "w-full" : "w-fit"}
        inline-block rounded-[10px] transition
        ${disabled ? "" : "cursor-pointer active:cursor-pointer"}
      `}
      style={{ borderRadius: outerRadius, ...wrapperStyle }}
    >
      <button
        onClick={onClick}
        disabled={disabled}
        className={`
          relative overflow-hidden
          ${width === "full" ? "w-full" : "w-fit"}
          px-6 py-2 rounded-[10px] font-normal text-white transition tex-sm
          ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
          ${className}
        `}
        style={{ borderRadius: outerRadius, ...buttonStyle }}
      >
        {variant === "secondary" && (
          <>
            {/* Gradient border ring */}
            <span
              className='pointer-events-none absolute inset-0 rounded-[10px]'
              style={{
                borderRadius: outerRadius,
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

            {/* Inset shadow - needs to be on top of background but below content */}
            <span
              className='pointer-events-none absolute inset-0 rounded-[10px]'
              style={{
                borderRadius: outerRadius,
                boxShadow: "inset 0px -4px 14px 0px rgba(255,255,255,0.1)",
                zIndex: 0,
              }}
            />
          </>
        )}

        {/* Button content */}
        {/* <div className={`relative z-10 text-sm ${buttonTextClassName}`}> */}
        {children}
        {/* </div> */}
      </button>
    </div>
  );
};

export default Button;
