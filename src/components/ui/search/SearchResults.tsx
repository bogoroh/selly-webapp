"use client";

import { SearchResultGroup } from "./SearchResultGroup";
import { SearchResultGroup as SearchResultGroupType } from "./types";
import {
  FilePlusIcon,
  ClipboardDollarIcon,
  PersonsIcon,
  SettingsIcon,
} from "@/icons";

interface SearchResultsProps {
  activeTab: "recent" | "suggestions";
  searchQuery: string;
}

// Mock data - replace with actual data from backend
const mockRecentData: SearchResultGroupType[] = [
  {
    title: "Recent sales",
    items: [
      {
        id: "1",
        title: "Jordan 4 University Blue",
        subtitle: "$12.00",
        time: "1 hour ago",
        image: "/images/product_image.png",
        status: "completed",
        type: "sale",
      },
      {
        id: "2",
        title: "Jordan 4 University Blue",
        subtitle: "$12.00",
        time: "1 hour ago",
        image: "/images/product_image.png",
        status: "in-transit",
        type: "sale",
      },
    ],
  },
  {
    title: "Recent listings",
    items: [
      {
        id: "3",
        title: "Smart Home Hub",
        subtitle: "New Product",
        time: "1 hour ago",
        type: "listing",
        badge: "New Product",
      },
      {
        id: "4",
        title: "Wireless Earbuds",
        subtitle: "Updated pricing",
        time: "1 hour ago",
        type: "listing",
        badge: "Updated pricing",
      },
    ],
  },
  {
    title: "Recent transactions",
    items: [
      {
        id: "5",
        title: "Jordan 4 University Blue",
        subtitle: "Jordan 4 University Blue",
        time: "1 hour ago",
        image: "/images/product_image.png",
        type: "transaction",
      },
      {
        id: "6",
        title: "Nike Air Max 90",
        subtitle: "Nike Air Max 90",
        time: "2 hours ago",
        image: "/images/product_image.png",
        type: "transaction",
      },
    ],
  },
];

const mockSuggestionsData: SearchResultGroupType[] = [
  {
    title: "Quick Actions",
    items: [
      {
        id: "s1",
        title: "Create new listing",
        subtitle: "Add a new product or service to your sales catalog.",
        time: "",
        type: "listing",
        icon: <FilePlusIcon size={20} className='text-white' />,
        shortcut: "⌘ N",
      },
      {
        id: "s2",
        title: "Add new expense",
        subtitle: "Keep track of business expenses by logging costs.",
        time: "",
        type: "listing",
        icon: <ClipboardDollarIcon size={20} className='text-white' />,
        shortcut: "⌘ E",
      },
      {
        id: "s3",
        title: "Affiliates",
        subtitle:
          "Manage your affiliate partners by monitoring their performance & payouts",
        time: "",
        type: "listing",
        icon: <PersonsIcon size={20} className='text-white' />,
        shortcut: "⌘ A",
      },
      {
        id: "s4",
        title: "Settings",
        subtitle: "Customize your dashboard and account preferences.",
        time: "",
        type: "listing",
        icon: <SettingsIcon size={20} className='text-white' />,
        shortcut: "⌘ S",
      },
    ],
  },
];

export const SearchResults = ({
  activeTab,
  searchQuery,
}: SearchResultsProps) => {
  const data = activeTab === "recent" ? mockRecentData : mockSuggestionsData;

  // Filter data based on search query
  const filteredData = searchQuery
    ? data
        .map((group) => ({
          ...group,
          items: group.items.filter((item) =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase())
          ),
        }))
        .filter((group) => group.items.length > 0)
    : data;

  if (filteredData.length === 0) {
    return (
      <div className='px-[16px] py-8 text-center'>
        <p className='text-search-modal-text-secondary text-sm'>
          No results found
        </p>
      </div>
    );
  }

  return (
    <div>
      {filteredData.map((group, index) => (
        <SearchResultGroup key={index} group={group} />
      ))}
    </div>
  );
};
