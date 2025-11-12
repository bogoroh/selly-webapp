import Image from "next/image";
import React from "react";
import { Avatar } from "./Avatar";
type PlatformUserAvatarProps = {
  avatarClassName?: string;
  platformImage: string;
  userImage: string;
};

export const PlatformUserAvatar = ({
  avatarClassName = "!border-white",
  platformImage,
  userImage,
}: PlatformUserAvatarProps) => {
  return (
    <div className='relative inline-block'>
      {/* platform image */}
      <Image
        src='/icons/marketplace/mercari.svg'
        alt='avatar'
        width={32}
        height={32}
        quality={100}
        className=''
      />
      {/* user image */}
      <Avatar
        src='/images/receiver.jpg'
        alt='avatar'
        width={20}
        height={20}
        quality={100}
        className={`absolute -bottom-2 right-0 ${avatarClassName}`}
      />
    </div>
  );
};
