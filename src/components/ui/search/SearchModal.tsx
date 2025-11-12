"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useState } from "react";
import { SearchHeader } from "./SearchHeader";
import { SearchTabs } from "./SearchTabs";
import { SearchResults } from "./SearchResults";

interface SearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const SearchModal = ({ open, onOpenChange }: SearchModalProps) => {
  const [activeTab, setActiveTab] = useState<"recent" | "suggestions">(
    "recent"
  );
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className='fixed inset-0 z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0'
          style={{ backgroundColor: "var(--modal-backdrop)" }}
        />
        <Dialog.Content className='fixed left-1/2 top-[10%] z-50 w-[calc(100%-32px)] sm:w-[calc(100%-64px)] max-w-[660px] h-[531px] -translate-x-1/2 bg-search-modal-bg border border-search-modal-border rounded-2xl shadow-lg focus:outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] flex flex-col'>
          {/* Header */}
          <SearchHeader
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClose={() => onOpenChange(false)}
          />

          {/* Tabs */}
          <SearchTabs activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Results */}
          <div className='flex-1 overflow-y-auto search-modal-scroll'>
            <SearchResults activeTab={activeTab} searchQuery={searchQuery} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

// Export Dialog components for advanced usage
export const SearchModalTrigger = Dialog.Trigger;
export const SearchModalClose = Dialog.Close;
