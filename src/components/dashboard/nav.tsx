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
    <SidebarMenu className="px-3 mt-6 space-y-2">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={isActive}
              tooltip={item.label}
              className={`
                relative flex items-center h-12 px-4 rounded-xl transition-all duration-300 group overflow-hidden
                ${isActive 
                  ? 'bg-primary/15 text-primary' 
                  : 'text-muted-foreground hover:bg-sidebar-accent/40 hover:text-foreground'}
              `}
            >
              <Link href={item.href}>
                <div className={`
                  flex items-center justify-center rounded-lg p-1.5 transition-all duration-300
                  ${isActive ? 'bg-primary/20 scale-110' : 'group-hover:bg-primary/10 group-hover:scale-110'}
                `}>
                  <item.icon className="size-5" />
                </div>
                <span className={`text-sm font-semibold tracking-tight transition-all duration-300 ml-3 ${isActive ? 'translate-x-0.5' : ''}`}>
                  {item.label}
                </span>
                {isActive && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-l-full shadow-[0_0_12px_hsl(var(--primary))]" />
                )}
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}
