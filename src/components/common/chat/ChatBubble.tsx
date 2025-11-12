import { ReadReceiptIcon } from "@/icons";
import React from "react";
import { Avatar } from "./Avatar";

type ChatBubbleProps = {
  message: string;
  timeSent: string;
};

type ChatBubbleReceiverProps = ChatBubbleProps & {
  userImage: string;
};

type ChatBubbleSenderProps = ChatBubbleProps;

export const ChatBubble = ({ message, timeSent }: ChatBubbleProps) => {
  return (
    <div className='flex items-start gap-[8px]'>
      <div className='flex flex-col max-w-[313px] gap-[6px]'>
        {/* chat content */}
        <p className='bg-chat-bubble-sender leading-[140%] text-xs text-text-primary rounded-tr-[8px] rounded-tl-[8px] rounded-bl-[8px] p-4'>
          {message}
        </p>

        <div className='flex items-center justify-between'>
          <p className='text-xs text-soft400'>{timeSent}</p>
          <ReadReceiptIcon size={16} />
        </div>
      </div>
    </div>
  );
};

export const ChatBubbleReceiver = ({
  message,
  timeSent,
  userImage,
}: ChatBubbleReceiverProps) => {
  return (
    <div className='flex items-start gap-[8px] w-full max-w-[60%]'>
      {/* receiver photo */}
      <Avatar
        src={userImage}
        alt='avatar'
        width={20}
        height={20}
        quality={100}
        className='rounded-full object-cover border-2 border-white/10 flex-shrink-0'
      />
      <div className='flex flex-col w-fit gap-[6px]'>
        {/* chat content */}
        <p className='bg-bg-chat-bubble-receiver leading-[140%] text-xs text-text-primary rounded-tr-[8px] rounded-bl-[8px] rounded-br-[8px] p-4'>
          {message}
        </p>

        <div className='flex items-center justify-between'>
          <p className='text-xs text-soft400'>{timeSent}</p>
          <ReadReceiptIcon size={16} />
        </div>
      </div>
    </div>
  );
};

export const ChatBubbleSender = ({
  message,
  timeSent,
}: ChatBubbleSenderProps) => {
  return (
    <div className='flex items-start gap-[8px] w-fit max-w-[60%] ml-auto'>
      <div className='flex flex-col w-full gap-[6px]'>
        {/* chat content */}
        <p className='bg-bg-chat-bubble-sender leading-[140%] text-xs text-text-primary rounded-tr-[8px] rounded-tl-[8px] rounded-bl-[8px] p-4'>
          {message}
        </p>

        <div className='flex items-center justify-between'>
          <p className='text-xs text-soft400'>{timeSent}</p>
          <ReadReceiptIcon size={16} />
        </div>
      </div>
    </div>
  );
};
