export interface UserProfile {
  name: string;
  role: string;
  avatar: string;
  isVerified?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  isActive?: boolean;
  onClick?: () => void;
  path?: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export type Theme = "light" | "dark";
