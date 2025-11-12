"use client";

import React, { useState } from "react";
import { Upload } from "lucide-react";
import { Modal, ModalClose } from "@/components/ui/Modal";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { Input } from "@/components/ui/modal";
import FileUpload from "./FileUpload";
import { FileCard } from "./FileCard";
import { FileUploadIcon, PersonIcon, InfoIcon } from "@/icons";

interface UploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpload?: (files: File[]) => void;
  title?: string;
  description?: string;
  maxFiles?: number;
  maxSize?: number;
  accept?: string;
}

interface UploadedFile {
  id: string;
  file: File;
  progress: number;
  status: "uploading" | "completed" | "error";
}

export const UploadModal = ({
  open,
  onOpenChange,
  onUpload,
  title = "Upload Files",
  description = "Select and Upload the files of your choice",
  maxFiles = 10,
  maxSize = 50,
  accept = "image/*,.pdf,.mp4",
}: UploadModalProps) => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleFileUpload = (file: File | null) => {
    if (!file) return;

    // Check if we've reached max files
    if (uploadedFiles.length >= maxFiles) {
      alert(`Maximum ${maxFiles} files allowed`);
      return;
    }

    // Check if file already exists
    const fileExists = uploadedFiles.some(
      (uploadedFile) => uploadedFile.file.name === file.name
    );
    if (fileExists) {
      alert("File already uploaded");
      return;
    }

    const newFile: UploadedFile = {
      id: Math.random().toString(36).substr(2, 9),
      file,
      progress: 0,
      status: "uploading",
    };

    setUploadedFiles((prev) => [...prev, newFile]);

    // Simulate upload progress
    simulateUpload(newFile.id);
  };

  const simulateUpload = (fileId: string) => {
    const interval = setInterval(() => {
      setUploadedFiles((prev) =>
        prev.map((file) => {
          if (file.id === fileId) {
            const newProgress = Math.min(
              file.progress + Math.random() * 30,
              100
            );
            if (newProgress >= 100) {
              clearInterval(interval);
              return { ...file, progress: 100, status: "completed" as const };
            }
            return { ...file, progress: newProgress };
          }
          return file;
        })
      );
    }, 200);
  };

  const handleRemoveFile = (fileId: string) => {
    setUploadedFiles((prev) => prev.filter((file) => file.id !== fileId));
  };

  const handleUpload = () => {
    const completedFiles = uploadedFiles
      .filter((file) => file.status === "completed")
      .map((file) => file.file);

    if (completedFiles.length === 0) {
      alert("Please upload at least one file");
      return;
    }

    setIsUploading(true);

    // Simulate upload process
    setTimeout(() => {
      onUpload?.(completedFiles);
      setIsUploading(false);
      onOpenChange(false);
      setUploadedFiles([]);
    }, 1000);
  };

  const handleCancel = () => {
    setUploadedFiles([]);
    onOpenChange(false);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      icon={<FileUploadIcon size={20} color='white' />}
      width='w-[420px]'
      footer={
        <div className='flex items-center justify-between'>
          <PrimaryButton onClick={handleCancel} disabled={isUploading}>
            Cancel
          </PrimaryButton>

          <SecondaryButton
            onClick={handleUpload}
            isLoading={isUploading}
            disabled={
              uploadedFiles.filter((f) => f.status === "completed").length === 0
            }
          >
            Upload
          </SecondaryButton>
        </div>
      }
    >
      <div className='p-6 space-y-6'>
        {/* File Upload Area */}
        <FileUpload
          label=''
          onChange={handleFileUpload}
          accept={accept}
          maxSize={maxSize}
          height='200px'
        />

        {/* Uploaded Files List */}
        {uploadedFiles.length > 0 && (
          <div className='space-y-3'>
            {uploadedFiles.map((uploadedFile) => (
              <div key={uploadedFile.id} className='relative'>
                <FileCard
                  fileName={uploadedFile.file.name}
                  fileSize={uploadedFile.file.size}
                  uploadedSize={
                    uploadedFile.status === "uploading"
                      ? (uploadedFile.file.size * uploadedFile.progress) / 100
                      : undefined
                  }
                  status={uploadedFile.status}
                  progress={uploadedFile.progress}
                  onCancel={() => handleRemoveFile(uploadedFile.id)}
                  onDelete={() => handleRemoveFile(uploadedFile.id)}
                />
              </div>
            ))}
          </div>
        )}

        {/* OR Separator - Always show */}
        <div className='flex items-center gap-4'>
          <div className='flex-1 h-px bg-border-modal'></div>
          <span className='text-xs text-text-secondary'>OR</span>
          <div className='flex-1 h-px bg-border-modal'></div>
        </div>

        {/* Input with icons */}
        <Input
          label={
            <div className='flex items-center gap-2'>
              <span className='text-xs text-text-secondary'>
                Import from URL link
              </span>
              <InfoIcon size={13.33} color='#525866' />
            </div>
          }
          gap='8px'
          placeholder='Paste file URL'
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          leftIcon={<PersonIcon size={16} />}
          rightIcon={<InfoIcon size={13.33} color='#525866' />}
        />
      </div>
    </Modal>
  );
};
