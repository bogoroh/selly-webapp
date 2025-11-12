import React from "react";
import {
  MoonIcon,
  PersonIcon,
  SettingsIcon,
  FeedbackIcon,
  LogoutIcon,
  IntegrationIcon,
} from "../../../icons";
import type { UserProfile } from "../../../types/dashboardSidebar";
import Image from "next/image";
import { ToggleSwitch } from "./ToggleSwitch";
import { Divider } from "./Divider";

export interface UserProfileContentProps {
  userProfile: UserProfile;
  isDarkMode: boolean;
  onDarkModeToggle: (isDark: boolean) => void;
  onProfileClick?: () => void;
  onIntegrationsClick?: () => void;
  onSettingsClick?: () => void;
  onFeedbackClick?: () => void;
  onLogoutClick?: () => void;
}

export const UserProfileContent: React.FC<UserProfileContentProps> = ({
  userProfile,
  isDarkMode,
  onDarkModeToggle,
  onProfileClick,
  onIntegrationsClick,
  onSettingsClick,
  onFeedbackClick,
  onLogoutClick,
}) => {
  const SettingsItems = [
    {
      id: "profile",
      label: "Profile",
      icon: <PersonIcon size={16} className='text-gray-400' />,
      onClick: onProfileClick,
    },
    {
      id: "integrations",
      label: "Integrations",
      icon: <IntegrationIcon size={16} className='text-gray-400' />,
      onClick: onIntegrationsClick,
    },
    {
      id: "settings",
      label: "Settings",
      icon: <SettingsIcon size={16} className='text-gray-400' />,
      onClick: onSettingsClick,
    },
  ];

  const MenuItems = [
    {
      id: "feedback",
      label: "Feedback",
      icon: <FeedbackIcon size={16} className='text-gray-400' />,
      onClick: onFeedbackClick,
    },
    {
      id: "logout",
      label: "Log out",
      icon: <LogoutIcon size={16} className='text-gray-400' />,
      onClick: onLogoutClick,
    },
  ];

  return (
    <div className='p-0'>
      {/* User Information Section */}
      <div className='flex items-center justify-between p-2'>
        <div className='flex items-center space-x-3'>
          <Image
            src={userProfile.avatar}
            alt={userProfile.name}
            width={32}
            height={32}
            className='h-8 w-8 rounded-full object-cover'
          />
          <div>
            <h3 className='text-text-primary1 font-aeonik-trial font-normal text-sm leading-[140%] tracking-[0%] align-middle'>
              {userProfile.name}
            </h3>
            <p className='text-gray-400 font-aeonik-trial font-normal text-xs leading-[150%] tracking-[0%] align-middle'>
              {userProfile.role}
            </p>
          </div>
        </div>
        {/* light bg=#B3B6BB dark bg=#B3B6BB38*/}
        {/* light shadow=#FFFFFF40 dark shadow=#FFFFFF26 */}
        <div className='bg-[#B3B6BB] dark:bg-[#B3B6BB38] shadow-[inset_0px_-1px_2px_0px_#FFFFFF40,inset_0px_1px_2px_0px_#FFFFFF40] dark:shadow-[inset_0px_-1px_2px_0px_#FFFFFF26,inset_0px_1px_2px_0px_#FFFFFF26] text-white text-xs font-medium rounded-full w-[49px] h-[18px] px-[10px] flex items-center justify-center gap-3'>
          Basic
        </div>
      </div>

      {/* Menu Items Section */}
      <div>
        {/* Dark Mode Toggle */}
        <div className='flex items-center justify-between p-2'>
          <div className='flex items-center gap-[10px]'>
            <MoonIcon size={16} className='text-gray-400' />
            <span className='text-text-primary1 text-sm font-aeonik-trial font-normal leading-[140%] tracking-[0%]'>
              Darkmode
            </span>
          </div>
          <ToggleSwitch
            checked={isDarkMode}
            onChange={onDarkModeToggle}
            size='sm'
          />
        </div>
        <Divider
          color='[#EDEEF1]'
          spacing='md'
          className='w-[268px]! -mx-2 dark:bg-[#FFFFFF0A]'
        />

        {/* Settings Menu Items */}
        <div className='flex flex-col gap-[0px]'>
          {SettingsItems.map((item) => (
            <button
              key={item.id}
              onClick={item.onClick}
              className='w-full flex items-center gap-[10px] p-2 text-left hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors'
            >
              {item.icon}
              <span className='text-text-primary1 text-sm font-aeonik-trial font-normal leading-[140%] tracking-[0%]'>
                {item.label}
              </span>
            </button>
          ))}
        </div>

        {/* Divider */}
        <Divider
          color='[#EDEEF1]'
          spacing='md'
          className='w-[268px]! -mx-2 dark:bg-[#FFFFFF0A]'
        />

        {/* Other Menu Items */}
        <div className='flex flex-col gap-[10px]'>
          {MenuItems.map((item) => (
            <button
              key={item.id}
              onClick={item.onClick}
              className='w-full flex items-center gap-[10px] p-2 text-left hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors'
            >
              {item.icon}
              <span className='text-text-primary1 text-sm font-aeonik-trial font-normal leading-[140%] tracking-[0%]'>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Footer Section */}
      <div className='p-2'>
        <div className='flex items-center justify-between text-gray-500'>
          <span className='font-aeonik-trial text-text-secondary font-normal text-xs leading-[150%] tracking-[0%] align-middle'>
            V1.5.69
          </span>
          <span className='w-1 h-1 bg-text-secondary dark:bg-white  rounded-full'></span>
          <span className='font-aeonik-trial text-text-secondary font-normal text-xs leading-[150%] tracking-[0%] align-middle'>
            Terms & Conditions
          </span>
          <span className='w-1 h-1 bg-text-secondary dark:bg-white  rounded-full'></span>
          <span className='font-aeonik-trial text-text-secondary font-normal text-xs leading-[150%] tracking-[0%] align-middle'>
            Import
          </span>
        </div>
      </div>
    </div>
  );
};
