import { EllipsisVertical } from "lucide-react";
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

type ChatHeaderProps = {
  className?: string;
  conversation?: ConversationType | null;
};

export const ChatHeader = ({ className, conversation }: ChatHeaderProps) => {
  return (
    <div
      className={`flex items-center justify-between border-b border-white/5 ${className}`}
    >
      {/* left side, user details */}
      <div className='flex items-center gap-2'>
        <PlatformUserAvatar
          platformImage={conversation?.platform || ""}
          userImage={conversation ? `/images/${conversation.user_image}` : ""}
          avatarClassName='!border-[#181D29]'
        />
        <div className='flex flex-col gap-[1px]'>
          {/* username - platform */}
          <div className='flex items-center gap-1'>
            <p className='text-sm font-normal text-text-primary leading-[140%]'>
              {conversation?.user_name || ""}
            </p>
            <p className='text-xs font-normal text-soft400 leading-[140%] capitalize'>
              {conversation?.platform || ""}
            </p>
          </div>
          {/* active status */}
          <div className='flex items-center gap-1'>
            <div className='w-2 h-2 rounded-full bg-[#2D9F75] ' />
            <p className='text-xs font-normal text-soft400 leading-[140%]'>
              Active
            </p>
          </div>
        </div>
      </div>

      {/* right side */}
      <EllipsisVertical className='text-[#868C98] cursor-pointer h-4' />
    </div>
  );
};
