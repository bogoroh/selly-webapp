"use client";
import React, { useState } from "react";
import { NotificationGroup } from "@/constant";
import { StackedNotifications } from "../notification/StackedNotifications";
import { SegmentedButtonGroup } from "../SegmentedButtonGroup";

export function NotificationsPanel({
  notifications = [],
  activeTab = "unread",
  onTabChange,
  onMarkAll,
}: {
  notifications?: NotificationGroup[];
  activeTab?: "unread" | "read" | "archived";
  onTabChange?: (t: "unread" | "read" | "archived") => void;
  onMarkAll?: () => void;
}) {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(
    {}
  );

  const toggleGroupExpansion = (groupDate: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [groupDate]: !prev[groupDate],
    }));
  };

  // Filter notifications based on active tab
  const filteredNotifications = notifications
    .map((group) => ({
      ...group,
      notifications: group.notifications.filter((notif) => {
        if (activeTab === "unread") return notif.unread && !notif.archived;
        if (activeTab === "read") return !notif.unread && !notif.archived;
        if (activeTab === "archived") return notif.archived;
        return true;
      }),
    }))
    .filter((group) => group.notifications.length > 0);

  return (
    <div className='w-[480px] bg-notif-panel rounded-xl border border-notif-border shadow-notif-panel space-y-4 p-6'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <h2 className='text-lg font-semibold text-notif-title'>
          Notifications
        </h2>
        <button
          className='text-sm font-medium text-notif-mark-all hover:opacity-90 transition-opacity'
          onClick={onMarkAll}
        >
          Mark all read
        </button>
      </div>

      {/* Tabs */}
      <SegmentedButtonGroup
        options={["unread", "read", "archived"]}
        value={activeTab!}
        onChange={(value) =>
          onTabChange?.(value as "unread" | "read" | "archived")
        }
      />

      {/* Notifications List */}
      <div className='space-y-6 max-h-[600px] overflow-y-auto custom-scrollbar'>
        {filteredNotifications.length === 0 ? (
          <div className='text-center py-8'>
            <p className='text-sm text-text-secondary'>No notifications</p>
          </div>
        ) : (
          filteredNotifications.map((group) => (
            <div key={group.date} className='space-y-4'>
              {/* Date Header */}
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <h3 className='text-sm text-text-notif-day font-normal'>
                    {group.date}
                  </h3>
                  <div className='w-5 h-5 bg-bg-notif-count rounded-full flex items-center justify-center text-xs text-text-notif-count'>
                    {group.notifications.length}
                  </div>
                  {/* <p className='text-xs text-text-secondary'>
                    ({group.notifications.length})
                  </p> */}
                </div>
                {group.notifications.length > 1 && (
                  <button
                    onClick={() => toggleGroupExpansion(group.date)}
                    className='text-sm text-notif-mark-all cursor-pointer hover:opacity-80 transition-opacity'
                  >
                    {expandedGroups[group.date] ? "Collapse" : "See all"}
                  </button>
                )}
              </div>

              {/* Stacked Notifications */}
              <StackedNotifications
                notifications={group.notifications}
                maxStack={3}
                isExpanded={expandedGroups[group.date]}
                onToggleExpand={() => toggleGroupExpansion(group.date)}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
