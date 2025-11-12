"use client";
import { ActionButton } from "@/components/common/table/ActionButton";
import { Checkbox } from "@/components/common/table/Checkbox";
import { Expense, ExpenseProduct } from "@/types/dashboard";
import {
  EllipsisVertical,
  PrinterIcon,
  CircleDot,
  Check,
  X,
  Edit,
  Copy,
  Archive,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import { Clipboard } from "lucide-react";
import Pagination from "@/components/common/Pagination";
import { TableLayout } from "@/components/common/table/TableLayout";
import TableHeader from "../_components/TableHeader";
import Table from "@/components/common/Table";
import { expensesHeaders } from "../_constant/tableHeaders";
import { expenses } from "../_constant";
import Header from "../_components/Header";
import { StatusBadge } from "@/components/common/StatusBadge";
import Dropdown, { DropdownItem } from "@/components/common/Dropdown";
import { useState } from "react";

const ExpensesPage = () => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const expensesDropdownItems: DropdownItem[] = [
    {
      id: "edit",
      label: "Edit",
      icon: <Edit className='w-[14px] h-[14px] text-text-action-menu-icon' />,
      onClick: () => console.log("Edit transaction"),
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
    Check: (value: boolean, row: Expense) => <Checkbox checked={false} />,
    purchaseDate: (value: string, row: Expense) => (
      <p className='text-sm text-text-primary font-normal'>${value}</p>
    ),
    product: (value: ExpenseProduct, row: Expense) => (
      <div className='flex gap-2 items-center'>
        <Image
          src={value.image}
          alt={value.name}
          width={24}
          height={24}
          className='w-6 h-6 rounded-full border border-border-table-productImage object-cover'
        />
        <p className='text-sm text-text-primary font-normal'>{value.name}</p>
      </div>
    ),
    type: (value: string, row: Expense) => (
      <StatusBadge status={value} type='expense' />
    ),
    size: (value: string, row: Expense) => (
      <p className='text-sm text-text-primary font-normal'>{value}</p>
    ),
    purchaseTotal: (value: number, row: Expense) => (
      <p className='text-sm text-text-primary font-normal'>
        ${value.toFixed(2)}
      </p>
    ),
    purchasedFrom: (value: string, row: Expense) => (
      <div className='flex gap-[10px] items-center'>
        <Image
          src={`/images/logo.svg`}
          alt={value}
          width={24}
          height={24}
          className='w-6 h-6 rounded-full border-border-table-productImage object-cover'
        />
        <p className='text-sm text-text-primary font-normal'>{value}</p>
      </div>
    ),
    actions: (value: string, row: Expense) => (
      <div className='flex gap-2'>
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
          items={expensesDropdownItems}
          placement='bottom-end'
          width='180px'
          closeOnSelect={true}
        />
      </div>
    ),
  };
  return (
    <div className='flex flex-col gap-4'>
      <Header title='Expense' description='Track your expense and metrices.' />

      <TableLayout>
        <TableHeader />
        <Table<Expense>
          headers={[
            {
              key: "Check",
              label: <Checkbox />,
            },
            ...expensesHeaders,
          ]}
          data={expenses}
          customRenderers={customRenderers}
        />
        <Pagination />
      </TableLayout>
    </div>
  );
};

export default ExpensesPage;
