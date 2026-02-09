"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  Search,
  Shield,
  DollarSign,
  Clock,
  MapPin,
  MessageSquare,
  CalendarCheck,
  Filter,
  Heart,
  Building2,
} from "lucide-react";
import { groups, listings, conversations } from "@/lib/mock-data";
import type { Group } from "@/lib/types";

export default function GroupsPage() {
  const [search, setSearch] = useState("");
  const [filterVerified, setFilterVerified] = useState(false);

  // Only show groups interested in broker's listings
  const interestedGroups = groups.filter((g) =>
    g.interestedListingIds.some((lid) => listings.find((l) => l._id === lid))
  );

  const filtered = interestedGroups.filter((g) => {
    if (filterVerified && !g.verified) return false;
    if (search) {
      const s = search.toLowerCase();
      return (
        g.name.toLowerCase().includes(s) ||
        g.members.some((m) => m.name.toLowerCase().includes(s)) ||
        g.targetNeighborhoods.some((n) => n.toLowerCase().includes(s))
      );
    }
    return true;
  });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">interested groups</h1>
        <p className="text-sm text-muted mt-1">
          {interestedGroups.length} groups interested in your listings &middot;{" "}
          {interestedGroups.filter((g) => g.verified).length} verified
        </p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="text"
            placeholder="Search groups or neighborhoods..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
          />
        </div>
        <button
          onClick={() => setFilterVerified(!filterVerified)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm transition-colors ${
            filterVerified
              ? "bg-foreground text-white"
              : "bg-card border border-border text-muted hover:text-foreground hover:border-foreground"
          }`}
        >
          <Shield size={14} />
          Verified Only
        </button>
      </div>

      {/* Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((group) => (
          <GroupDetailCard key={group._id} group={group} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <Users size={48} className="mx-auto text-muted/30 mb-4" />
          <p className="text-muted">No groups found</p>
        </div>
      )}
    </div>
  );
}

function GroupDetailCard({ group }: { group: Group }) {
  const interestedListings = listings.filter((l) =>
    group.interestedListingIds.includes(l._id)
  );

  const groupConversation = conversations.find(
    (c) => c.groupId === group._id
  );

  return (
    <div className="bg-card rounded-2xl p-5 border border-border hover:bg-card-hover hover:shadow-sm transition-all">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold">{group.name}</h3>
          {group.verified && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-foreground text-white text-[10px] rounded-full">
              <Shield size={10} />
              Verified
            </span>
          )}
        </div>
      </div>

      {/* Members */}
      <div className="flex items-center gap-1 mb-4">
        {group.members.map((m) => (
          <div
            key={m._id}
            className={`w-8 h-8 rounded-full ${m.avatar} flex items-center justify-center text-white text-xs font-medium border-2 border-card -ml-1 first:ml-0`}
            title={m.name}
          >
            {m.name[0]}
          </div>
        ))}
        <span className="text-xs text-muted ml-2">
          {group.members.length} members
        </span>
      </div>

      {/* Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted">
          <DollarSign size={14} className="text-muted" />
          ${group.budgetMin.toLocaleString()} - $
          {group.budgetMax.toLocaleString()}/person
        </div>
        <div className="flex items-center gap-2 text-sm text-muted">
          <Clock size={14} className="text-muted" />
          Move by{" "}
          {new Date(group.moveDate).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted">
          <MapPin size={14} className="text-muted" />
          {group.targetNeighborhoods.slice(0, 2).join(", ")}
          {group.targetNeighborhoods.length > 2 &&
            ` +${group.targetNeighborhoods.length - 2}`}
        </div>
      </div>

      {/* Interested Listings */}
      <div className="mb-4">
        <p className="text-xs text-muted lowercase tracking-wider mb-2">
          interested in
        </p>
        <div className="space-y-1.5">
          {interestedListings.map((l) => (
            <Link
              key={l._id}
              href={`/dashboard/listings/${l._id}`}
              className="flex items-center gap-2 text-sm hover:text-foreground/70 transition-colors"
            >
              <Building2 size={12} className="text-foreground flex-shrink-0" />
              <span className="truncate">{l.address}</span>
              <span className="text-xs text-muted ml-auto flex-shrink-0">
                ${l.rent.toLocaleString()}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Preferences */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {group.preferences.map((p) => (
          <span
            key={p}
            className="px-2 py-1 bg-foreground/5 rounded-full text-xs text-muted"
          >
            {p}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-4 border-t border-border">
        <Link
          href={
            groupConversation
              ? `/dashboard/messages/${groupConversation._id}`
              : "/dashboard/messages"
          }
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 bg-foreground text-white rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
        >
          <MessageSquare size={14} />
          Message
        </Link>
        <button className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-white border-2 border-foreground text-foreground rounded-full text-sm hover:bg-gray-50 transition-colors">
          <CalendarCheck size={14} />
          Schedule Tour
        </button>
      </div>
    </div>
  );
}
