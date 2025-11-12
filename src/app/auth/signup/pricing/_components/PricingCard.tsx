import { ReactNode } from "react";

interface PricingCardProps {
  children: ReactNode;
  variant?: "free" | "paid";
}

const PricingCard = ({ children, variant = "free" }: PricingCardProps) => {
  // Border gradient class based on variant
  const borderGradientClass =
    variant === "paid" ? "bg-border-gradient-paid" : "bg-border-gradient-free";

  return (
    <div
      className='w-full h-full p-1 rounded-[18.24px] backdrop-blur-pricing'
      style={{
        border: "1.3px solid #FFFFFF17",
      }}
    >
      <div
        className='xl:min-w-[266px] w-full h-full rounded-[14.33px] p-4 backdrop-blur-pricing relative overflow-hidden'
        style={{
          background:
            variant === "free"
              ? "linear-gradient(0deg, rgba(17, 19, 39, 0.22), rgba(17, 19, 39, 0.22)), linear-gradient(180deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0) 100%)"
              : "var(--pricing-card-bg)",
          boxShadow:
            variant === "free"
              ? "0px 5.21px 5.21px 0px #00000040, 0px -5.21px 18.24px 0px #FFFFFF1A inset"
              : "var(--pricing-card-shadow-1), var(--pricing-card-shadow-2)",
        }}
      >
        {/* Blue glow effect for paid variant */}
        {variant === "paid" && (
          <div
            className='absolute -top-24 -left-24 w-[400px] h-[400px] pointer-events-none opacity-[0.35]'
            style={{
              background:
                "radial-gradient(circle at top left, #0F52CB 0%, rgba(15, 82, 203, 0.6) 30%, rgba(15, 82, 203, 0.3) 55%, transparent 80%)",
              filter: "blur(80px)",
            }}
          />
        )}

        {/* Gradient border using pseudo-element */}
        <div
          className={`absolute inset-0 rounded-[14.33px] pointer-events-none ${borderGradientClass}`}
          style={{
            padding: "1.04px",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
        {children}
      </div>
    </div>
  );
};

export default PricingCard;
