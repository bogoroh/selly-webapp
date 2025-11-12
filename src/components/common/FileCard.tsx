"use client";

import React from "react";
import { Trash2 } from "lucide-react";
import { FileIcon, CloseIcon, CheckCircleIcon } from "@/icons";

interface FileCardProps {
  fileName: string;
  fileSize: number;
  uploadedSize?: number;
  status: "uploading" | "completed" | "error";
  onCancel?: () => void;
  onDelete?: () => void;
  progress?: number;
  leftIcon?: React.ReactNode;
  backgroundColor?: string;
  className?: string;
}

export const FileCard = ({
  fileName,
  fileSize,
  uploadedSize,
  status,
  onCancel,
  onDelete,
  progress = 0,
  leftIcon,
  backgroundColor,
  className = "",
}: FileCardProps) => {
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getProgressPercentage = () => {
    if (status === "completed") return 100;
    if (uploadedSize && fileSize) {
      return Math.round((uploadedSize / fileSize) * 100);
    }
    return progress;
  };

  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-xl file-card ${className}`}
      style={{
        backgroundColor: backgroundColor || "var(--file-card-bg)",
        boxShadow: "0px 0px 0px 1px #FFFFFF17, 0px 2px 2px 0px #071D2E0F",
      }}
    >
      {/* File Icon Container */}
      <div className='w-9 h-9 rounded flex items-center justify-center flex-shrink-0 file-card-icon-container'>
        {leftIcon || <FileIcon size={16} color='white' />}
      </div>

      {/* File Info */}
      <div className='flex-1 min-w-0'>
        <div className='flex items-center justify-between'>
          <p className='text-sm font-medium truncate file-card-text-primary flex-1 min-w-0'>
            {fileName}
          </p>
          {/* Action Button */}
          <button
            onClick={status === "uploading" ? onCancel : onDelete}
            className='w-6 h-6 flex items-center justify-center transition-colors flex-shrink-0 file-card-action-button ml-2'
          >
            {status === "uploading" ? (
              <CloseIcon size={16} className='text-current' />
            ) : (
              <Trash2 className='w-4 h-4' />
            )}
          </button>
        </div>
        <div className='flex items-center gap-2 mt-1'>
          <p className='text-xs file-card-text-secondary'>
            {status === "uploading" && uploadedSize
              ? `${formatFileSize(uploadedSize)} of ${formatFileSize(fileSize)}`
              : formatFileSize(fileSize)}
          </p>
          {status === "uploading" && (
            <>
              <div className='w-1 h-1 rounded-full file-card-dot'></div>
              <div className='flex items-center gap-1'>
                <div className='w-3 h-3 border-2 rounded-full animate-spin file-card-spinner'></div>
                <span className='text-xs file-card-text-primary'>
                  Uploading
                </span>
              </div>
            </>
          )}
          {status === "completed" && (
            <>
              <div className='w-1 h-1 bg-white rounded-full'></div>
              <div className='flex items-center gap-1'>
                <CheckCircleIcon size={14} color='#2D9F75' />
                <span className='text-xs file-card-text-success'>
                  Completed
                </span>
              </div>
            </>
          )}
          {status === "error" && (
            <>
              <div className='w-1 h-1 bg-red-500 rounded-full'></div>
              <div className='flex items-center gap-1'>
                <div className='w-3 h-3 rounded-full flex items-center justify-center bg-red-500'>
                  <svg
                    className='w-1.5 h-1.5 text-white'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z'
                      clipRule='evenodd'
                    />
                  </svg>
                </div>
                <span className='text-xs text-red-500'>Error</span>
              </div>
            </>
          )}
        </div>

        {/* Progress Bar */}
        {status === "uploading" && (
          <div className='mt-3 h-1.5 rounded-full overflow-hidden file-card-progress-bar'>
            <div
              className='h-full transition-all duration-300 file-card-progress-fill'
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
        )}
      </div>
    </div>
  );
};
