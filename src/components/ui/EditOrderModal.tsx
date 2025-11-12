"use client";

/**
 * Edit Order Modal - Real Implementation Example
 * This matches the Figma design screenshot provided
 */

import { useState, useRef, useEffect } from "react";
import { Modal, ModalClose } from "./Modal";
import {
  Clipboard,
  Calendar as CalendarIcon,
  Check,
  X,
  Clock,
  Truck,
} from "lucide-react";
import { Calendar2Icon, InTransitIcon } from "@/icons";
import Image from "next/image";
import { Input, Textarea, Select } from "./modal";
import { FileUpload } from "../common/FileUpload";
import { Calendar } from "../common/Calendar";
import { PrimaryButton } from "./PrimaryButton";
import { SecondaryButton } from "./SecondaryButton";

interface EditOrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orderData?: {
    productName: string;
    productImage: string | File | null;
    soldDate: string;
    productId: string;
    soldPrice: number;
    marketplace: string;
    customer: {
      name: string;
      avatar: string;
    };
    status: string;
    trackingId: string;
    carrier: string;
    notes: string;
  };
}

export const EditOrderModal = ({
  open,
  onOpenChange,
  orderData = {
    productName: "Jordan 4 University Blue",
    productImage: "/images/product_image.png",
    soldDate: "10 - 07 - 2025",
    productId: "ORCID23641",
    soldPrice: 12.0,
    marketplace: "Facebook",
    customer: {
      name: "Jhon Connor",
      avatar: "/images/customer.jpg",
    },
    status: "Completed",
    trackingId: "TRK23241",
    carrier: "UPS",
    notes: "Lorem ipsum dolor",
  },
}: EditOrderModalProps) => {
  const [formData, setFormData] = useState(orderData);
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  // Close calendar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node)
      ) {
        setShowCalendar(false);
      }
    };

    if (showCalendar) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showCalendar]);

  const marketplaceOptions = [
    {
      value: "Facebook",
      label: "Facebook",
      icon: (
        <Image
          src='/icons/marketplace/facebook.svg'
          alt='Facebook'
          width={20}
          height={20}
        />
      ),
    },
    {
      value: "Mecari",
      label: "Mecari",
      icon: (
        <Image
          src='/icons/marketplace/mercari.svg'
          alt='Mecari'
          width={20}
          height={20}
        />
      ),
    },
    {
      value: "StockX",
      label: "StockX",
      icon: (
        <Image
          src='/icons/marketplace/stockx.svg'
          alt='StockX'
          width={20}
          height={20}
        />
      ),
    },
    {
      value: "Goat",
      label: "Goat",
      icon: (
        <Image
          src='/icons/marketplace/goat.svg'
          alt='Goat'
          width={20}
          height={20}
        />
      ),
    },
  ];

  const statusOptions = [
    {
      value: "Completed",
      label: "Completed",
      icon: <Check className='w-4 h-4 text-green-500' />,
    },
    {
      value: "In Transit",
      label: "In Transit",
      icon: <InTransitIcon size={16} className='text-blue-500' />,
    },
    {
      value: "Canceled",
      label: "Canceled",
      icon: <X className='w-4 h-4 text-red-500' />,
    },
    {
      value: "Awaiting",
      label: "Awaiting",
      icon: <Clock className='w-4 h-4 text-yellow-500' />,
    },
  ];

  const carrierOptions = [
    {
      value: "UPS",
      label: "UPS",
      icon: (
        <div className='w-8 h-6 bg-[#351C15] rounded flex items-center justify-center'>
          <span className='text-[#FFB500] text-xs font-bold'>UPS</span>
        </div>
      ),
    },
    {
      value: "Fedex",
      label: "Fedex",
      icon: (
        <div className='w-8 h-6 bg-white rounded flex items-center justify-center'>
          <span className='text-[#4D148C] text-xs font-bold'>FedEx</span>
        </div>
      ),
    },
    {
      value: "USPS",
      label: "USPS",
      icon: (
        <div className='w-8 h-6 bg-[#004B87] rounded flex items-center justify-center'>
          <span className='text-white text-xs font-bold'>USPS</span>
        </div>
      ),
    },
  ];

  const handleSave = () => {
    console.log("Saving order:", formData);
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title='Edit Order'
      description='Adjust your data order'
      icon={<Clipboard className='w-5 h-5 text-text-primary' />}
      footer={
        <div className='flex items-center justify-between gap-3'>
          <ModalClose asChild>
            <PrimaryButton>Cancel</PrimaryButton>
          </ModalClose>
          <SecondaryButton onClick={handleSave}>Save Changes</SecondaryButton>
        </div>
      }
    >
      <div className='p-6'>
        <div className='grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6'>
          {/* Left Side - Product Image */}
          <div className='flex flex-col'>
            <FileUpload
              label='Product Image'
              value={formData.productImage}
              onChange={(file) =>
                setFormData({ ...formData, productImage: file })
              }
              onRemove={() => setFormData({ ...formData, productImage: "" })}
              accept='image/*,.mp4'
              maxSize={50}
              height='340px'
              showPreview={true}
            />
          </div>

          {/* Right Side - Form Fields */}
          <div className='flex-1 space-y-4'>
            {/* Product Name */}
            <Input
              labelstyles='text-text-primary'
              label='Product Name'
              value={formData.productName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFormData({ ...formData, productName: e.target.value })
              }
            />

            {/* Sold Date and Product ID */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <div className='flex flex-col gap-[2px]'>
                <label className='text-xs font-normal text-text-primary'>
                  Sold Date
                </label>
                <div className='relative' ref={calendarRef}>
                  <button
                    type='button'
                    onClick={() => setShowCalendar(!showCalendar)}
                    className='w-full rounded-lg px-[14px] py-[7px] text-sm font-normal text-text-primary focus:outline-none focus:shadow-[0px_0px_0px_2px_rgba(138,217,255,0.3)] transition-all flex items-center justify-between'
                    style={{
                      backgroundColor: "var(--background-modal-input)",
                      boxShadow: "var(--shadow-modal-input)",
                    }}
                  >
                    <span>{formData.soldDate}</span>
                    <Calendar2Icon size={16} className='' />
                  </button>

                  {showCalendar && (
                    <div className='absolute top-full left-0 mt-2 z-[9999]'>
                      <Calendar
                        value={(() => {
                          try {
                            // Parse the date string "10 - 07 - 2025" to Date object
                            const parts = formData.soldDate.split(" - ");
                            if (parts.length === 3) {
                              const day = parseInt(parts[0]);
                              const month = parseInt(parts[1]) - 1; // Month is 0-indexed
                              const year = parseInt(parts[2]);
                              return new Date(year, month, day);
                            }
                            return new Date();
                          } catch {
                            return new Date();
                          }
                        })()}
                        onChange={(date) => {
                          const formattedDate = date
                            .toLocaleDateString("en-GB", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric",
                            })
                            .replace(/\//g, " - ");
                          setFormData({ ...formData, soldDate: formattedDate });
                        }}
                        onCancel={() => setShowCalendar(false)}
                        onSave={() => setShowCalendar(false)}
                      />
                    </div>
                  )}
                </div>
              </div>
              <Input
                labelstyles='text-text-primary'
                label='Product ID'
                value={formData.productId}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, productId: e.target.value })
                }
              />
            </div>

            {/* Sold Price and Marketplace */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <div className='relative'>
                <Input
                  labelstyles='text-text-primary'
                  label='Sold price'
                  type='number'
                  step='0.01'
                  value={formData.soldPrice}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setFormData({
                      ...formData,
                      soldPrice: parseFloat(e.target.value),
                    })
                  }
                  className='pl-8'
                />
                <span className='absolute left-[14px] bottom-[7px] text-sm text-text-primary'>
                  $
                </span>
              </div>
              <Select
                label='Marketplace'
                value={formData.marketplace}
                onChange={(value: string) =>
                  setFormData({ ...formData, marketplace: value })
                }
                options={marketplaceOptions}
              />
            </div>

            {/* Customers and Status */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <div className='flex flex-col gap-[2px]'>
                <label className='text-xs font-normal text-text-primary'>
                  Customers
                </label>
                <div
                  className='bg-background-modal-input shadow-modal-input rounded-lg px-[14px] py-[7px]'
                  style={{
                    background: "#0D122205",
                    boxShadow:
                      "0px 0px 0px 1px #FFFFFF17, 0px 2px 2px 0px #071D2E0F",
                  }}
                >
                  <div className='flex items-center gap-3'>
                    <Image
                      src={formData.customer.avatar}
                      alt={formData.customer.name}
                      width={24}
                      height={24}
                      className='w-6 h-6 rounded-full object-cover'
                    />
                    <span className='text-sm text-text-primary'>
                      {formData.customer.name}
                    </span>
                  </div>
                </div>
              </div>
              <Select
                label='Status'
                value={formData.status}
                onChange={(value: string) =>
                  setFormData({ ...formData, status: value })
                }
                options={statusOptions}
              />
            </div>

            {/* Tracking ID and Carrier */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              <Input
                labelstyles='text-text-primary'
                label='Tracking ID'
                value={formData.trackingId}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, trackingId: e.target.value })
                }
              />
              <Select
                label='Carrier'
                value={formData.carrier}
                onChange={(value: string) =>
                  setFormData({ ...formData, carrier: value })
                }
                options={carrierOptions}
              />
            </div>

            {/* Notes */}
            <Textarea
              labelstyles='text-text-primary'
              label='Notes'
              rows={3}
              value={formData.notes}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setFormData({ ...formData, notes: e.target.value })
              }
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};
