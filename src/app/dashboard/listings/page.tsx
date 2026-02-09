"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Users,
  Eye,
  CalendarCheck,
  MapPin,
  Bed,
  Bath,
  Building2,
  MoreVertical,
  Pause,
  Play,
  Trash2,
  ArrowRight,
} from "lucide-react";
import { listings } from "@/lib/mock-data";
import type { Listing } from "@/lib/types";

const statusConfig = {
  active: { label: "Active", bg: "bg-foreground/10", text: "text-foreground" },
  paused: { label: "Paused", bg: "bg-warning/10", text: "text-warning" },
  filled: { label: "Filled", bg: "bg-muted/15", text: "text-muted" },
};

export default function ListingsPage() {
  const [filter, setFilter] = useState<"all" | "active" | "paused" | "filled">("all");
  const [search, setSearch] = useState("");

  const filtered = listings.filter((l) => {
    if (filter !== "all" && l.status !== filter) return false;
    if (search) {
      const s = search.toLowerCase();
      return l.address.toLowerCase().includes(s) || l.neighborhood.toLowerCase().includes(s) || l.title.toLowerCase().includes(s);
    }
    return true;
  });

  return (
    <div className="p-8 max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Listings</h1>
          <p className="text-sm text-muted mt-1">
            {listings.length} total &middot; {listings.filter((l) => l.status === "active").length} active
          </p>
        </div>
        <Link
          href="/dashboard/listings/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-foreground text-white rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
        >
          <Plus size={16} />
          Add Listing
        </Link>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search listings, roommates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
          />
        </div>
        <div className="flex items-center bg-card rounded-xl overflow-hidden border border-border">
          {(["all", "active", "paused", "filled"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2.5 text-sm capitalize transition-colors ${
                filter === f ? "bg-foreground text-white font-medium" : "text-muted hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((listing) => (
          <ListingCard key={listing._id} listing={listing} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <Building2 size={48} className="mx-auto text-muted mb-4" />
          <p className="text-muted">No listings found</p>
        </div>
      )}
    </div>
  );
}

function ListingCard({ listing }: { listing: Listing }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const status = statusConfig[listing.status];

  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border hover:bg-card-hover transition-colors group">
      {/* Image placeholder */}
      <div className="h-40 bg-gray-100 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <MapPin size={32} className="text-muted/30" />
        </div>
        <div className="absolute top-3 left-3">
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.text}`}>
            {status.label}
          </span>
        </div>
        <div className="absolute top-3 right-3 relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-8 h-8 rounded-lg bg-white/80 backdrop-blur-sm flex items-center justify-center text-foreground/50 hover:text-foreground transition-colors"
          >
            <MoreVertical size={14} />
          </button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="absolute right-0 top-10 bg-white border border-border rounded-xl shadow-lg py-1 z-20 w-40">
                <button className="flex items-center gap-2 w-full px-3 py-2 text-sm text-muted hover:text-foreground hover:bg-gray-50 transition-colors">
                  {listing.status === "active" ? <><Pause size={14} /> Pause Listing</> : <><Play size={14} /> Activate</>}
                </button>
                <button className="flex items-center gap-2 w-full px-3 py-2 text-sm text-danger hover:bg-gray-50 transition-colors">
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <Link href={`/dashboard/listings/${listing._id}`} className="block p-4">
        <h3 className="font-semibold truncate">{listing.title}</h3>
        <p className="text-sm text-muted mb-3">{listing.address}</p>

        <div className="flex items-center gap-4 text-sm text-muted mb-3">
          <span className="flex items-center gap-1"><Bed size={14} />{listing.bedrooms}</span>
          <span className="flex items-center gap-1"><Bath size={14} />{listing.bathrooms}</span>
          <span>{listing.sqft} sqft</span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <span className="text-lg font-bold text-foreground">
            ${listing.rent.toLocaleString()}<span className="text-xs text-muted font-normal">/mo</span>
          </span>
          <div className="flex items-center gap-3 text-xs text-muted">
            <span className="flex items-center gap-1"><Users size={12} />{listing.interestedGroupIds.length}</span>
            <span className="flex items-center gap-1"><Eye size={12} />{listing.views}</span>
          </div>
        </div>
      </Link>
    </div>
  );
}
