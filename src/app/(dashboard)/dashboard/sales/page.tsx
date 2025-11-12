import React from "react";
import Header from "../_components/Header";
import { StatusBadge } from "@/components/common/StatusBadge";
import Pagination from "@/components/common/Pagination";
import { TableLayout } from "@/components/common/table/TableLayout";
import TableHeader from "./_components/TableHeader";
import { ActionButton } from "@/components/common/table/ActionButton";
import {
  Check,
  CircleDot,
  EllipsisVertical,
  Loader,
  PrinterIcon,
  X,
} from "lucide-react";
import { Order, Product, Sales } from "@/types/dashboard";
import { Checkbox } from "@/components/common/table/Checkbox";
import Table from "@/components/common/Table";
import { salesHeaders } from "../_constant/tableHeaders";
import { sales } from "../_constant";
import ProductCell from "../_components/ProductCell";

const SalesPage = () => {
  const customRenderers = {
    Check: (value: boolean, row: Sales) => <Checkbox checked={false} />,
    dateSold: (value: string, row: Sales) => (
      <p className='text-sm text-text-primary font-normal'>{value}</p>
    ),
    product: (value: Product, row: Sales) => <ProductCell product={value} />,
    size: (value: string, row: Sales) => (
      <p className='text-sm text-text-primary font-normal'>{value}</p>
    ),
    purchaseTotal: (value: number, row: Sales) => (
      <p className='text-sm text-text-primary font-normal'>${value}</p>
    ),
    listPrice: (value: number, row: Sales) => (
      <p className='text-sm text-text-primary font-normal'>${value}</p>
    ),
    profit: (value: number, row: Sales) => {
      // Determine color based on profit value from backend
      let colorClass = "text-text-primary"; // No profit, no loss (break even)
      if (value > 0) {
        colorClass = "text-text-success"; // Profit
      } else if (value < 0) {
        colorClass = "text-text-error"; // Loss
      }

      return (
        <p className={`text-sm font-normal ${colorClass}`}>
          ${value.toFixed(2)}
        </p>
      );
    },
    status: (value: string, row: Sales) => (
      <StatusBadge status={value} type='sales' />
    ),
    actions: (value: string, row: Sales) => (
      <div className='flex gap-2'>
        <ActionButton>
          <EllipsisVertical className='w-[14.5px] h-[14.5px] text-text-primary' />
        </ActionButton>
      </div>
    ),
  };
  return (
    <div className='flex flex-col gap-6'>
      <Header title='Sales' description='Track your sales and metrices.' />

      <TableLayout>
        <TableHeader />
        <Table<Sales>
          headers={[
            {
              key: "Check",
              label: <Checkbox />,
            },
            ...salesHeaders,
          ]}
          data={sales}
          customRenderers={customRenderers}
        />
        <Pagination />
      </TableLayout>
    </div>
  );
};

export default SalesPage;
