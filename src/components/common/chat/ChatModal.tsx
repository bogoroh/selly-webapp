"use client";

import React, { useState } from "react";
import SegmentedButtonGroup from "../SegmentedButtonGroup";
import IconButton from "@/components/ui/IconButton";
import { ChatPlusIcon, SearchIcon } from "@/icons";
import { ChatHeader } from "./ChatHeader";
import Message from "./Message";
import { chatListData } from "@/constant";
import { ChatBubbleReceiver, ChatBubbleSender } from "./ChatBubble";
import { Modal } from "@/components/ui/Modal";
import { ChatInput } from "./ChatInput";

type ChatModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger?: React.ReactNode;
  contentClassName?: string;
};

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

export function ChatModal({
  open,
  onOpenChange,
  trigger,
  contentClassName = "",
}: ChatModalProps) {
  const [selectedConversation, setSelectedConversation] =
    useState<ConversationType | null>(
      chatListData && chatListData.length > 0 ? chatListData[0] : null
    );
  const [filterType, setFilterType] = useState<"All" | "Unread">("All");

  const handleConversationClick = (conversation: ConversationType) => {
    setSelectedConversation(conversation);
  };

  // Filter conversations based on unread property
  const filteredConversations =
    filterType === "All"
      ? chatListData
      : chatListData.filter((conversation) => conversation.unread === true);

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      showHeader={false}
      width='w-[calc(100%-32px)] sm:w-[calc(100%-64px)] max-w-[1400px]'
      overlayClassName='bg-black/50 backdrop-blur-[1px]'
      contentClassName={`!bg-bg-chat-modal !border-white/5 !rounded-[12px] !shadow-shadow-chat-modal min-h-[646px] max-h-[80vh] h-full !outline-none ${contentClassName}`}
      trigger={trigger}
    >
      <div className='flex h-full'>
        {/* sidebar */}
        <div className='w-2/6 p-6 flex flex-col gap-6'>
          <h1 className='text-[20px] font-normal text-text-primary leading-[100%]'>
            Messages
          </h1>
          {/* filter and search */}
          <div className='flex gap-2'>
            <IconButton
              className='w-full gap-2 items-center justify-start'
              background='linear-gradient(0deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05)),
linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.2) 330.26%);'
            >
              <SearchIcon size={16} />
              <p className='text-[14px] text-soft400'>Search </p>
            </IconButton>
            <IconButton
              className='w-fit gap-2'
              background='linear-gradient(0deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05)),
linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.2) 330.26%);'
            >
              <p className='text-[14px] text-text-primary'>Filter</p>
              <ChatPlusIcon size={16} />
            </IconButton>
          </div>
          <SegmentedButtonGroup
            options={["All", "Unread"] as const}
            value={filterType}
            onChange={(value) => setFilterType(value)}
          />
          {/* chat list */}
          <div className='space-y-3 h-full overflow-y-auto chat-list-scroll'>
            {filteredConversations && filteredConversations.length > 0 ? (
              filteredConversations.map((conversation, id) => (
                <Message
                  key={id}
                  conversation={conversation}
                  onClick={() => handleConversationClick(conversation)}
                />
              ))
            ) : (
              <p className='text-sm text-text-secondary'>No messages</p>
            )}
          </div>
        </div>
        {/* chat content area */}
        <div className='w-4/6 border-l border-[#ECEDF00D] flex flex-col min-h-full'>
          {selectedConversation ? (
            <>
              <ChatHeader
                className='py-4 px-6'
                conversation={selectedConversation}
              />
              {/* messages list */}
              <div className='flex-1 overflow-y-auto chat-list-scroll p-6 gap-4 flex flex-col pb-4'>
                {selectedConversation.messages &&
                selectedConversation.messages.length > 0 ? (
                  selectedConversation.messages.map((message) =>
                    message.user === "receiver" ? (
                      <ChatBubbleReceiver
                        key={message.id}
                        message={message.message}
                        timeSent={message.time_sent}
                        userImage={`/images/${selectedConversation.user_image}`}
                      />
                    ) : (
                      <ChatBubbleSender
                        key={message.id}
                        message={message.message}
                        timeSent={message.time_sent}
                      />
                    )
                  )
                ) : (
                  <p className='text-sm text-text-secondary text-center py-8'>
                    No messages yet
                  </p>
                )}
              </div>
              {/* chat input */}
              <ChatInput />
            </>
          ) : (
            <div className='flex items-center justify-center h-full'>
              <p className='text-sm text-text-secondary'>
                Select a conversation
              </p>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default ChatModal;
