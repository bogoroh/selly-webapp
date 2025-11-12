"use client";
import {
  Clipboard,
  FileText,
  X,
  CircleDot,
  Check,
  Loader,
  PrinterIcon,
  EllipsisVertical,
  Edit,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import InfoCard from "./_components/InfoCard";
import Table from "@/components/common/Table";
import { listOrdersHeaders } from "./_constant/tableHeaders";
import { Checkbox } from "@/components/common/table/Checkbox";
import { orders } from "./_constant";
import { Order, Product } from "@/types/dashboard";
import { ActionButton } from "@/components/common/table/ActionButton";
import TableHeader from "./_components/TableHeader";
import { TableLayout } from "@/components/common/table/TableLayout";
import Pagination from "@/components/common/Pagination";
import Header from "./_components/Header";
import Dropdown, { DropdownItem } from "@/components/common/Dropdown";
import { StatusBadge } from "@/components/common/StatusBadge";
import ProductCell from "./_components/ProductCell";
import { useState } from "react";

import {
  ClipboardIcon,
  DocumentPauseIcon,
  DocumentCrossIcon,
  DocumentCheckIcon,
} from "@/icons";

// Info cards data
const infoCardsData = [
  {
    title: "Awaiting Orders",
    value: 45,
    percentageChange: 20,
    timePeriod: "1M",
    icon: <ClipboardIcon size={25} />,
    isPositive: true,
  },
  {
    title: "Pending Orders",
    value: 45,
    percentageChange: 20,
    timePeriod: "1M",
    icon: <DocumentPauseIcon size={15} />,
    isPositive: false,
  },
  {
    title: "Cancelled Orders",
    value: 45,
    percentageChange: 20,
    timePeriod: "1M",
    icon: <DocumentCrossIcon size={15} />,
    isPositive: false,
  },
  {
    title: "Completed Orders",
    value: 45,
    percentageChange: 20,
    timePeriod: "1M",
    icon: <DocumentCheckIcon size={15} />,
    isPositive: false,
  },
];

export default function Dashboard() {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationTab, setNotificationTab] = useState<
    "unread" | "read" | "archived"
  >("unread");

  const dropdownItems: DropdownItem[] = [
    {
      id: "edit",
      label: "Edit",
      icon: <Edit className='w-[14px] h-[14px] text-text-action-menu-icon' />,
      onClick: () => console.log("Edit order"),
      borderBottom: true,
    },
    {
      id: "delete",
      label: "Delete",
      icon: (
        <Trash2 className='w-[14px] h-[14px] text-text-delete-icon-dropdown' />
      ),
      onClick: () => console.log("Apply rule"),
    },
  ];

  const customRenderers = {
    Check: (value: boolean, row: Order) => <Checkbox checked={false} />,
    orderDate: (value: string, row: Order) => (
      <p className='text-sm text-text-primary font-normal'>{value}</p>
    ),
    product: (value: Product, row: Order) => <ProductCell product={value} />,
    customers: (value: string, row: Order) => (
      <div>
        <div className='flex gap-[10px] items-center'>
          <Image
            src={row.customer.photo}
            alt={row.customer.name}
            width={24}
            height={24}
            className='w-6 h-6 rounded-full border-border-table-productImage object-cover'
          />
          <p className='text-sm text-text-primary font-normal'>
            {row.customer.name}
          </p>
        </div>
      </div>
    ),
    marketplace: (value: string, row: Order) => (
      <div className='flex gap-[10px] items-center'>
        <Image
          src={`/icons/marketplace/${value.toLocaleLowerCase()}.svg`}
          alt={value}
          width={24}
          height={24}
          className='w-6 h-6 rounded-full border-border-table-productImage object-cover'
        />
        <p className='text-sm text-text-primary font-normal'>{value}</p>
      </div>
    ),
    total: (value: number, row: Order) => (
      <p className='text-sm text-text-primary font-normal'>${value}</p>
    ),
    status: (value: string, row: Order) => (
      <StatusBadge status={value} type='order' />
    ),
    actions: (value: string, row: Order) => (
      <div className='flex gap-2 relative'>
        <ActionButton>
          <PrinterIcon className='w-[14.5px] h-[14.5px] text-text-primary' />
        </ActionButton>

        <Dropdown
          trigger={
            <ActionButton>
              <EllipsisVertical className='w-[14.5px] h-[14.5px] text-text-primary' />
            </ActionButton>
          }
          isOpen={openDropdownId === row.id}
          onOpen={() => setOpenDropdownId(row.id)}
          onClose={() => setOpenDropdownId(null)}
          items={dropdownItems}
          placement='bottom-end'
          width='180px'
          closeOnSelect={true}
        />
      </div>
    ),
  };

  return (
    <div className='flex flex-col gap-6'>
      {/* Overlay for closing notification panel */}
      {showNotifications && (
        <div
          className='fixed inset-0 z-40'
          onClick={() => setShowNotifications(false)}
        />
      )}

      <Header title='Dashboard' description='Track your orders and metrices.' />

      {/* info cards */}
      <div className='flex flex-wrap gap-2 items-center justify-start'>
        {infoCardsData.map((card, index) => (
          <InfoCard
            key={index}
            title={card.title}
            value={card.value}
            percentageChange={card.percentageChange}
            timePeriod={card.timePeriod}
            icon={card.icon}
            isPositive={card.isPositive}
          />
        ))}
      </div>

      <TableLayout>
        <TableHeader />
        <Table<Order>
          headers={[
            {
              key: "Check",
              label: <Checkbox />,
            },
            ...listOrdersHeaders,
          ]}
          data={orders}
          customRenderers={customRenderers}
        />
        <Pagination />
      </TableLayout>
    </div>
  );
}
