import Image from "next/image";
import React from "react";

type AvatarProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  quality?: number;
  className?: string;
};

export const Avatar = ({
  src,
  alt,
  width = 32,
  height = 32,
  quality = 100,
  className,
}: AvatarProps) => {
  console.log(src);
  return (
    <Image
      src='/images/receiver.jpg'
      alt={alt}
      width={width}
      height={height}
      quality={quality}
      className={`rounded-full object-cover border-2 border-white/10 ${className}`}
    />
  );
};
