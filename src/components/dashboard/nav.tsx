"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  LayoutDashboard,
  Newspaper,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/portfolio", label: "Portfolio", icon: Briefcase },
  { href: "/dashboard/predictions", label: "Predictions", icon: TrendingUp },
  {
    href: "/dashboard/recommendations",
    label: "Recommendations",
    icon: Sparkles,
  },
  {
    href: "/dashboard/risk-assessment",
    label: "Risk Assessment",
    icon: ShieldCheck,
  },
  { href: "/dashboard/market-news", label: "Market News", icon: Newspaper },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu className="px-2 mt-4 space-y-1">
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            tooltip={item.label}
            className={`
              transition-all duration-200 h-11 px-4
              ${pathname === item.href 
                ? 'bg-primary/20 text-primary border-r-2 border-primary rounded-r-none' 
                : 'hover:bg-sidebar-accent/50'}
            `}
          >
            <Link href={item.href}>
              <item.icon className={`size-5 ${pathname === item.href ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className="font-medium">{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}