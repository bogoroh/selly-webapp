import Button from "@/components/ui/Button";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { AtIcon, AttachmentIcon, HashtagIcon, SmileIcon } from "@/icons";
import React, { useState, useRef, useEffect } from "react";
import { MyEmojiPicker } from "../EmojiPicker";

export const ChatInput = () => {
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);
  const emojiPickerRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  const handleEmojiPickerOpen = () => {
    setIsEmojiPickerOpen(!isEmojiPickerOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isEmojiPickerOpen &&
        emojiPickerRef.current &&
        iconRef.current &&
        !emojiPickerRef.current.contains(event.target as Node) &&
        !iconRef.current.contains(event.target as Node)
      ) {
        setIsEmojiPickerOpen(false);
      }
    };

    if (isEmojiPickerOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isEmojiPickerOpen]);

  return (
    <div className='py-4 px-6 space-y-1 border-t border-[#ECEDF00D]'>
      <input
        type='text'
        placeholder='Type your message here'
        className='text-[14px] outline-none text-soft400 w-full'
      />
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-[10px] relative'>
          <div ref={iconRef}>
            <SmileIcon
              size={16}
              onClick={handleEmojiPickerOpen}
              className='hover:cursor-pointer'
            />
          </div>
          <AtIcon size={16} />
          <HashtagIcon size={16} />
          <AttachmentIcon size={16} />
          {isEmojiPickerOpen && (
            <div ref={emojiPickerRef} className='absolute bottom-7 left-0'>
              <MyEmojiPicker />
            </div>
          )}
        </div>
        <SecondaryButton>Send</SecondaryButton>
      </div>
    </div>
  );
};
