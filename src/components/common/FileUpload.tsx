"use client";

import React, { useState, useRef } from "react";
import { Upload, Trash2 } from "lucide-react";
import Image from "next/image";
import { PrimaryButton } from "../ui/PrimaryButton";
import { UploadIcon } from "@/icons";

interface FileUploadProps {
  label?: string;
  value?: File | string | null;
  onChange?: (file: File | null) => void;
  onRemove?: () => void;
  accept?: string;
  maxSize?: number; // in MB
  className?: string;
  height?: string;
  showPreview?: boolean;
}

export const FileUpload = ({
  label = "Upload File",
  value,
  onChange,
  onRemove,
  accept = "image/*,.pdf,.mp4",
  maxSize = 50, // 50MB default
  className = "",
  height = "340px",
  showPreview = true,
}: FileUploadProps) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
      alert(`File size must be less than ${maxSize}MB`);
      return;
    }

    // Check file type
    const acceptedTypes = accept.split(",").map((type) => type.trim());
    const fileExtension = "." + file.name.split(".").pop()?.toLowerCase();
    const mimeType = file.type;

    const isValidType = acceptedTypes.some((type) => {
      if (type.startsWith(".")) {
        return fileExtension === type;
      }
      if (type.includes("/*")) {
        const baseType = type.split("/")[0];
        return mimeType.startsWith(baseType);
      }
      return mimeType === type;
    });

    if (!isValidType) {
      alert(`File type not supported. Accepted types: ${accept}`);
      return;
    }

    onChange?.(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = () => {
    onRemove?.();
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const getFilePreview = () => {
    if (!value) return null;

    // If it's a file object, create object URL
    if (value instanceof File) {
      const url = URL.createObjectURL(value);
      return (
        <Image
          src={url}
          alt={value.name}
          width={320}
          height={320}
          className='w-full h-full object-contain'
          onLoad={() => URL.revokeObjectURL(url)}
        />
      );
    }

    // If it's a string URL
    return (
      <Image
        src={value}
        alt='Uploaded file'
        width={320}
        height={320}
        className='w-full h-full object-contain'
      />
    );
  };

  const getFileSize = () => {
    if (!value) return "";
    if (value instanceof File) {
      const sizeInMB = (value.size / (1024 * 1024)).toFixed(2);
      return `${sizeInMB} MB`;
    }
    return "";
  };

  return (
    <div className={`flex flex-col ${className}`}>
      {label && (
        <label className='text-xs font-normal text-text-secondary-dashborad mb-2'>
          {label}
        </label>
      )}

      <div
        className={`w-full rounded-xl flex items-center justify-center relative overflow-hidden p-4 transition-colors ${
          value
            ? "bg-surface border border-border-modal"
            : `bg-background-modal-upload border-dashed border border-border-modal shadow-modal-upload ${
                isDragOver ? "border-primary" : ""
              }`
        }`}
        style={{ height }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {value && showPreview ? (
          getFilePreview()
        ) : (
          <div className='flex flex-col items-center justify-center text-center px-8 gap-4'>
            <UploadIcon size={32} color='#525866' />

            <div className='space-y-2'>
              <p className='text-sm font-normal text-text-primary'>
                Choose file or drag & drop it here
              </p>
              <p className='text-xs text-soft400'>
                JPEG, PNG, PDF, and MP4 formats, up to {maxSize} MB
              </p>
            </div>

            <PrimaryButton onClick={handleBrowseClick}>
              Browse File
            </PrimaryButton>
          </div>
        )}
      </div>

      {value && (
        <div className='flex gap-2 mt-4'>
          <PrimaryButton
            className='flex-1 flex items-center justify-center gap-2'
            onClick={handleBrowseClick}
          >
            <Upload className='w-4 h-4' />
            Change
          </PrimaryButton>
          <PrimaryButton
            className='flex-1 flex items-center justify-center gap-2'
            onClick={handleRemove}
          >
            <Trash2 className='w-4 h-4' />
            Delete
          </PrimaryButton>
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type='file'
        accept={accept}
        onChange={handleFileInputChange}
        className='hidden'
      />
    </div>
  );
};

export default FileUpload;
