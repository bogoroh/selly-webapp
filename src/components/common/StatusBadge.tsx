import React from "react";
import {
  CircleDot,
  Check,
  X,
  Loader,
  Clock,
  CheckSquare,
  Archive,
} from "lucide-react";
import { InTransitIcon } from "@/icons";

export type StatusType =
  | "order"
  | "inventory"
  | "sales"
  | "transaction"
  | "expense";

export type StatusVariant =
  // Order statuses
  | "in transit"
  | "awaiting"
  | "completed"
  | "cancelled"
  | "canceled"
  | "delivered"
  | "ready for shipping"
  // Inventory statuses
  | "listed"
  | "unlisted"
  | "sold"
  // Sales statuses
  // Transaction statuses
  | "resolved"
  | "archived"
  // Expense statuses
  | "one time"
  | "onetime"
  | "non recurring"
  | "nonrecurring"
  | "monthly"
  | "weekly"
  | "yearly"
  | "bi weekly"
  | "biweekly";

interface StatusBadgeProps {
  status: string;
  type: StatusType;
  className?: string;
  customStyles?: string; // Custom Tailwind classes to override default styles
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  type,
  className = "",
  customStyles,
}) => {
  // Normalize status string to handle all variations (spaces, hyphens, cases)
  const normalizeStatus = (status: string): string => {
    if (!status) return "";
    return status
      .toLowerCase()
      .trim()
      .replace(/[-_\s]+/g, ""); // Remove all hyphens, underscores, and spaces
  };

  // Map normalized status to canonical form
  const getCanonicalStatus = (status: string): string => {
    const normalized = normalizeStatus(status);

    // Status mappings (normalized -> canonical)
    const statusMap: Record<string, string> = {
      // Order statuses
      intransit: "in transit",
      awaiting: "awaiting",
      completed: "completed",
      cancelled: "canceled",
      canceled: "canceled",
      delivered: "delivered",
      readyforshipping: "ready for shipping",

      // Inventory statuses
      listed: "listed",
      unlisted: "unlisted",
      sold: "sold",

      // Transaction statuses
      resolved: "resolved",
      archived: "archived",

      // Expense statuses
      onetime: "one time",
      nonrecurring: "non recurring",
      monthly: "monthly",
      weekly: "weekly",
      biweekly: "bi weekly",
      yearly: "yearly",
    };

    return statusMap[normalized] || status.toLowerCase();
  };

  const getStatusColor = (status: string, type: StatusType): string => {
    const normalizedStatus = getCanonicalStatus(status);

    switch (type) {
      case "order":
        switch (normalizedStatus) {
          case "in transit":
            return "text-text-inTransit";
          case "awaiting":
            return "text-text-awaiting";
          case "ready for shipping":
            return "text-text-awaiting";
          case "completed":
            return "text-text-completed";
          case "delivered":
            return "text-text-completed";
          case "canceled":
            return "text-text-canceled";
          default:
            return "text-text-primary";
        }

      case "inventory":
        switch (normalizedStatus) {
          case "listed":
            return "text-text-status-unlisted"; // #96A9F9
          case "unlisted":
            return "text-text-disabled300"; // #CDD0D5
          case "sold":
            return "text-text-success";
          case "canceled":
            return "text-text-canceled";
          default:
            return "text-text-primary";
        }

      case "sales":
        switch (normalizedStatus) {
          case "sold":
            return "text-text-success";
          default:
            return "text-text-primary";
        }

      case "transaction":
        switch (normalizedStatus) {
          case "awaiting":
            return "text-text-awaiting-transaction";
          case "resolved":
            return "text-text-resolved-transaction";
          case "archived":
            return "text-text-archived-transaction";
          default:
            return "text-text-primary";
        }

      case "expense":
        if (!status) return "text-text-primary";
        if (
          normalizedStatus === "one time" ||
          normalizedStatus === "non recurring"
        ) {
          return "text-text-disabled300"; // Gray color for one-time/non-recurring
        }
        return "text-text-expense-type";

      default:
        return "text-text-primary";
    }
  };

  const getStatusIcon = (status: string, type: StatusType) => {
    const normalizedStatus = getCanonicalStatus(status);

    switch (type) {
      case "order":
        switch (normalizedStatus) {
          case "in transit":
            return InTransitIcon;
          case "awaiting":
            return Loader;
          case "ready for shipping":
            return Loader;
          case "completed":
            return Check;
          case "delivered":
            return Check;
          case "canceled":
            return X;
          default:
            return CircleDot;
        }

      case "inventory":
        switch (normalizedStatus) {
          case "listed":
            return Check;
          case "unlisted":
            return X;
          case "sold":
            return Check;
          case "canceled":
            return X;
          default:
            return CircleDot;
        }

      case "sales":
        switch (normalizedStatus) {
          case "sold":
            return Check;
          default:
            return CircleDot;
        }

      case "transaction":
        switch (normalizedStatus) {
          case "awaiting":
            return Clock;
          case "resolved":
            return CheckSquare;
          case "archived":
            return Archive;
          default:
            return Clock;
        }

      case "expense":
        if (!status) return CircleDot;
        if (
          normalizedStatus === "one time" ||
          normalizedStatus === "non recurring"
        ) {
          return X;
        }
        return Check;

      default:
        return CircleDot;
    }
  };

  // Get the CSS class for status-specific background, border, and shadow (light mode only)
  const getStatusBadgeClass = (status: string): string => {
    const normalizedStatus = getCanonicalStatus(status);

    const statusClassMap: Record<string, string> = {
      "in transit": "status-badge-intransit",
      canceled: "status-badge-canceled",
      awaiting: "status-badge-awaiting",
      completed: "status-badge-completed",
      sold: "status-badge-sold",
      unlisted: "status-badge-unlisted",
      listed: "status-badge-listed",
      archived: "status-badge-archived",
      resolved: "status-badge-resolved",
      "one time": "status-badge-onetime",
      "non recurring": "status-badge-onetime",
      monthly: "status-badge-recurring",
      weekly: "status-badge-recurring",
      "bi weekly": "status-badge-recurring",
      yearly: "status-badge-recurring",
      delivered: "status-badge-delivered",
      "ready for shipping": "status-badge-readyforshipping",
    };

    return statusClassMap[normalizedStatus] || "";
  };

  const formatStatusText = (status: string): string => {
    return status
      ?.replace(/[-_]/g, " ")
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  };

  const StatusIcon = getStatusIcon(status, type);
  const statusColor = getStatusColor(status, type);
  const statusBadgeClass = getStatusBadgeClass(status);

  // Default styles using CSS variables - can be overridden with customStyles prop
  const defaultStyles =
    "w-fit flex items-center gap-1 py-1.5 pr-2.5 pl-1.5 border rounded-[5px] bg-[var(--status-badge-bg)] border-[var(--status-badge-border)] text-xs font-normal";

  return (
    <div
      className={`${
        customStyles || defaultStyles
      } ${statusBadgeClass} ${statusColor} ${className}`}
    >
      <StatusIcon className='w-3.5 h-3.5' />
      <p>{formatStatusText(status)}</p>
    </div>
  );
};
