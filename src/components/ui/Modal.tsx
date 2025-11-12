"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X, Clipboard } from "lucide-react";
import { TableIconButton } from "@/components/common/table/TableIconButton";
import React from "react";

interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  showHeader?: boolean;
  width?: string;
  contentClassName?: string;
  overlayClassName?: string;
  trigger?: React.ReactNode;
}

export const Modal = ({
  open,
  onOpenChange,
  title = "Edit Order",
  description = "Adjust your data order",
  icon,
  children,
  footer,
  showHeader = true,
  width = "w-[calc(100%-32px)] sm:w-[calc(100%-64px)] max-w-[924px]",
  contentClassName = "",
  overlayClassName = "",
  trigger,
}: ModalProps) => {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay
          className={`fixed inset-0 z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 ${overlayClassName}`}
          style={
            overlayClassName
              ? undefined
              : { backgroundColor: "var(--modal-backdrop)" }
          }
        />
        <Dialog.Content
          className={`fixed left-1/2 top-1/2 z-50 ${width} -translate-x-1/2 -translate-y-1/2 bg-background-modal border border-border-modal rounded-2xl shadow-lg focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] ${contentClassName}`}
        >
          {showHeader && (
            <div className='flex items-center justify-between px-6 py-4 border-b border-border-modal'>
              {/* Left side - Icon, Title, Description */}
              <div className='flex items-center gap-3'>
                <div className='h-9 w-9 rounded-md flex items-center justify-center info-card-icon-box'>
                  <div className='flex items-center justify-center w-full h-full'>
                    {icon ? (
                      icon
                    ) : (
                      <TableIconButton
                        icon={
                          <Clipboard className='w-5 h-5 text-text-primary' />
                        }
                      />
                    )}
                  </div>
                </div>
                <div className='flex items-center gap-3'>
                  {/* Title and Description */}
                  <div className='flex flex-col gap-1'>
                    <Dialog.Title className='text-base font-normal text-text-primary'>
                      {title}
                    </Dialog.Title>
                    <Dialog.Description className='text-xs font-normal text-text-modal-header-description'>
                      {description}
                    </Dialog.Description>
                  </div>
                </div>
              </div>

              {/* Right side - Close Button */}
              <Dialog.Close asChild>
                <button
                  className='flex items-center justify-center w-8 h-8 rounded-lg hover:bg-surface transition-colors focus:outline-none focus:ring-2 focus:ring-border-alpha-26'
                  aria-label='Close'
                >
                  <X className='w-5 h-5 text-icon-gray' />
                </button>
              </Dialog.Close>
            </div>
          )}

          {/* Content */}
          <div
            className={
              showHeader
                ? "overflow-visible max-h-[calc(100vh-200px)]"
                : "h-full"
            }
          >
            <div
              className={
                showHeader
                  ? "overflow-y-auto max-h-[calc(100vh-200px)]"
                  : "h-full"
              }
            >
              {children}
            </div>
          </div>

          {/* Footer */}
          {footer && (
            <div className='px-6 py-4 border-t border-border-modal'>
              {footer}
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

// Export Dialog components for advanced usage
export const ModalTrigger = Dialog.Trigger;
export const ModalClose = Dialog.Close;
