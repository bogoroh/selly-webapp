"use client";
import React, { useState } from "react";
import { NotificationCard } from "./NotificationCard";
import { X } from "lucide-react";
import { Notification } from "@/constant";

type StackedNotificationsProps = {
  notifications: Notification[];
  maxStack?: number;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
};

export const StackedNotifications = ({
  notifications,
  maxStack = 10,
  isExpanded = false,
  onToggleExpand,
}: StackedNotificationsProps) => {
  const [visibleNotifications, setVisibleNotifications] =
    useState(notifications);

  const handleDismiss = (notificationId: string) => {
    setVisibleNotifications((prev) =>
      prev.filter((n) => n.id !== notificationId)
    );
  };

  if (visibleNotifications.length === 0) {
    return (
      <div className='text-center py-8'>
        <p className='text-sm text-text-secondary'>No notifications</p>
      </div>
    );
  }

  // Expanded view - show all notifications in column
  if (isExpanded) {
    return (
      <div className='space-y-3'>
        {visibleNotifications.map((notification) => (
          <div
            key={notification.id}
            className='relative transition-all duration-300 notif-card-border rounded-[9px] shadow-notif-card'
            style={{
              backgroundColor: "#303031",
            }}
          >
            {notification.type === "shipping_status" && (
              <button
                onClick={() => handleDismiss(notification.id)}
                className='absolute top-4 right-4 z-10 w-6 h-6 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors'
              >
                <X className='w-4 h-4 text-white' />
              </button>
            )}

            <NotificationCard
              type={notification.type}
              unread={notification.unread}
              platformImage={notification.platformImage}
              platformAlt={notification.platform}
              title={notification.title}
              time={notification.time}
              shippingStatus={notification.shippingStatus}
              messagePreview={notification.messagePreview}
              actions={notification.actions?.map((action) => ({
                ...action,
                onClick:
                  action.id === "ignore"
                    ? () => handleDismiss(notification.id)
                    : action.onClick,
              }))}
            />
          </div>
        ))}
      </div>
    );
  }

  // Stacked view - show only top card with stack indicators
  const currentNotification = visibleNotifications[0];
  const remainingCount = Math.min(
    visibleNotifications.length - 1,
    maxStack - 1
  );

  return (
    <div className='relative' style={{ paddingTop: `${remainingCount * 4}px` }}>
      {/* Stack indicators - only top edges visible, positioned ABOVE main card */}
      {[...Array(remainingCount)].map((_, index) => {
        const reverseIndex = remainingCount - 1 - index;
        const offset = reverseIndex * -4;
        const scale = 1 - (reverseIndex + 1) * 0.02;

        return (
          <div
            key={`stack-${index}`}
            className='absolute left-0 w-full notif-card-border rounded-[9px] transition-all duration-300'
            style={{
              top: `${offset}px`,
              transform: `scale(${scale})`,
              transformOrigin: "top center",
              zIndex: index,
              height: "20px",
              pointerEvents: "none",
              backgroundColor: "#303031",
            }}
          />
        );
      })}

      {/* Actual notification card */}
      <div
        className='relative transition-all duration-300 notif-card-border rounded-[9px] shadow-notif-card'
        style={{
          zIndex: maxStack,
          backgroundColor: "#303031",
        }}
      >
        {currentNotification.type === "shipping_status" && (
          <button
            onClick={() => handleDismiss(currentNotification.id)}
            className='absolute top-4 right-4 z-10 w-6 h-6 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors'
          >
            <X className='w-4 h-4 text-white' />
          </button>
        )}

        <NotificationCard
          type={currentNotification.type}
          unread={currentNotification.unread}
          platformImage={currentNotification.platformImage}
          platformAlt={currentNotification.platform}
          title={currentNotification.title}
          time={currentNotification.time}
          shippingStatus={currentNotification.shippingStatus}
          messagePreview={currentNotification.messagePreview}
          actions={currentNotification.actions?.map((action) => ({
            ...action,
            onClick:
              action.id === "ignore"
                ? () => handleDismiss(currentNotification.id)
                : action.onClick,
          }))}
        />
      </div>
    </div>
  );
};
