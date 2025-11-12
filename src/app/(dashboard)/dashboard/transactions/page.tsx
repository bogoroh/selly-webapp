"use client";
import { ActionButton } from "@/components/common/table/ActionButton";
import { Checkbox } from "@/components/common/table/Checkbox";
import { Transaction } from "@/types/dashboard";
import {
  ArrowUp,
  EllipsisVertical,
  ArrowDown,
  Clock,
  Archive,
  Edit,
  MoreHorizontal,
  CheckCircle,
  PlusCircle,
  Trash2,
} from "lucide-react";
import Pagination from "@/components/common/Pagination";
import { TableLayout } from "@/components/common/table/TableLayout";
import TableHeader from "../_components/TableHeader";
import Table from "@/components/common/Table";
import { transactionsHeaders } from "../_constant/tableHeaders";
import { transactions } from "../_constant";
import Header from "../_components/Header";
import { StatusBadge } from "@/components/common/StatusBadge";
import Dropdown, { DropdownItem } from "@/components/common/Dropdown";
import { useState, useEffect } from "react";

const TransactionsPage = () => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  // Handle dropdown open/close with proper state management
  const handleDropdownOpen = (id: string) => {
    setOpenDropdownId(id);
  };

  const handleDropdownClose = () => {
    setOpenDropdownId(null);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (
        !target.closest("[data-dropdown-trigger]") &&
        !target.closest("[data-dropdown-content]")
      ) {
        setOpenDropdownId(null);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [openDropdownId]);

  // Transaction dropdown items matching the design
  const transactionDropdownItems: DropdownItem[] = [
    {
      id: "edit",
      label: "Edit",
      icon: <Edit className='w-[14px] h-[14px] text-text-action-menu-icon' />,
      onClick: () => console.log("Edit transaction"),
    },
    {
      id: "apply-rule",
      label: "Apply Rule",
      icon: (
        <PlusCircle className='w-[14px] h-[14px] text-text-action-menu-icon' />
      ),
      onClick: () => console.log("Apply rule"),
      borderBottom: true,
    },

    {
      id: "archive",
      label: "Archive",
      icon: (
        <Archive className='w-[14px] h-[14px] text-text-action-menu-icon' />
      ),
      onClick: () => console.log("Archive transaction"),
    },
    {
      id: "more",
      label: "More",
      icon: (
        <MoreHorizontal className='w-[14px] h-[14px] text-text-action-menu-icon' />
      ),
      borderBottom: true,
      submenu: [
        {
          id: "mark-as-header",
          label: "Mark As",
          disabled: true,
        },
        {
          id: "awaiting",
          label: "Awaiting",
          icon: (
            <Clock className='w-[14px] h-[14px] text-text-awaiting-icon-dropdown' />
          ),
          onClick: () => console.log("Mark as awaiting"),
        },
        {
          id: "resolved",
          label: "Resolved",
          icon: (
            <CheckCircle className='w-[14px] h-[14px] text-text-resolved-icon-dropdown' />
          ),
          onClick: () => console.log("Mark as resolved"),
        },
        {
          id: "archived",
          label: "Archived",
          icon: (
            <Archive className='w-[14px] h-[14px] text-text-archived-icon-dropdown' />
          ),
          onClick: () => console.log("Mark as archived"),
        },
      ],
    },
    {
      id: "delete-item",
      label: "Delete Item",
      icon: (
        <Trash2 className='w-[14px] h-[14px] text-text-delete-icon-dropdown' />
      ),
      onClick: () => console.log("Apply rule"),
    },
  ];

  const customRenderers = {
    Check: (value: boolean, row: Transaction) => <Checkbox checked={false} />,
    purchaseDate: (value: string, row: Transaction) => (
      <p className='text-sm text-text-primary font-normal'>{value}</p>
    ),
    type: (value: "Sent" | "Received", row: Transaction) => (
      <div className='flex items-center gap-2'>
        <div className='w-8 h-8 p-1 rounded-full bg-background-transaction-type border border-border-transaction-type flex items-center justify-center'>
          {value === "Received" ? (
            <ArrowDown className='w-[14px] h-[14px] text-text-primary' />
          ) : (
            <ArrowUp className='w-[14px] h-[14px] text-text-primary' />
          )}
        </div>
        <p className='text-sm text-text-primary font-normal'>{value}</p>
      </div>
    ),
    amount: (value: number, row: Transaction) => (
      <p className='text-sm text-text-primary font-normal'>
        $ {value.toFixed(2)}
      </p>
    ),
    account: (value: { type: string; number: string }, row: Transaction) => (
      <div className='flex flex-col gap-1'>
        <p className='text-sm text-text-primary font-normal'>{value.type}</p>
        <p className='text-[11px] text-text-table-orderId font-normal'>
          {value.number}
        </p>
      </div>
    ),
    status: (value: "Awaiting" | "Resolved" | "Archived", row: Transaction) => (
      <StatusBadge status={value} type='transaction' />
    ),
    merchant: (value: string, row: Transaction) => (
      <p className='text-sm text-text-primary font-normal'>{value}</p>
    ),
    actions: (value: string, row: Transaction) => (
      <Dropdown
        trigger={
          <ActionButton>
            <EllipsisVertical className='w-[14.5px] h-[14.5px] text-text-primary' />
          </ActionButton>
        }
        isOpen={openDropdownId === row.id}
        onOpen={() => handleDropdownOpen(row.id)}
        onClose={handleDropdownClose}
        items={transactionDropdownItems}
        placement='bottom-end'
        width='180px'
        showSubmenuOnHover={true}
        closeOnSelect={true}
      />
    ),
  };
  return (
    <div className='flex flex-col gap-4'>
      <Header
        title='Transactions'
        description='Track your transactions and payment history.'
      />

      <TableLayout>
        <TableHeader />
        <Table<Transaction>
          headers={[
            {
              key: "Check",
              label: <Checkbox />,
            },
            ...transactionsHeaders,
          ]}
          data={transactions}
          customRenderers={customRenderers}
        />
        <Pagination />
      </TableLayout>
    </div>
  );
};

export default TransactionsPage;
