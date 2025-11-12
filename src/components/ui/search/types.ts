export interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  image?: string;
  icon?: React.ReactNode;
  status?: "completed" | "in-transit" | "awaiting" | "canceled";
  type: "sale" | "listing" | "transaction";
  badge?: string;
  shortcut?: string;
}

export interface SearchResultGroup {
  title: string;
  items: SearchResultItem[];
}

export type SearchTab = "recent" | "suggestions";
