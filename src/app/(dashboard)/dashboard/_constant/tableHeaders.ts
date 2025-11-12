import { TableHeader } from "@/types/dashboard";

export const listOrdersHeaders: TableHeader[] = [
  { key: "orderDate", label: "Order Date" },
  { key: "product", label: "Product" },
  { key: "customers", label: "Customers" },
  { key: "marketplace", label: "Marketplace" },
  { key: "total", label: "Total" },
  { key: "status", label: "Status" },
  { key: "actions", label: "Action" },
];

export const salesHeaders: TableHeader[] = [
  { key: "dateSold", label: "Date Sold" },
  { key: "product", label: "Product" },
  { key: "status", label: "Status" },
  { key: "size", label: "Size" },
  { key: "purchaseTotal", label: "Purchase Total" },
  { key: "listPrice", label: "List Price" },
  { key: "profit", label: "Profit" },
  { key: "actions", label: "Action" },
];

export const inventoryHeaders: TableHeader[] = [
  { key: "purchaseDate", label: "Purchase Date" },
  { key: "product", label: "Product" },
  { key: "status", label: "Status" },
  { key: "size", label: "Size" },
  { key: "purchaseTotal", label: "Purchase Total" },
  { key: "unrealizedProfit", label: "Unrealized Profit" },
  { key: "purchasedFrom", label: "Purchased From" },
  { key: "actions", label: "Action" },
];

export const listingsHeaders: TableHeader[] = [
  { key: "listedDate", label: "Listed Date" },
  { key: "product", label: "Product" },
  { key: "size", label: "Size" },
  { key: "listPrice", label: "List Price" },
  { key: "unrealizedProfit", label: "Unrealized Profit" },
  { key: "listedOn", label: "Listed On" },
  { key: "actions", label: "Action" },
];

export const transactionsHeaders: TableHeader[] = [
  { key: "purchaseDate", label: "Purchase Date" },
  { key: "type", label: "Type" },
  { key: "amount", label: "Amount" },
  { key: "account", label: "Account" },
  { key: "status", label: "Status" },
  { key: "merchant", label: "Merchant" },
  { key: "actions", label: "Action" },
];

export const expensesHeaders: TableHeader[] = [
  { key: "purchaseDate", label: "Purchase Date" },
  { key: "product", label: "Product" },
  { key: "type", label: "Type" },
  { key: "purchaseTotal", label: "Purchase Total" },
  { key: "purchasedFrom", label: "Purchased From" },
  { key: "actions", label: "Action" },
];

export const shippingHeaders: TableHeader[] = [
  { key: "transaction", label: "Transaction" },
  { key: "from", label: "From" },
  { key: "to", label: "To" },
  { key: "shipBy", label: "Ship By" },
  { key: "pickUpStatus", label: "Pick Up Status" },
  { key: "status", label: "Status" },
  { key: "actions", label: "Action" },
];
