"use client";
import { ActionButton } from "@/components/common/table/ActionButton";
import { Checkbox } from "@/components/common/table/Checkbox";
import { Inventory, Product } from "@/types/dashboard";
import {
  EllipsisVertical,
  FileText,
  PrinterIcon,
  CircleDot,
  Check,
  X,
  Edit,
  PlusCircle,
  Archive,
  MoreHorizontal,
  Trash2,
  List,
  Copy,
} from "lucide-react";
import Image from "next/image";
import { Clipboard } from "lucide-react";
import Pagination from "@/components/common/Pagination";
import { TableLayout } from "@/components/common/table/TableLayout";
import TableHeader from "../_components/TableHeader";
import Table from "@/components/common/Table";
import { inventoryHeaders } from "../_constant/tableHeaders";
import { inventory } from "../_constant";
import Header from "../_components/Header";
import { StatusBadge } from "@/components/common/StatusBadge";
import InfoCard from "./_components/InfoCard";
import ProductCell from "../_components/ProductCell";
import Dropdown, { DropdownItem } from "@/components/common/Dropdown";
import { useState } from "react";
import { Clipboard2Icon, ClipboardIcon } from "@/icons";
// Info cards data
const infoCardsData = [
  {
    title: "Inventory Cost",
    value: 32413.92,
    percentageChange: 20,
    icon: <ClipboardIcon />,
    isPositive: true,
    isCurrency: true,
  },
  {
    title: "Inventory Value",
    value: 45182.27,
    percentageChange: 20,
    icon: <ClipboardIcon />,
    isPositive: false,
    isCurrency: true,
  },
  {
    title: "Total Items",
    value: 57,
    percentageChange: 20,
    icon: <ClipboardIcon />,
    isPositive: false,
    isCurrency: false,
  },
  {
    title: "Total Listed",
    value: 54,
    percentageChange: 20,
    icon: <ClipboardIcon />,
    isPositive: false,
    isCurrency: false,
  },
];
const InventoryPage = () => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const inventoryDropdownItems: DropdownItem[] = [
    {
      id: "edit",
      label: "Edit",
      icon: <Edit className='w-[14px] h-[14px] text-text-action-menu-icon' />,
      onClick: () => console.log("Edit transaction"),
    },
    {
      id: "list",
      label: "List",
      icon: <List className='w-[14px] h-[14px] text-text-action-menu-icon' />,
      onClick: () => console.log("Apply rule"),
    },

    {
      id: "duplicate",
      label: "Duplicate",
      icon: <Copy className='w-[14px] h-[14px] text-text-action-menu-icon' />,
      onClick: () => console.log("Archive transaction"),
      borderBottom: true,
    },
    {
      id: "archive",
      label: "Archive",
      icon: (
        <Archive className='w-[14px] h-[14px] text-text-action-menu-icon' />
      ),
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
    Check: (value: boolean, row: Inventory) => <Checkbox checked={false} />,
    purchaseDate: (value: string, row: Inventory) => (
      <p className='text-sm text-text-primary font-normal'>{value}</p>
    ),
    product: (value: Product, row: Inventory) => (
      <ProductCell product={value} />
    ),
    size: (value: string, row: Inventory) => (
      <p className='text-sm text-text-primary font-normal'>{value}</p>
    ),
    purchaseTotal: (value: number, row: Inventory) => (
      <p className='text-sm text-text-primary font-normal'>
        ${value.toFixed(2)}
      </p>
    ),
    unrealizedProfit: (value: number, row: Inventory) => (
      <p
        className={`text-sm font-normal ${
          value >= 0 ? "text-text-profit-positive" : "text-text-profit-negative"
        }`}
      >
        ${Math.abs(value).toFixed(2)}
      </p>
    ),
    purchasedFrom: (value: string, row: Inventory) => (
      <div className='flex gap-[10px] items-center'>
        <Image
          src={`/icons/marketplace/${value.toLowerCase()}.svg`}
          alt={value}
          width={24}
          height={24}
          className='w-6 h-6 rounded-full border-border-table-productImage object-cover'
        />
        <p className='text-sm text-text-primary font-normal'>{value}</p>
      </div>
    ),
    status: (value: string, row: Inventory) => (
      <StatusBadge status={value} type='inventory' />
    ),
    actions: (value: string, row: Inventory) => (
      <div className='flex gap-2'>
        <Dropdown
          trigger={
            <ActionButton>
              <EllipsisVertical className='w-[14.5px] h-[14.5px] text-text-primary' />
            </ActionButton>
          }
          isOpen={openDropdownId === row.id}
          onOpen={() => setOpenDropdownId(row.id)}
          onClose={() => setOpenDropdownId(null)}
          items={inventoryDropdownItems}
          placement='bottom-end'
          width='180px'
          closeOnSelect={true}
        />
      </div>
    ),
  };
  return (
    <div className='flex flex-col gap-4'>
      <Header
        title='Inventory'
        description='Track your inventory and metrices.'
      />

      <div className='flex flex-wrap gap-2 items-center justify-start'>
        {infoCardsData.map((card, index) => (
          <InfoCard
            key={index}
            title={card.title}
            value={card.value}
            percentageChange={card.percentageChange}
            icon={card.icon}
            isPositive={card.isPositive}
            isCurrency={card.isCurrency}
          />
        ))}
      </div>

      <TableLayout>
        <TableHeader title='Inventory List' />
        <Table<Inventory>
          headers={[
            {
              key: "Check",
              label: <Checkbox />,
            },
            ...inventoryHeaders,
          ]}
          data={inventory}
          customRenderers={customRenderers}
        />
        <Pagination />
      </TableLayout>
    </div>
  );
};

export default InventoryPage;
