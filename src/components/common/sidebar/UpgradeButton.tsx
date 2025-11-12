import { UpgradeBadgeIcon } from "../../../icons";

export interface UpgradeButtonProps {
  onUpgrade?: () => void;
  className?: string;
}

export const UpgradeButton = ({
  onUpgrade,
  className = "",
}: UpgradeButtonProps) => {
  const isDark = true;

  return (
    <button
      onClick={onUpgrade}
      className={`flex items-center justify-between transition-colors overflow-hidden ${className}`}
      style={{
        width: "212px",
        height: "66px",
        borderRadius: "8px",
        ...(isDark
          ? {
              // ✅ Dark mode style
              background: "linear-gradient(180deg, #1E1E1E 0%, #141414 100%)",
              boxShadow:
                "0px 1px 4px rgba(0,0,0,0.6), inset 0px 1px 0px rgba(255,255,255,0.05)",
              border: "none", // remove wrong glowing border
            }
          : {
              // ✅ Light mode style
              border: "1px solid transparent",
              background:
                "linear-gradient(180deg, rgba(245,248,255,0) 0%, #F5F8FF 100%) padding-box, linear-gradient(180deg, rgba(111,208,255,0) 0%, #6FD0FF 100%) border-box",
              boxShadow: "0px 0px 0px 2px #6FD0FF3D, 0px 1px 1px 0px #6FD0FF66",
            }),
      }}
    >
      <div className='flex items-center justify-between w-full bg-[#F5F8FF] dark:bg-transparent  py-[12px] px-[14px]'>
        <div className='flex flex-col text-left space-y-1'>
          <div
            className={`font-aeonik font-normal text-sm leading-[140%] ${
              isDark ? "text-white" : "text-sidebar-highlight-text"
            }`}
          >
            Upgrade to Pro
          </div>
          <div
            className={`font-aeonik font-normal text-xs leading-[150%] ${
              isDark ? "text-gray-400" : "text-sidebar-text"
            }`}
          >
            Get full automation tools.
          </div>
        </div>
        <div className={isDark ? "text-white" : "text-[#6FD0FF]"}>
          <UpgradeBadgeIcon size={25} />
        </div>
      </div>
    </button>
  );
};
