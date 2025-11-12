"use client";
import { SideNavigation } from "@/components/common/sidebar/SideNavigation";
import {
  DashboardIcon,
  Expenses,
  HelpCenterIcon,
  InventoryIcon,
  ListingsIcon,
  LiveChatIcon,
  PerformanceIcon,
  SalesIcon,
  SettingsIcon,
  ShippingIcon,
  TransactionsIcon,
} from "../../icons";

const sections = [
  {
    title: "Overview",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: <DashboardIcon size={16} />,
        path: "/dashboard",
        isActive: true,
      },
      {
        id: "performance",
        label: "Performance",
        icon: <PerformanceIcon size={16} />,
        path: "/dashboard/performance",
      },
    ],
  },
  {
    title: "Sales",
    items: [
      {
        id: "sales",
        label: "Sales",
        icon: <SalesIcon size={16} />,
        path: "/dashboard/sales",
      },
      {
        id: "inventory",
        label: "Inventory",
        icon: <InventoryIcon size={16} />,
        path: "/dashboard/inventory",
      },
      {
        id: "transactions",
        label: "Transactions",
        icon: <TransactionsIcon size={16} />,
        path: "/dashboard/transactions",
      },
      {
        id: "expenses",
        label: "Expenses",
        icon: <Expenses size={16} />,
        path: "/dashboard/expenses",
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        id: "listings",
        label: "Listings",
        icon: <ListingsIcon size={16} />,
        path: "/dashboard/listings",
      },
      {
        id: "shipping",
        label: "Shipping",
        icon: <ShippingIcon size={16} />,
        path: "/dashboard/shipping",
      },
    ],
  },
  {
    title: "Support",
    items: [
      {
        id: "livechat",
        label: "Live Chat",
        icon: <LiveChatIcon size={16} />,
        path: "/dashboard/live-chat",
      },
      {
        id: "help",
        label: "Help Center",
        icon: <HelpCenterIcon size={16} />,
        path: "/dashboard/help-center",
      },
      {
        id: "settings",
        label: "Settings",
        icon: <SettingsIcon size={16} />,
        path: "/dashboard/settings",
      },
    ],
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const userProfile = {
    name: "John Doe",
    role: "Administrator",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    isVerified: true,
  };

  return (
    <div className='flex h-screen bg-background-tertiary overflow-hidden'>
      {/* Fixed Sidebar */}
      <div className='fixed left-0 top-0 h-screen'>
        <SideNavigation
          appName='Selly'
          workspaceName='Workspace'
          appImage={"/images/logo.png"}
          sections={sections}
          userProfile={userProfile}
        />
      </div>

      {/* Main Content Area - Scrollable */}
      <main className='flex-1 h-screen overflow-y-auto ml-60'>
        <div className='p-3'>
          <div className='bg-background-page shadow-dashboard-child border border-border-page rounded-2xl p-6 flex flex-col gap-6'>
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
