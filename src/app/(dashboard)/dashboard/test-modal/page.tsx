"use client";

import { useState } from "react";
import Header from "../_components/Header";
import { Modal, ModalClose } from "@/components/ui/Modal";
import { EditOrderModal } from "@/components/ui/EditOrderModal";
import { SearchModal } from "@/components/ui/search";
import Button from "@/components/ui/Button";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { Clipboard, Package, Edit } from "lucide-react";
import {
  ClockSquareIcon,
  LoaderIcon,
  CheckIcon,
  CheckSquareIcon,
  ClockQuestionIcon,
  ArchiveIcon,
  CartIcon,
  TruckIcon,
  EditIcon,
  ListIcon,
  DuplicateIcon,
  TrashIcon,
  PlusCircleIcon,
  EllipsisIcon,
  SortZAIcon,
  ArrowDownIcon,
  ArrowUpIcon,
} from "@/icons";
import { StatusBadge } from "@/components/common/StatusBadge";
import { NotificationCard } from "@/components/common/notification/NotificationCard";
import { UploadModal } from "@/components/common/UploadModal";
import FileUpload from "@/components/common/FileUpload";
import { FileCard } from "@/components/common/FileCard";

export default function TestModalPage() {
  const [basicModalOpen, setBasicModalOpen] = useState(false);
  const [customIconModalOpen, setCustomIconModalOpen] = useState(false);
  const [footerModalOpen, setFooterModalOpen] = useState(false);
  const [editOrderModalOpen, setEditOrderModalOpen] = useState(false);
  const [emptyImageModalOpen, setEmptyImageModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [fileUploadValue, setFileUploadValue] = useState<File | null>(null);
  const [chatModalOpen, setChatModalOpen] = useState(false);

  return (
    <div className='flex flex-col gap-6'>
      <Header
        title='Modal Component Test'
        description='Test different modal variations'
      />

      <div className='bg-background-table rounded-xl border border-border-table p-6'>
        <h2 className='text-lg font-semibold text-text-primary mb-4'>
          Modal Examples
        </h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {/* Basic Modal */}
          <div className='bg-surface rounded-lg p-4 border border-border'>
            <h3 className='text-sm font-medium text-text-primary mb-2'>
              Basic Modal
            </h3>
            <p className='text-xs text-text-secondary mb-4'>
              Simple modal with default header and content
            </p>
            <Button onClick={() => setBasicModalOpen(true)} width='full'>
              Open Basic Modal
            </Button>
          </div>

          {/* Chat Modal (Radix) */}
          <div className='bg-surface rounded-lg p-4 border border-border'>
            <h3 className='text-sm font-medium text-text-primary mb-2'>
              Chat Modal (Bare-bones)
            </h3>
            <p className='text-xs text-text-secondary mb-4'>
              Radix Dialog with blurred gray backdrop and no header/footer
            </p>
            <Button onClick={() => setChatModalOpen(true)} width='full'>
              Open Chat Modal
            </Button>
          </div>

          {/* Custom Icon Modal */}
          <div className='bg-surface rounded-lg p-4 border border-border'>
            <h3 className='text-sm font-medium text-text-primary mb-2'>
              Custom Icon Modal
            </h3>
            <p className='text-xs text-text-secondary mb-4'>
              Modal with custom Package icon
            </p>
            <Button onClick={() => setCustomIconModalOpen(true)} width='full'>
              Open Custom Icon
            </Button>
          </div>

          {/* Footer Modal */}
          <div className='bg-surface rounded-lg p-4 border border-border'>
            <h3 className='text-sm font-medium text-text-primary mb-2'>
              Modal with Footer
            </h3>
            <p className='text-xs text-text-secondary mb-4'>
              Modal with action buttons in footer
            </p>
            <Button onClick={() => setFooterModalOpen(true)} width='full'>
              Open with Footer
            </Button>
          </div>

          {/* Edit Order Modal */}
          <div className='bg-surface rounded-lg p-4 border border-border'>
            <h3 className='text-sm font-medium text-text-primary mb-2'>
              Edit Order Modal
            </h3>
            <p className='text-xs text-text-secondary mb-4'>
              Complete implementation from Figma design
            </p>
            <Button onClick={() => setEditOrderModalOpen(true)} width='full'>
              Open Edit Order
            </Button>
          </div>

          {/* Empty Image State Modal */}
          <div className='bg-surface rounded-lg p-4 border border-border'>
            <h3 className='text-sm font-medium text-text-primary mb-2'>
              Empty Image State
            </h3>
            <p className='text-xs text-text-secondary mb-4'>
              Modal showing upload UI when no image exists
            </p>
            <Button onClick={() => setEmptyImageModalOpen(true)} width='full'>
              Open Empty State
            </Button>
          </div>

          {/* Search Modal */}
          <div className='bg-surface rounded-lg p-4 border border-border'>
            <h3 className='text-sm font-medium text-text-primary mb-2'>
              Search Modal
            </h3>
            <p className='text-xs text-text-secondary mb-4'>
              Command palette with recent searches and suggestions
            </p>
            <Button onClick={() => setSearchModalOpen(true)} width='full'>
              Open Search Modal
            </Button>
          </div>

          {/* Upload Modal */}
          <div className='bg-surface rounded-lg p-4 border border-border'>
            <h3 className='text-sm font-medium text-text-primary mb-2'>
              Upload Modal
            </h3>
            <p className='text-xs text-text-secondary mb-4'>
              File upload modal with drag & drop and progress tracking
            </p>
            <Button onClick={() => setUploadModalOpen(true)} width='full'>
              Open Upload Modal
            </Button>
          </div>

          {/* File Upload Component */}
          <div className='bg-surface rounded-lg p-4 border border-border'>
            <h3 className='text-sm font-medium text-text-primary mb-2'>
              File Upload Component
            </h3>
            <p className='text-xs text-text-secondary mb-4'>
              Standalone file upload component with preview
            </p>
            <div className='mt-4'>
              <FileUpload
                label='Upload File'
                value={fileUploadValue}
                onChange={setFileUploadValue}
                onRemove={() => setFileUploadValue(null)}
                accept='image/*,.pdf'
                maxSize={10}
                height='150px'
              />
            </div>
          </div>

          {/* File Card Component */}
          <div className='bg-surface rounded-lg p-4 border border-border'>
            <h3 className='text-sm font-medium text-text-primary mb-2'>
              File Card Component
            </h3>
            <p className='text-xs text-text-secondary mb-4'>
              File card with uploading and completed states
            </p>
            <div className='space-y-3'>
              <FileCard
                fileName='My_Portfolio.pdf'
                fileSize={890000}
                uploadedSize={60000}
                status='uploading'
                progress={7}
                onCancel={() => console.log("Cancel upload")}
              />
              <FileCard
                fileName='Design_Award_Certificate.pdf'
                fileSize={812000}
                status='completed'
                onDelete={() => console.log("Delete file")}
              />
              <FileCard
                fileName='Large_Document.pdf'
                fileSize={2500000}
                uploadedSize={1500000}
                status='uploading'
                progress={60}
                onCancel={() => console.log("Cancel upload")}
              />
              <FileCard
                fileName='Custom_Background_File.pdf'
                fileSize={500000}
                status='completed'
                backgroundColor='#1a1a2e'
                onDelete={() => console.log("Delete file")}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Basic Modal */}
      <Modal
        open={basicModalOpen}
        onOpenChange={setBasicModalOpen}
        title='Basic Modal'
        description='This is a basic modal example'
      >
        <div className='p-6'>
          <p className='text-text-secondary mb-4'>
            This is a basic modal with default settings. It uses the default
            Clipboard icon and has no footer.
          </p>
          <div className='bg-surface rounded-lg p-4 border border-border'>
            <p className='text-sm text-text-primary'>
              You can put any content here - forms, tables, images, etc.
            </p>
          </div>
        </div>
      </Modal>

      {/* Custom Icon Modal */}
      <Modal
        open={customIconModalOpen}
        onOpenChange={setCustomIconModalOpen}
        title='Custom Icon'
        description='Modal with a custom Package icon'
        icon={<Package className='w-5 h-5 text-text-primary' />}
      >
        <div className='p-6'>
          <p className='text-text-secondary mb-4'>
            This modal uses a custom Package icon instead of the default
            Clipboard icon.
          </p>
          <div className='space-y-3'>
            <div className='bg-surface rounded-lg p-3 border border-border'>
              <p className='text-sm text-text-primary font-medium mb-1'>
                Product Name
              </p>
              <p className='text-xs text-text-secondary'>
                Jordan 4 University Blue
              </p>
            </div>
            <div className='bg-surface rounded-lg p-3 border border-border'>
              <p className='text-sm text-text-primary font-medium mb-1'>SKU</p>
              <p className='text-xs text-text-secondary'>PRD-12345</p>
            </div>
          </div>
        </div>
      </Modal>

      {/* Footer Modal */}
      <Modal
        open={footerModalOpen}
        onOpenChange={setFooterModalOpen}
        title='Confirm Action'
        description='Please review before proceeding'
        icon={<Edit className='w-5 h-5 text-text-primary' />}
        footer={
          <div className='flex items-center justify-between'>
            <p className='text-xs text-text-tertiary'>
              This action cannot be undone
            </p>
            <div className='flex gap-3'>
              <ModalClose asChild>
                <PrimaryButton>Cancel</PrimaryButton>
              </ModalClose>
              <SecondaryButton
                onClick={() => {
                  alert("Action confirmed!");
                  setFooterModalOpen(false);
                }}
              >
                Confirm
              </SecondaryButton>
            </div>
          </div>
        }
      >
        <div className='p-6'>
          <p className='text-text-secondary mb-4'>
            This modal includes action buttons in the footer section.
          </p>
          <div className='bg-surface rounded-lg p-4 border border-border'>
            <h3 className='text-sm font-medium text-text-primary mb-2'>
              Important Information
            </h3>
            <ul className='list-disc list-inside space-y-1'>
              <li className='text-xs text-text-secondary'>
                This is a permanent action
              </li>
              <li className='text-xs text-text-secondary'>
                All data will be updated
              </li>
              <li className='text-xs text-text-secondary'>
                Notifications will be sent
              </li>
            </ul>
          </div>
        </div>
      </Modal>

      {/* Edit Order Modal - Real Implementation */}
      <EditOrderModal
        open={editOrderModalOpen}
        onOpenChange={setEditOrderModalOpen}
      />

      {/* Edit Order Modal - Empty Image State */}
      <EditOrderModal
        open={emptyImageModalOpen}
        onOpenChange={setEmptyImageModalOpen}
        orderData={{
          productName: "New Product",
          productImage: "",
          soldDate: "",
          productId: "",
          soldPrice: 0,
          marketplace: "Facebook",
          customer: {
            name: "John Doe",
            avatar: "/images/customer.jpg",
          },
          status: "Awaiting",
          trackingId: "",
          carrier: "USPS",
          notes: "",
        }}
      />

      {/* Search Modal */}
      <SearchModal open={searchModalOpen} onOpenChange={setSearchModalOpen} />

      {/* Icon Showcase */}
      <div className='bg-background-table rounded-xl border border-border-table p-6'>
        <h2 className='text-lg font-semibold text-text-primary mb-4'>
          Custom Icon Components
        </h2>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6'>
          {/* Status Icons - Green */}
          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#35BB8915] rounded-lg'>
              <CheckIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>CheckIcon</p>
              <p className='text-[10px] text-text-secondary'>#35BB89</p>
            </div>
          </div>

          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#35BB8915] rounded-lg'>
              <CheckSquareIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>
                CheckSquareIcon
              </p>
              <p className='text-[10px] text-text-secondary'>#35BB89</p>
            </div>
          </div>

          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#35BB8915] rounded-lg'>
              <CartIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>CartIcon</p>
              <p className='text-[10px] text-text-secondary'>#35BB89</p>
            </div>
          </div>

          {/* Process Icons - Blue */}
          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#96A9F915] rounded-lg'>
              <LoaderIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>
                LoaderIcon
              </p>
              <p className='text-[10px] text-text-secondary'>#96A9F9</p>
            </div>
          </div>

          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#96A9F915] rounded-lg'>
              <ArchiveIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>
                ArchiveIcon
              </p>
              <p className='text-[10px] text-text-secondary'>#96A9F9</p>
            </div>
          </div>

          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#96A9F915] rounded-lg'>
              <TruckIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>TruckIcon</p>
              <p className='text-[10px] text-text-secondary'>#96A9F9</p>
            </div>
          </div>

          {/* Warning Icons - Yellow */}
          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#F0BD3815] rounded-lg'>
              <ClockSquareIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>
                ClockSquareIcon
              </p>
              <p className='text-[10px] text-text-secondary'>#F0BD38</p>
            </div>
          </div>

          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#F0BD3815] rounded-lg'>
              <ClockQuestionIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>
                ClockQuestionIcon
              </p>
              <p className='text-[10px] text-text-secondary'>#F0BD38</p>
            </div>
          </div>

          {/* Action Icons - Gray */}
          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#9CA3AF15] rounded-lg'>
              <EditIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>EditIcon</p>
              <p className='text-[10px] text-text-secondary'>#9CA3AF</p>
            </div>
          </div>

          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#9CA3AF15] rounded-lg'>
              <ListIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>ListIcon</p>
              <p className='text-[10px] text-text-secondary'>#9CA3AF</p>
            </div>
          </div>

          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#9CA3AF15] rounded-lg'>
              <DuplicateIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>
                DuplicateIcon
              </p>
              <p className='text-[10px] text-text-secondary'>#9CA3AF</p>
            </div>
          </div>

          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#9CA3AF15] rounded-lg'>
              <PlusCircleIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>
                PlusCircleIcon
              </p>
              <p className='text-[10px] text-text-secondary'>#9CA3AF</p>
            </div>
          </div>

          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#9CA3AF15] rounded-lg'>
              <SortZAIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>
                SortZAIcon
              </p>
              <p className='text-[10px] text-text-secondary'>#9CA3AF</p>
            </div>
          </div>

          {/* Danger Icon - Red */}
          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#DF1C4115] rounded-lg'>
              <TrashIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>TrashIcon</p>
              <p className='text-[10px] text-text-secondary'>#DF1C41</p>
            </div>
          </div>

          {/* Neutral Icon */}
          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#868C9815] rounded-lg'>
              <EllipsisIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>
                EllipsisIcon
              </p>
              <p className='text-[10px] text-text-secondary'>#868C98</p>
            </div>
          </div>

          {/* Arrow Icons - White */}
          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#FFFFFF15] rounded-lg'>
              <ArrowUpIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>
                ArrowUpIcon
              </p>
              <p className='text-[10px] text-text-secondary'>#FFFFFF</p>
            </div>
          </div>

          <div className='flex flex-col items-center gap-3 p-4 bg-surface rounded-lg border border-border'>
            <div className='w-12 h-12 flex items-center justify-center bg-[#FFFFFF15] rounded-lg'>
              <ArrowDownIcon />
            </div>
            <div className='text-center'>
              <p className='text-xs font-medium text-text-primary'>
                ArrowDownIcon
              </p>
              <p className='text-[10px] text-text-secondary'>#FFFFFF</p>
            </div>
          </div>
        </div>
      </div>

      {/* Status Badge Showcase */}
      <div className='bg-background-table rounded-xl border border-border-table p-6'>
        <h2 className='text-lg font-semibold text-text-primary mb-4'>
          Status Badge Components
        </h2>

        {/* Order Statuses */}
        <div className='mb-6'>
          <h3 className='text-sm font-medium text-text-primary mb-3'>
            Order Statuses
          </h3>
          <div className='flex flex-wrap gap-3'>
            <StatusBadge status='in transit' type='order' />
            <StatusBadge status='in-transit' type='order' />
            <StatusBadge status='In Transit' type='order' />
            <StatusBadge status='awaiting' type='order' />
            <StatusBadge status='Awaiting' type='order' />
            <StatusBadge status='completed' type='order' />
            <StatusBadge status='Completed' type='order' />
            <StatusBadge status='delivered' type='order' />
            <StatusBadge status='Delivered' type='order' />
            <StatusBadge status='ready for shipping' type='order' />
            <StatusBadge status='ready-for-shipping' type='order' />
            <StatusBadge status='Ready For Shipping' type='order' />
            <StatusBadge status='canceled' type='order' />
            <StatusBadge status='cancelled' type='order' />
            <StatusBadge status='Canceled' type='order' />
          </div>
        </div>

        {/* Inventory Statuses */}
        <div className='mb-6'>
          <h3 className='text-sm font-medium text-text-primary mb-3'>
            Inventory Statuses
          </h3>
          <div className='flex flex-wrap gap-3'>
            <StatusBadge status='listed' type='inventory' />
            <StatusBadge status='Listed' type='inventory' />
            <StatusBadge status='unlisted' type='inventory' />
            <StatusBadge status='Unlisted' type='inventory' />
            <StatusBadge status='sold' type='inventory' />
            <StatusBadge status='Sold' type='inventory' />
          </div>
        </div>

        {/* Sales Statuses */}
        <div className='mb-6'>
          <h3 className='text-sm font-medium text-text-primary mb-3'>
            Sales Statuses
          </h3>
          <div className='flex flex-wrap gap-3'>
            <StatusBadge status='sold' type='sales' />
            <StatusBadge status='Sold' type='sales' />
          </div>
        </div>

        {/* Transaction Statuses */}
        <div className='mb-6'>
          <h3 className='text-sm font-medium text-text-primary mb-3'>
            Transaction Statuses
          </h3>
          <div className='flex flex-wrap gap-3'>
            <StatusBadge status='resolved' type='transaction' />
            <StatusBadge status='Resolved' type='transaction' />
            <StatusBadge status='archived' type='transaction' />
            <StatusBadge status='Archived' type='transaction' />
          </div>
        </div>

        {/* Expense Statuses */}
        <div className='mb-6'>
          <h3 className='text-sm font-medium text-text-primary mb-3'>
            Expense Statuses
          </h3>
          <div className='flex flex-wrap gap-3'>
            <StatusBadge status='one time' type='expense' />
            <StatusBadge status='one-time' type='expense' />
            <StatusBadge status='onetime' type='expense' />
            <StatusBadge status='One Time' type='expense' />
            <StatusBadge status='non recurring' type='expense' />
            <StatusBadge status='non-recurring' type='expense' />
            <StatusBadge status='nonrecurring' type='expense' />
            <StatusBadge status='Non Recurring' type='expense' />
            <StatusBadge status='monthly' type='expense' />
            <StatusBadge status='Monthly' type='expense' />
            <StatusBadge status='weekly' type='expense' />
            <StatusBadge status='Weekly' type='expense' />
            <StatusBadge status='bi weekly' type='expense' />
            <StatusBadge status='bi-weekly' type='expense' />
            <StatusBadge status='biweekly' type='expense' />
            <StatusBadge status='Bi Weekly' type='expense' />
            <StatusBadge status='yearly' type='expense' />
            <StatusBadge status='Yearly' type='expense' />
          </div>
        </div>

        <div className='w-[380px]'>
          <NotificationCard
            type='message'
            unread={true}
            platformImage='/images/john_doe.jpg'
            platformAlt='John Doe'
            title='New message from John Doe'
            time='2 minutes ago'
          />
        </div>
      </div>

      {/* Notification Cards Showcase */}
      <div className='bg-background-table rounded-xl border border-border-table p-6'>
        <h2 className='text-lg font-semibold text-text-primary mb-4'>
          Notification Card Components
        </h2>

        <div className='space-y-6'>
          {/* Sale Notification */}
          <div>
            <h3 className='text-sm font-medium text-text-primary mb-3'>
              Sale Notification
            </h3>
            <div className='w-[480px]'>
              <NotificationCard
                type='sale'
                unread={true}
                platformImage='/icons/marketplace/mercari.svg'
                platformAlt='Mercari'
                title='You have made a sale'
                time='2 hours ago'
                actions={[
                  {
                    id: "ignore",
                    label: "Ignore",
                    type: "secondary",
                  },
                  {
                    id: "print",
                    label: "Print Label",
                    type: "primary",
                  },
                ]}
              />
            </div>
          </div>

          {/* Shipping Status Notification */}
          <div>
            <h3 className='text-sm font-medium text-text-primary mb-3'>
              Shipping Status Notification
            </h3>
            <div className='w-[480px]'>
              <NotificationCard
                type='shipping_status'
                unread={true}
                platformImage='/icons/marketplace/ups.svg'
                platformAlt='UPS'
                title='Shipping status has changed'
                time='3 hours ago'
                shippingStatus={{
                  from: "in_transit",
                  to: "delivered",
                  fromLabel: "In Transit",
                  toLabel: "Delivered",
                }}
              />
            </div>
          </div>

          {/* Message Notification */}
          <div>
            <h3 className='text-sm font-medium text-text-primary mb-3'>
              Message Notification
            </h3>
            <div className='w-[480px]'>
              <NotificationCard
                type='message'
                unread={true}
                platformImage='/icons/marketplace/ebay.svg'
                platformAlt='eBay'
                title='santos kling has sent a message'
                time='5 hours ago'
                messagePreview='Lorem ipsum dolor sit amet consectetur. Metus eget morbi feugiat duis.'
                actions={[
                  {
                    id: "ignore",
                    label: "Ignore",
                    type: "secondary",
                  },
                  {
                    id: "respond",
                    label: "Respond",
                    type: "primary",
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      <UploadModal
        open={uploadModalOpen}
        onOpenChange={setUploadModalOpen}
        onUpload={(files) => {
          console.log("Uploaded files:", files);
          alert(`Successfully uploaded ${files.length} file(s)`);
        }}
        title='Upload Files'
        description='Select and Upload the files of your choice'
        maxFiles={5}
        maxSize={50}
        accept='image/*,.pdf,.mp4'
      />
    </div>
  );
}
