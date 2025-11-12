"use client";
import { ActionButton } from "@/components/common/table/ActionButton";
import { Checkbox } from "@/components/common/table/Checkbox";
import { Listing, Product } from "@/types/dashboard";
import {
  EllipsisVertical,
  PrinterIcon,
  CircleDot,
  Check,
  X,
  ChevronDown,
  Trash2,
  Edit,
} from "lucide-react";
import Image from "next/image";
import { Clipboard } from "lucide-react";
import Pagination from "@/components/common/Pagination";
import { TableLayout } from "@/components/common/table/TableLayout";
import TableHeader from "../_components/TableHeader";
import Table from "@/components/common/Table";
import { listingsHeaders } from "../_constant/tableHeaders";
import { listings } from "../_constant";
import Header from "../_components/Header";
import ProductCell from "../_components/ProductCell";
import Dropdown, { DropdownItem } from "@/components/common/Dropdown";
import { useState } from "react";

const ListingsPage = () => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const listingsDropdownItems: DropdownItem[] = [
    {
      id: "edit",
      label: "Edit",
      icon: <Edit className='w-[14px] h-[14px] text-text-action-menu-icon' />,
      onClick: () => console.log("Edit transaction"),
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
    Check: (value: boolean, row: Listing) => <Checkbox checked={false} />,
    listedDate: (value: string, row: Listing) => (
      <p className='text-sm text-text-primary font-normal'>{value}</p>
    ),
    product: (value: Product, row: Listing) => <ProductCell product={value} />,
    size: (value: string, row: Listing) => (
      <p className='text-sm text-text-primary font-normal'>{value}</p>
    ),
    listPrice: (value: number, row: Listing) => (
      <p className='text-sm text-text-primary font-normal'>
        ${value.toFixed(2)}
      </p>
    ),
    unrealizedProfit: (value: number, row: Listing) => (
      <p className={`text-sm font-normal text-text-primary`}>
        ${Math.abs(value).toFixed(2)}
      </p>
    ),
    listedOn: (value: string, row: Listing) => (
      <button className='flex items-center gap-[6px] w-[139px] h-8 px-2 py-2 bg-background-marketplace-button shadow-marketplace-button rounded-lg hover:opacity-80 transition-opacity'>
        <Image
          src={`/icons/marketplace/${value.toLowerCase()}.svg`}
          alt={value}
          width={16}
          height={16}
          className='w-4 h-4'
        />
        <p className='text-sm text-text-primary font-normal flex-1'>{value}</p>
        <ChevronDown className='w-4 h-4 text-text-chevron-marketplace' />
      </button>
    ),
    actions: (value: string, row: Listing) => (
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
          items={listingsDropdownItems}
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
        title='Listings'
        description='Track your listings and metrices.'
      />

      <TableLayout>
        <TableHeader />
        <Table<Listing>
          headers={[
            {
              key: "Check",
              label: <Checkbox />,
            },
            ...listingsHeaders,
          ]}
          data={listings}
          customRenderers={customRenderers}
        />
        <Pagination />
      </TableLayout>
    </div>
  );
};

export default ListingsPage;
