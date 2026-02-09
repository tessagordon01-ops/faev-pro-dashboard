"use client";

import Link from "next/link";
import {
  Building2,
  Users,
  MessageSquare,
  CalendarCheck,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { getStats, listings, conversations } from "@/lib/mock-data";

export default function DashboardOverview() {
  const stats = getStats();

  const recentActivity = [
    { id: 1, type: "message" as const, text: "The Brooklyn Crew messaged about 245 Bedford Ave", time: "30 min ago" },
    { id: 2, type: "interest" as const, text: "LES Living expressed interest in 550 Grand St", time: "2 hours ago" },
    { id: 3, type: "tour" as const, text: "Tour confirmed with Fresh Start Four at 88 Wyckoff Ave", time: "Yesterday" },
    { id: 4, type: "message" as const, text: "NYC Gals asked about lease terms for 245 Bedford Ave", time: "Yesterday" },
    { id: 5, type: "interest" as const, text: "EV Duo expressed interest in 312 E 6th St", time: "2 days ago" },
  ];

  const activityIcon = { message: MessageSquare, interest: Users, tour: CalendarCheck };

  return (
    <div className="p-8 max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-foreground text-white text-xs font-medium">
            Verified
          </span>
        </div>
        <p className="text-muted text-sm">
          Manage your listings and connect with verified groups.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Active Listings" value={stats.activeListings} icon={Building2} href="/dashboard/listings" />
        <StatCard label="Interested Groups" value={stats.totalGroups} icon={Users} href="/dashboard/groups" />
        <StatCard label="Unread Messages" value={stats.unreadMessages} icon={MessageSquare} href="/dashboard/messages" />
        <StatCard label="Tour Requests" value={stats.tourRequests} icon={CalendarCheck} href="/dashboard/listings" />
      </div>

      {/* Groups banner */}
      <Link href="/dashboard/groups" className="block mb-8">
        <div className="bg-foreground text-white rounded-2xl p-6 flex items-center justify-between hover:bg-foreground/90 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <Users size={20} />
            </div>
            <div>
              <p className="font-semibold">groups looking for your listings</p>
              <p className="text-sm text-white/60">{stats.totalGroups} verified groups actively searching</p>
            </div>
          </div>
          <ArrowRight size={20} className="text-white/40" />
        </div>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <h2 className="text-sm font-medium text-muted mb-4">recent activity</h2>
          <div className="space-y-2">
            {recentActivity.map((item) => {
              const Icon = activityIcon[item.type];
              return (
                <div key={item.id} className="flex items-start gap-3 p-4 bg-card rounded-2xl">
                  <div className="w-9 h-9 rounded-xl bg-foreground/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={15} className="text-muted" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">{item.text}</p>
                    <p className="text-xs text-muted mt-1.5">{item.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Listings */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-muted">top listings</h2>
            <Link href="/dashboard/listings" className="text-xs text-muted hover:text-foreground transition-colors">
              view all
            </Link>
          </div>
          <div className="space-y-2">
            {listings
              .filter((l) => l.status === "active")
              .sort((a, b) => b.interestedGroupIds.length - a.interestedGroupIds.length)
              .slice(0, 4)
              .map((listing) => (
                <Link
                  key={listing._id}
                  href={`/dashboard/listings/${listing._id}`}
                  className="flex items-center justify-between p-4 bg-card rounded-2xl hover:bg-card-hover transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{listing.neighborhood}</p>
                    <p className="text-xs text-muted mt-0.5">{listing.address}</p>
                  </div>
                  <div className="text-right flex-shrink-0 ml-4">
                    <p className="text-sm font-semibold">${listing.rent.toLocaleString()}/mo</p>
                    <p className="text-xs text-muted">{listing.interestedGroupIds.length} groups</p>
                  </div>
                </Link>
              ))}
          </div>

          {/* Performance */}
          <div className="mt-6">
            <h2 className="text-sm font-medium text-muted mb-4 flex items-center gap-1.5">
              <TrendingUp size={14} />
              this month
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 bg-card rounded-2xl text-center">
                <p className="text-xl font-bold">{stats.totalViews}</p>
                <p className="text-xs text-muted mt-1">views</p>
              </div>
              <div className="p-4 bg-card rounded-2xl text-center">
                <p className="text-xl font-bold">{conversations.filter((c) => c.status === "active").length}</p>
                <p className="text-xs text-muted mt-1">conversations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  href,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="bg-card rounded-2xl p-5 hover:bg-card-hover transition-colors group"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="w-9 h-9 rounded-xl bg-foreground/5 flex items-center justify-center">
          <Icon size={16} className="text-muted" />
        </div>
        <ArrowRight size={14} className="text-muted/0 group-hover:text-muted transition-colors" />
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-muted mt-1">{label}</p>
    </Link>
  );
}
