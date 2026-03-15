import { BarChart3, Boxes, Factory, LayoutDashboard, PackageCheck, Receipt, RotateCcw, Users } from "lucide-react";

export const navigation = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Orders", href: "/orders", icon: PackageCheck },
  { label: "Inventory", href: "/inventory", icon: Boxes },
  { label: "Production", href: "/production", icon: Factory },
  { label: "Finance", href: "/finance", icon: Receipt },
  { label: "Returns", href: "/returns", icon: RotateCcw },
  { label: "Customers", href: "/customers", icon: Users },
  { label: "Analytics", href: "/analytics", icon: BarChart3 }
] as const;
