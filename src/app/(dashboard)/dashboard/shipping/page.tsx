"use client";
import { Checkbox } from "@/components/common/table/Checkbox";
import { Shipment } from "@/types/dashboard";
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  Calendar,
  Trash2,
  ExternalLink,
} from "lucide-react";
import Image from "next/image";
import { ActionButton } from "@/components/common/table/ActionButton";
import Pagination from "@/components/common/Pagination";
import { TableLayout } from "@/components/common/table/TableLayout";
import TableHeader from "../_components/TableHeader";
import Table from "@/components/common/Table";
import { shippingHeaders } from "../_constant/tableHeaders";
import { shipments } from "../_constant";
import Header from "../_components/Header";
import Link from "next/link";
import ImportTrackingModal from "@/components/common/ImportTrackingModal";
import { useState } from "react";

const ShippingPage = () => {
  const [importTrackingModalOpen, setImportTrackingModalOpen] = useState(false);
  const customRenderers = {
    Check: (value: boolean, row: Shipment) => <Checkbox checked={false} />,
    transaction: (value: { id: string; company: string }, row: Shipment) => (
      <div className='flex gap-2 items-center'>
        <div className='w-6 h-6 rounded-full bg-background-transaction-type border border-border-transaction-type flex items-center justify-center'>
          {value.company.toLowerCase().includes("ups") && (
            <Image
              src='/icons/shipping/ups.svg'
              alt='UPS'
              width={16}
              height={16}
              className='w-4 h-4'
            />
          )}
          {value.company.toLowerCase().includes("usps") && (
            <Image
              src='/icons/shipping/usps.svg'
              alt='USPS'
              width={16}
              height={16}
              className='w-4 h-4'
            />
          )}
          {value.company.toLowerCase().includes("fedex") && (
            <Image
              src='/icons/shipping/fedex.svg'
              alt='FedEx'
              width={16}
              height={16}
              className='w-4 h-4'
            />
          )}
          {!value.company.toLowerCase().includes("ups") &&
            !value.company.toLowerCase().includes("usps") &&
            !value.company.toLowerCase().includes("fedex") && (
              <Package className='w-4 h-4 text-text-primary' />
            )}
        </div>
        <div className='flex flex-col gap-1'>
          <p className='text-sm text-text-primary font-normal'>{value.id}</p>
          <p className='text-[11px] text-text-table-orderId font-normal'>
            {value.company}
          </p>
        </div>
      </div>
    ),
    from: (value: { name: string; address: string }, row: Shipment) => (
      <div className='flex flex-col gap-1'>
        <p className='text-sm text-text-primary font-normal'>{value.name}</p>
        <p className='text-[11px] text-text-table-orderId font-normal'>
          {value.address}
        </p>
      </div>
    ),
    to: (value: { name: string; address: string }, row: Shipment) => (
      <div className='flex flex-col gap-1'>
        <p className='text-sm text-text-primary font-normal'>{value.name}</p>
        <p className='text-[11px] text-text-table-orderId font-normal'>
          {value.address}
        </p>
      </div>
    ),
    shipBy: (value: string, row: Shipment) => (
      <p className='text-sm text-text-primary font-normal'>{value}</p>
    ),
    pickUpStatus: (value: { status: string; id: string }, row: Shipment) => {
      const isPickupRequested =
        value.status?.toLowerCase() === "pickup requested";

      if (isPickupRequested) {
        return (
          <div className='w-fit flex items-center gap-2 px-3 py-2 rounded-[6px] text-xs font-medium text-text-completed'>
            <CheckCircle className='w-3.5 h-3.5' />
            <div className='flex flex-col gap-1'>
              <p>{value.status}</p>
              <div className='flex items-center gap-[5px]'>
                <p className='text-xs text-text-table-orderId'>{value.id}</p>
                <Link href={`/dashboard/shipping/${value.id}`}>
                  <ExternalLink className='w-[14px] h-[14px] text-text-table-orderId' />
                </Link>
              </div>
            </div>
          </div>
        );
      } else {
        return (
          <div className='w-fit flex items-center gap-2 px-3 py-2 rounded-[6px] text-xs font-medium text-text-awaiting'>
            <div className='flex flex-col gap-1'>
              <p>{value.status}</p>
              <div className='flex items-center gap-1'>
                <Clock className='w-3.5 h-3.5' />
                <p className='text-xs text-text-table-orderId'>
                  Pick Up Not Requested
                </p>
              </div>
            </div>
          </div>
        );
      }
    },
    status: (
      value: "Delivered" | "Ready for Shipping" | "In Transit",
      row: Shipment
    ) => {
      const getStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
          case "delivered":
            return "text-text-completed";
          case "ready for shipping":
            return "text-text-awaiting";
          case "in transit":
            return "text-text-inTransit";
          default:
            return "text-text-primary";
        }
      };

      const getStatusIcon = (status: string) => {
        switch (status?.toLowerCase()) {
          case "delivered":
            return CheckCircle;
          case "ready for shipping":
            return Package;
          case "in transit":
            return Truck;
          default:
            return Clock;
        }
      };

      const StatusIcon = getStatusIcon(value);

      return (
        <div
          className={`w-fit flex items-center gap-1.5 px-3 py-2 border border-border-status rounded-[6px] bg-background-status text-xs font-medium ${getStatusColor(
            value
          )}`}
        >
          <StatusIcon className={`w-3.5 h-3.5`} />
          <p>{value}</p>
        </div>
      );
    },
    actions: (value: string, row: Shipment) => (
      <ActionButton>
        <Trash2 className='w-[14.5px] h-[14.5px] text-text-primary' />
      </ActionButton>
    ),
  };
  return (
    <div className='flex flex-col gap-4'>
      <Header
        title='Shipping Tracking'
        description='Track your shipments and delivery status.'
        onAddNewClick={() => setImportTrackingModalOpen(true)}
        actionButtonText='Add Tracking'
      />

      <TableLayout>
        <TableHeader />
        <Table<Shipment>
          headers={[
            {
              key: "Check",
              label: <Checkbox />,
            },
            ...shippingHeaders,
          ]}
          data={shipments}
          customRenderers={customRenderers}
        />
        <Pagination />
      </TableLayout>

      <ImportTrackingModal
        open={importTrackingModalOpen}
        onOpenChange={setImportTrackingModalOpen}
      />
    </div>
  );
};

export default ShippingPage;
