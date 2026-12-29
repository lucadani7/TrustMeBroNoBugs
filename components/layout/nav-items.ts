import {
  FileText,
  LayoutDashboard,
  Receipt,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

interface NavItem {
  label: string;
  icon: LucideIcon;
  href: string;
  /** The decay stage at which the label gives up. */
  breaksAt?: number;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Overview", icon: LayoutDashboard, href: "/dashboard" },
  { label: "Customers", icon: Users, href: "/dashboard/customers" },
  { label: "Invoices", icon: Receipt, href: "/dashboard/invoices", breaksAt: 3 },
  { label: "Reports", icon: FileText, href: "/dashboard/reports" },
  { label: "Settings", icon: Settings, href: "/dashboard/settings" },
];
