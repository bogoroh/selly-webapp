import Image from "next/image";
import React from "react";
import { ActionButton } from "./ActionButton";
import { StatusBadge } from "../StatusBadge";
import { ArrowRightIcon } from "@/icons";

type NotificationCardProps = {
  type: "sale" | "shipping_status" | "message";
  unread?: boolean;
  platformImage: string;
  platformAlt: string;
  title: string;
  time: string;
  shippingStatus?: {
    from: string;
    to: string;
    fromLabel?: string;
    toLabel?: string;
  };
  messagePreview?: string;
  actions?: Array<{
    id: string;
    label: string;
    type: "primary" | "secondary";
    onClick?: () => void;
  }>;
};

export const NotificationCard = ({
  type,
  unread = true,
  platformImage,
  platformAlt,
  title,
  time,
  shippingStatus,
  messagePreview,
  actions,
}: NotificationCardProps) => {
  return (
    <div className='p-4'>
      <div className='flex flex-col gap-3'>
        <div className='flex items-center gap-3'>
          {/* Unread dot */}
          {unread && (
            <div className='w-2 h-2 rounded-full bg-[#2D92C5] flex-shrink-0' />
          )}

          {/* Platform Image */}
          <Image
            src={platformImage}
            alt={platformAlt}
            className='w-[34px] h-[34px] rounded-lg flex-shrink-0'
            width={34}
            height={34}
          />

          {/* Content */}
          <div className='flex flex-col items-start justify-between gap-1'>
            <p className='text-sm font-medium text-text-primary'>{title}</p>
            <p className='text-xs text-notif-time whitespace-nowrap'>{time}</p>
          </div>
        </div>

        {/* Message Preview */}
        {type === "message" && messagePreview && (
          <div className='bg-notif-message-bg rounded-[7px] p-[10px] ml-[52px]'>
            <p className='text-xs text-notif-message-text leading-relaxed'>
              {messagePreview}
            </p>
          </div>
        )}

        {/* Shipping Status */}
        {type === "shipping_status" && shippingStatus && (
          <div className='flex items-center gap-2 ml-[52px]'>
            <StatusBadge
              status={shippingStatus.fromLabel || shippingStatus.from}
              type='order'
            />
            <ArrowRightIcon size={16} color='#868C98' />
            <StatusBadge
              status={shippingStatus.toLabel || shippingStatus.to}
              type='order'
            />
          </div>
        )}

        {/* Action buttons - Only for sale and message types */}
        {(type === "sale" || type === "message") && actions && (
          <div className='flex items-center gap-2 ml-[52px]'>
            {actions.map((action) => (
              <ActionButton
                key={action.id}
                variant={action.type}
                onClick={action.onClick}
              >
                {action.label}
              </ActionButton>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
