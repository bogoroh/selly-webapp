import Image from "next/image";

export interface WorkspaceCardProps {
  workspaceName: string;
  appName: string;
  appImage: string;
  onClick?: () => void;
  className?: string;
}
export const WorkspaceCard = ({
  workspaceName,
  appName,
  appImage,
  onClick,
  className = "",
}: WorkspaceCardProps) => {
  const isDarkMode = true;
  return (
    <button
      onClick={onClick}
      className={`
        w-[212px] h-[59px] 
        flex items-center justify-between 
        px-[10px] py-[10px]
        rounded-[8px]
        border border-border-primary dark:border-0 
        hover:opacity-90
        transition-opacity duration-200
        bg-sidebar-highlight dark:bg-sidebar-highlight-dark 
        ${isDarkMode ? "workspace-card-shadow" : "workspace-card-shadow-light"}
        
        ${className}
      `}
    >
      <div className='flex items-center space-x-2'>
        <div className='w-[36px] h-[36px] overflow-hidden'>
          <Image
            src={appImage}
            alt='App logo'
            width={36}
            height={36}
            className='w-[36px] h-[36px]'
          />
        </div>
        <div className='text-left'>
          <div className='text-xs leading-[150%] tracking-[0%] text-[#868C98] dark:text-[#8F8F8F] font-aeonik-trial font-normal'>
            {workspaceName}
          </div>
          <div className='font-aeonik font-normal text-sm leading-[140%] tracking-[0%] text-sidebar-highlight-text dark:text-sidebar-highlight-text-dark'>
            {appName}
          </div>
        </div>
      </div>
    </button>
  );
};
