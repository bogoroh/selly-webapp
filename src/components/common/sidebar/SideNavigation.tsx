import { forwardRef, useState, useRef, useEffect } from 'react';
import { WorkspaceCard } from './WorkspaceCard';
import { UpgradeButton } from './UpgradeButton';
import { SearchInput } from './SearchInput';
import { VerifyBadge } from '../../../icons';
import { Separator } from './Separator';
import { UserProfilePopup } from './UserProfilePopup';
import { SearchModal } from '@/components/ui/search';
import type { NavSection, UserProfile } from '../../../types/dashboardSidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAtom } from 'jotai';
import { isDarkModeAtom } from '@/jotai/sidebar/theme';
import { searchModalOpenAtom } from '@/jotai/sidebar/search';
import { userProfilePopupOpenAtom } from '@/jotai/sidebar/profile';

export interface SideNavigationProps {
  appName: string;
  workspaceName: string;
  appImage: string;
  onWorkspaceClick?: () => void;
  onUpgrade?: () => void;
  sections: NavSection[];
  userProfile: UserProfile;
  onProfileClick?: () => void;
  onIntegrationsClick?: () => void;
  onSettingsClick?: () => void;
  onFeedbackClick?: () => void;
  onLogoutClick?: () => void;
  className?: string;
}
export const SideNavigation = forwardRef<
  HTMLButtonElement,
  SideNavigationProps
>(
  ({
    appName,
    workspaceName,
    appImage,
    sections,
    userProfile,
    onUpgrade,
    onProfileClick,
    onIntegrationsClick,
    onSettingsClick,
    onFeedbackClick,
    onLogoutClick,
    className = '',
  }) => {
    const [isDarkMode, setIsDarkMode] = useAtom(isDarkModeAtom);
    const [isUserProfilePopupOpen, setIsUserProfilePopupOpen] = useAtom(
      userProfilePopupOpenAtom
    );
    const [isSearchModalOpen, setIsSearchModalOpen] =
      useAtom(searchModalOpenAtom);
    const userProfileRef = useRef<HTMLButtonElement>(null);
    const pathname = usePathname();

    // Initialize dark mode on mount
    useEffect(() => {
      if (isDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }, []);

    // Handle dark mode toggle
    const handleDarkModeToggle = (isDark: boolean) => {
      setIsDarkMode(isDark);
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };
    return (
      <div
        className={`h-screen flex flex-col transition-colors duration-200 w-[240px] pt-4 pr-3 pb-4 pl-4 gap-6 bg-sidebar-bg dark:bg-sidebar-bg-dark border-r border-sidebar-border dark:border-sidebar-border-dark ${className}`}
      >
        <div>
          <WorkspaceCard
            workspaceName={workspaceName}
            appName={appName}
            appImage={appImage}
            onClick={() => {}}
          />
        </div>

        <SearchInput
          placeholder="Search..."
          onChange={() => {}}
          onClick={() => setIsSearchModalOpen(true)}
          shortcut="⌘K"
        />

        {/* Search Modal */}
        <SearchModal
          open={isSearchModalOpen}
          onOpenChange={setIsSearchModalOpen}
        />
        <div className="flex-1 overflow-y-auto flex flex-col gap-6 scroll-smooth sidebar-scroll">
          {sections.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              <h3 className="text-xs mb-2 px-3 font-aeonik font-normal uppercase text-sidebar-text leading-[150%] tracking-[0%]">
                {section.title}
              </h3>
              <nav className="space-y-2">
                {section.items.map((item) => {
                  const isSelected = pathname === item.path;
                  return (
                    <Link
                      href={item.path || ''}
                      key={item.id}
                      className={`w-[99%] ml-[0.5%] flex items-center space-x-3 px-3 py-2 rounded-[8px] text-sm font-aeonik transition-colors ${
                        isSelected
                          ? `nav-item-selected text-sidebar-highlight-text ${
                              isDarkMode
                                ? 'nav-item-selected-dark shadow-[0px_0px_0px_1px_#FFFFFF26,0px_4px_12px_-5px_#000000A8]'
                                : 'nav-item-selected-light bg-[#fff] shadow-[0px_0px_0px_1px_#071D2E1A,0px_2px_2px_0px_#071D2E0F]'
                            }`
                          : `bg-transparent hover:bg-sidebar-highlight text-sidebar-text  ${
                              isDarkMode
                                ? 'hover:shadow-[0px_0px_0px_1px_#FFFFFF26,0px_4px_12px_-5px_#000000A8]'
                                : 'hover:shadow-[0px_0px_0px_1px_#071D2E1A,0px_2px_2px_0px_#071D2E0F]'
                            } `
                      }`}
                    >
                      <div className="flex-shrink-0 w-4 h-4">{item.icon}</div>
                      <span className="text-sm font-aeonik font-normal leading-[140%] tracking-[0%] flex-1 text-left">
                        {item.label}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

        <div>
          <UpgradeButton onUpgrade={onUpgrade} />
        </div>

        <div>
          <Separator />
          <button
            ref={userProfileRef}
            onClick={() => {
              setIsUserProfilePopupOpen(!isUserProfilePopupOpen);
            }}
            className={`${
              isUserProfilePopupOpen
                ? 'bg-sidebar-highlight  shadow-[0px_0px_0px_1px_#FFFFFF26,0px_4px_12px_-5px_#000000A8]'
                : ''
            } hover:shadow-[0px_0px_0px_1px_#FFFFFF26,0px_4px_12px_-5px_#000000A8] w-full flex items-center mt-4 space-x-2 px-2.5 py-[9px] hover:bg-sidebar-highlight rounded-[8px] transition-colors`}
          >
            <img
              src={userProfile.avatar}
              alt={userProfile.name}
              className="h-8 w-8 rounded-full object-cover overflow-hidden my-0.5"
            />
            <div className="flex-1 text-left">
              <div className="flex items-center space-x-1">
                <span className="font-aeonik font-normal text-sm text-sidebar-highlight-text">
                  {userProfile.name}
                </span>
                {userProfile.isVerified && (
                  <VerifyBadge className="text-[#00E0FF]" />
                )}
              </div>
              <div className="font-aeonik text-xs text-sidebar-text">
                {userProfile.role}
              </div>
            </div>
            <svg
              className="h-4 w-4 text-sidebar-text"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        <UserProfilePopup
          open={isUserProfilePopupOpen}
          onClose={() => setIsUserProfilePopupOpen(false)}
          userProfile={userProfile}
          isDarkMode={isDarkMode}
          onDarkModeToggle={handleDarkModeToggle}
          onProfileClick={onProfileClick}
          onIntegrationsClick={onIntegrationsClick}
          onSettingsClick={onSettingsClick}
          onFeedbackClick={onFeedbackClick}
          onLogoutClick={onLogoutClick}
          triggerRef={userProfileRef as React.RefObject<HTMLButtonElement>}
        />
      </div>
    );
  }
);

SideNavigation.displayName = 'SideNavigation';
