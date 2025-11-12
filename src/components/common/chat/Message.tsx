import Image from "next/image";
import React from "react";
import { PlatformUserAvatar } from "./PlatformUserAvatar";

type ConversationType = {
  platform: string;
  user_image: string;
  user_name: string;
  messages: Array<{
    id: string;
    user: string;
    time_sent: string;
    message: string;
    read: boolean;
  }>;
  product_image: string;
  unread?: boolean;
};

type MessageProps = {
  conversation: ConversationType;
  className?: string;
  onClick?: () => void;
};

const Message = ({ conversation, className, onClick }: MessageProps) => {
  // don't render if conversation is undefined
  if (!conversation) {
    return null;
  }

  // Get the last message for preview
  const lastMessage =
    conversation.messages && conversation.messages.length > 0
      ? conversation.messages[conversation.messages.length - 1]
      : null;
  return (
    <div
      className={`flex items-center gap-3 border border-white/5 p-4 rounded-[9px] cursor-pointer hover:bg-white/5 transition-colors ${className}`}
      onClick={onClick}
    >
      {/* platform - user image */}
      <PlatformUserAvatar
        platformImage={conversation.platform}
        userImage={`/images/${conversation.user_image}`}
      />

      {/* username - platform - isNew */}
      <div className='flex-1 flex flex-col gap-2'>
        <div className='flex items-center gap-[6px]'>
          {/* user name */}
          <p className='text-sm font-normal text-text-primary leading-[140%]'>
            {conversation.user_name}
          </p>
          {/* platform */}
          <p className='text-xs text-soft400 leading-[140%] capitalize'>
            {conversation.platform}
          </p>
          {/* isNew */}
          {conversation.unread && (
            <div className='w-2 h-2 rounded-full bg-[#DF1C41]' />
          )}
        </div>
        <p className='text-xs text-text-primary line-clamp-2 leading-[140%]'>
          {lastMessage?.message || "No messages"}
        </p>
      </div>
      {/* date- product image */}
      <div className='flex flex-col items-center gap-2'>
        <p className='text-xs font-normal text-soft400 leading-[140%]'>
          {lastMessage?.time_sent || ""}
        </p>
        <Image
          src={`/images/${conversation.product_image}`}
          alt='product'
          width={40}
          height={40}
          quality={100}
          className='w-[40px] h-[40px] rounded-sm border border-white/10 object-cover'
        />
      </div>
    </div>
  );
};

export default Message;
