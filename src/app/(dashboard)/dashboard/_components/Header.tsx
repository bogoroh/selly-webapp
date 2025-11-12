"use client";
import React, { useState, useRef, useEffect } from "react";
import IconButton from "@/components/ui/IconButton";
import { Plus } from "lucide-react";
import { MessageIcon, BellIcon } from "@/icons";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { sampleNotifications } from "@/constant";
import { NotificationsPanel } from "@/components/common/notification/NotificationsPanel";
import { ChatModal } from "@/components/common/chat/ChatModal";

const Header = ({
  title,
  description,
  onMessageClick,
  onAddNewClick,
  actionButton = true,
  actionButtonText = "Add New",
}: {
  title: string;
  description: string;
  onMessageClick?: () => void;
  onAddNewClick?: () => void;
  actionButton?: boolean;
  actionButtonText?: string;
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [notificationTab, setNotificationTab] = useState<
    "unread" | "read" | "archived"
  >("unread");
  const notificationRef = useRef<HTMLDivElement>(null);

  const handleMessageClick = () => {
    if (onMessageClick) {
      onMessageClick();
    } else {
      setShowChatModal(true);
    }
  };

  // Handle click outside to close notifications panel
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    };

    if (showNotifications) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showNotifications]);

  return (
    <header className='flex justify-between items-center'>
      {/* Left side */}
      <div className='flex flex-col gap-2'>
        <h1 className='text-xl text-text-primary'>{title}</h1>
        <p className='text-sm font-normal text-soft400'>{description}</p>
      </div>

      {/* Right side */}
      <div className='flex gap-2 items-center relative'>
        {/* Messages Button */}
        <IconButton className='w-9 h-9' onClick={handleMessageClick}>
          <MessageIcon size={16} />
        </IconButton>

        {/* Notifications Button */}
        <div className='relative' ref={notificationRef}>
          <IconButton
            className='w-9 h-9'
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <BellIcon size={14} />
          </IconButton>

          {showNotifications && (
            <div className='absolute top-full right-0 mt-2 z-50'>
              <NotificationsPanel
                notifications={sampleNotifications}
                activeTab={notificationTab}
                onTabChange={setNotificationTab}
                onMarkAll={() => console.log("Mark all as read")}
              />
            </div>
          )}
        </div>

        {/* Add New Button */}
        {actionButton && (
          <SecondaryButton
            className='inline-flex items-center justify-center gap-2 !px-2'
            onClick={onAddNewClick}
          >
            <Plus className='w-4 h-4' />
            {actionButtonText}
          </SecondaryButton>
        )}
      </div>

      {/* Chat Modal */}
      <ChatModal open={showChatModal} onOpenChange={setShowChatModal} />
    </header>
  );
};

export default Header;
