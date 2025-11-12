import React, { useEffect, useRef } from "react";
import { UserProfileContent } from "./UserProfileContent";
import type { UserProfile } from "../../../types/dashboardSidebar";

export interface UserProfilePopupProps {
  open: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  isDarkMode: boolean;
  onDarkModeToggle: (isDark: boolean) => void;
  onProfileClick?: () => void;
  onIntegrationsClick?: () => void;
  onSettingsClick?: () => void;
  onFeedbackClick?: () => void;
  onLogoutClick?: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement>;
}

export const UserProfilePopup: React.FC<UserProfilePopupProps> = ({
  open,
  onClose,
  userProfile,
  isDarkMode,
  onDarkModeToggle,
  onProfileClick,
  onIntegrationsClick,
  onSettingsClick,
  onFeedbackClick,
  onLogoutClick,
  triggerRef,
}) => {
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || !triggerRef?.current) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node) &&
        triggerRef?.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    // Position the popup relative to the trigger button
    const updatePosition = () => {
      if (popupRef.current && triggerRef?.current) {
        const triggerRect = triggerRef.current.getBoundingClientRect();
        const popup = popupRef.current;
        const viewport = {
          width: window.innerWidth,
          height: window.innerHeight,
        };

        // Calculate preferred position (above the button)
        let top = triggerRect.top - popup.offsetHeight - 8;
        let left = triggerRect.right - popup.offsetWidth + 7;

        // Check if popup would overflow above viewport
        if (top < 8) {
          // Position below the button instead
          top = triggerRect.bottom + 8;
        }

        // Check if popup would overflow to the left
        if (left < 8) {
          left = 15;
        }

        // Check if popup would overflow to the right
        if (left + popup.offsetWidth > viewport.width - 8) {
          left = viewport.width - popup.offsetWidth - 8;
        }

        // Check if popup would overflow below viewport
        if (top + popup.offsetHeight > viewport.height - 8) {
          top = viewport.height - popup.offsetHeight - 8;
        }

        // Ensure popup doesn't go above viewport
        if (top < 8) {
          top = 8;
        }

        // Ensure popup doesn't go below viewport
        if (top + popup.offsetHeight > viewport.height - 8) {
          top = viewport.height - popup.offsetHeight - 8;
        }

        // Apply the calculated position
        popup.style.top = `${top}px`;
        popup.style.left = `${left}px`;
        popup.style.right = "auto";
        popup.style.bottom = "auto";
      }
    };

    // Initial positioning with a small delay to ensure popup is rendered
    setTimeout(updatePosition, 0);

    // Update position on scroll/resize
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, onClose, triggerRef]);

  if (!open) return null;

  return (
    <div className='fixed inset-0 z-50'>
      {/* Invisible overlay for click outside detection */}
      <div className='fixed inset-0' />

      {/* Popup positioned above the trigger */}
      <div
        ref={popupRef}
        className='fixed z-50 w-[270px] bg-bg-secondary rounded-[8px]  shadow-[0px_38.79px_34.36px_-15.52px_#00000026,0px_1.1px_2.22px_0px_#5258660F,inset_0px_0px_15.52px_-9.97px_#00000026,0px_21.11px_22.22px_-10px_#000000A8] border-[1.11px] border-[#ECEDF0] dark:border-[#20242C] pt-1.5 pr-2 pb-1.5 pl-2 opacity-100'
      >
        <UserProfileContent
          userProfile={userProfile}
          isDarkMode={isDarkMode}
          onDarkModeToggle={onDarkModeToggle}
          onProfileClick={onProfileClick}
          onIntegrationsClick={onIntegrationsClick}
          onSettingsClick={onSettingsClick}
          onFeedbackClick={onFeedbackClick}
          onLogoutClick={onLogoutClick}
        />
      </div>
    </div>
  );
};
