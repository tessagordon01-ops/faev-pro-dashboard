"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Users,
  MessageSquare,
  Settings,
  Plus,
  LogOut,
} from "lucide-react";
import { broker } from "@/lib/mock-data";
import { getTotalUnread } from "@/lib/mock-data";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/listings", label: "Listings", icon: Building2 },
  { href: "/dashboard/groups", label: "Groups", icon: Users },
  { href: "/dashboard/messages", label: "Messages", icon: MessageSquare, badge: getTotalUnread() },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-border flex flex-col z-30">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-border">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <Image src="/logo.png" alt="Faev" width={80} height={32} className="h-7 w-auto" />
          <span className="text-xs text-muted font-medium">property</span>
        </Link>
      </div>

      {/* Add Listing CTA */}
      <div className="px-4 pt-5 pb-2">
        <Link
          href="/dashboard/listings/new"
          className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-foreground text-white rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
        >
          <Plus size={16} />
          Add Listing
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                isActive
                  ? "bg-card text-foreground font-medium"
                  : "text-muted hover:text-foreground hover:bg-card"
              }`}
            >
              <item.icon size={18} />
              {item.label}
              {item.badge ? (
                <span className="ml-auto bg-foreground text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      {/* Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-foreground flex items-center justify-center text-sm font-medium text-white">
            {broker.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{broker.name}</p>
            <p className="text-xs text-muted truncate">{broker.company}</p>
          </div>
          <button className="text-muted hover:text-foreground transition-colors">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
