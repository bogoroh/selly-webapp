// types for the dashboard
export type TableHeader = {
  key: string;
  label: string | React.ReactNode;
};

export type TableProps<T = any> = {
  headers: TableHeader[];
  data: T[];
  customRenderers?: {
    [K in keyof T]?: (value: T[K], item: T) => React.ReactNode;
  };
  isLoading?: boolean;
  isError?: boolean;
};

export type Product = {
  image: string;
  name: string;
  orderId: string;
};

export type Customer = {
  name: string;
  photo: string;
};

export type Order = {
  id: string;
  orderDate: string;
  product: Product;
  customer: Customer;
  marketplace: string;
  total: number;
  status: string;
};

export type Sales = {
  id: string;
  dateSold: string;
  product: Product;
  status: string;
  size: string;
  purchaseTotal: number;
  listPrice: number;
  profit: number;
};
export type Inventory = {
  id: string;
  purchaseDate: string;
  product: Product;
  status: string;
  size: string;
  purchaseTotal: number;
  unrealizedProfit: number;
  purchasedFrom: string;
};

export type Listing = {
  id: string;
  listedDate: string;
  product: {
    image: string;
    name: string;
    orderId: string;
  };
  size: string;
  listPrice: number;
  unrealizedProfit: number;
  listedOn: string; // Facebook | Mercari | Stockx, etc.
};

export type Transaction = {
  id: string;
  purchaseDate: string;
  type: "Sent" | "Received";
  amount: number;
  account: {
    type: string;
    number: string;
  };
  status: "Awaiting" | "Resolved" | "Archived";
  merchant: string;
};

export type ExpenseProduct = {
  image: string;
  name: string;
};

export type Expense = {
  id: string;
  purchaseDate: string;
  product: ExpenseProduct;
  type: string;
  purchaseTotal: number;
  purchasedFrom: string;
};

export type Shipment = {
  transaction: {
    id: string;
    company: string;
  };
  from: {
    name: string;
    address: string;
  };
  to: {
    name: string;
    address: string;
  };
  shipBy: string;
  pickUpStatus: {
    status: "Pickup Requested" | "Schedule Pick Up";
    id: string;
  };
  status: "Delivered" | "Ready for Shipping" | "In Transit";
};
