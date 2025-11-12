import React, { useState } from "react";
import { Input } from "../ui/modal/Input";
import { FileArrowLeftIcon, InfoIcon, PersonIcon } from "@/icons";
import { PrimaryButton } from "../ui/PrimaryButton";
import { SecondaryButton } from "../ui/SecondaryButton";
import { Modal } from "../ui/Modal";

const ImportTrackingModal = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  const [inputValue, setInputValue] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // close the modal
  const handleCancel = () => {
    onOpenChange(false);
    setIsSubmitting(false);
  };

  const handleSubmit = () => {
    if (!inputValue.trim()) return;
    setIsSubmitting(true);

    // simulate async submit
    setTimeout(() => {
      setIsSubmitting(false);
      onOpenChange(false);
      setInputValue("");
    }, 1000);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title='Import Tracking'
      description='Import tracking from URL link'
      icon={<FileArrowLeftIcon size={20} color='white' />}
      width='w-[420px]'
      footer={
        <div className='flex items-center justify-between'>
          <PrimaryButton onClick={handleCancel}>Cancel</PrimaryButton>

          <SecondaryButton
            onClick={handleSubmit}
            isLoading={isSubmitting}
            disabled={!inputValue.trim()}
          >
            Submit
          </SecondaryButton>
        </div>
      }
    >
      <div className='p-6 space-y-6'>
        {/* Input with icons */}
        <Input
          label={
            <div className='flex items-center gap-2'>
              <span className='text-xs text-text-secondary'>
                Import Tracking Number
              </span>
              <InfoIcon size={13.33} color='#525866' />
            </div>
          }
          gap='8px'
          placeholder='Tracking Number'
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          leftIcon={<PersonIcon size={16} />}
          rightIcon={<InfoIcon size={13.33} color='#525866' />}
        />
      </div>
    </Modal>
  );
};

export default ImportTrackingModal;
