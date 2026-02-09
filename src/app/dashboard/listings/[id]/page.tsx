"use client";

import { use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Bed,
  Bath,
  Maximize,
  Calendar,
  Eye,
  Users,
  MessageSquare,
  CalendarCheck,
  Shield,
  Clock,
  DollarSign,
  Heart,
  Pause,
  Edit,
  Share2,
} from "lucide-react";
import {
  getListingById,
  getGroupsForListing,
  conversations,
} from "@/lib/mock-data";
import type { Group } from "@/lib/types";

export default function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const listing = getListingById(id);
  const interestedGroups = getGroupsForListing(id);

  if (!listing) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted">Listing not found</p>
      </div>
    );
  }

  const listingConversations = conversations.filter(
    (c) => c.listingId === id
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/dashboard/listings"
          className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-card-hover transition-colors"
        >
          <ArrowLeft size={18} />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{listing.title}</h1>
          <p className="text-sm text-muted flex items-center gap-1.5 mt-1">
            <MapPin size={14} className="text-muted" />
            {listing.address}, {listing.neighborhood}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-xl text-sm text-muted hover:text-foreground hover:bg-card-hover transition-colors">
            <Share2 size={14} />
            Share
          </button>
          <Link
            href={`/dashboard/listings/${id}/edit`}
            className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-xl text-sm text-muted hover:text-foreground hover:bg-card-hover transition-colors"
          >
            <Edit size={14} />
            Edit
          </Link>
          <button className="flex items-center gap-2 px-4 py-2 bg-warning/10 border border-warning/20 rounded-xl text-sm text-warning hover:bg-warning/20 transition-colors">
            <Pause size={14} />
            Pause
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Image Gallery */}
          <div className="bg-card rounded-2xl overflow-hidden border border-border">
            <div className="h-64 bg-gray-100 flex items-center justify-center">
              <MapPin size={48} className="text-muted/30" />
            </div>
          </div>

          {/* Details */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-3xl font-bold">
                  ${listing.rent.toLocaleString()}
                </span>
                <span className="text-muted">/month</span>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  listing.status === "active"
                    ? "bg-foreground/10 text-foreground"
                    : listing.status === "paused"
                    ? "bg-warning/20 text-warning"
                    : "bg-muted/15 text-muted"
                }`}
              >
                {listing.status.charAt(0).toUpperCase() +
                  listing.status.slice(1)}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="text-center p-3 bg-foreground/5 rounded-xl">
                <Bed size={18} className="mx-auto text-foreground mb-1" />
                <p className="text-sm font-medium">{listing.bedrooms}</p>
                <p className="text-xs text-muted">Beds</p>
              </div>
              <div className="text-center p-3 bg-foreground/5 rounded-xl">
                <Bath size={18} className="mx-auto text-foreground mb-1" />
                <p className="text-sm font-medium">{listing.bathrooms}</p>
                <p className="text-xs text-muted">Baths</p>
              </div>
              <div className="text-center p-3 bg-foreground/5 rounded-xl">
                <Maximize size={18} className="mx-auto text-foreground mb-1" />
                <p className="text-sm font-medium">
                  {listing.sqft.toLocaleString()}
                </p>
                <p className="text-xs text-muted">Sq Ft</p>
              </div>
              <div className="text-center p-3 bg-foreground/5 rounded-xl">
                <Calendar size={18} className="mx-auto text-foreground mb-1" />
                <p className="text-sm font-medium">
                  {new Date(listing.availableDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                <p className="text-xs text-muted">Available</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold mb-2 lowercase">description</h3>
              <p className="text-sm text-muted leading-relaxed">
                {listing.description}
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-3 lowercase">amenities</h3>
              <div className="flex flex-wrap gap-2">
                {listing.amenities.map((a) => (
                  <span
                    key={a}
                    className="px-3 py-1.5 bg-foreground/5 border border-border rounded-xl text-sm text-muted"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="font-semibold mb-4 lowercase">listing performance</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-foreground/5 rounded-xl">
                <Eye size={18} className="mx-auto text-foreground mb-2" />
                <p className="text-2xl font-bold">{listing.views}</p>
                <p className="text-xs text-muted">Views</p>
              </div>
              <div className="text-center p-4 bg-foreground/5 rounded-xl">
                <Heart size={18} className="mx-auto text-foreground mb-2" />
                <p className="text-2xl font-bold">
                  {listing.interestedGroupIds.length}
                </p>
                <p className="text-xs text-muted">Interested Groups</p>
              </div>
              <div className="text-center p-4 bg-foreground/5 rounded-xl">
                <CalendarCheck size={18} className="mx-auto text-foreground mb-2" />
                <p className="text-2xl font-bold">{listing.tourRequests}</p>
                <p className="text-xs text-muted">Tour Requests</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Interested Groups */}
        <div className="space-y-6">
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="font-semibold mb-4 flex items-center gap-2 lowercase">
              <Users size={18} className="text-foreground" />
              interested groups
              <span className="text-xs bg-foreground/5 text-muted px-2 py-0.5 rounded-full">
                {interestedGroups.length}
              </span>
            </h3>
            {interestedGroups.length > 0 ? (
              <div className="space-y-3">
                {interestedGroups.map((group) => (
                  <GroupCard key={group._id} group={group} listingId={id} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted text-center py-6">
                No interested groups yet.
              </p>
            )}
          </div>

          {/* Recent Messages */}
          {listingConversations.length > 0 && (
            <div className="bg-card rounded-2xl p-6 border border-border">
              <h3 className="font-semibold mb-4 flex items-center gap-2 lowercase">
                <MessageSquare size={18} className="text-foreground" />
                recent messages
              </h3>
              <div className="space-y-3">
                {listingConversations.slice(0, 3).map((conv) => (
                  <Link
                    key={conv._id}
                    href={`/dashboard/messages/${conv._id}`}
                    className="block p-3 rounded-xl hover:bg-card-hover transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium">{conv.groupName}</p>
                      {conv.unreadCount > 0 && (
                        <span className="w-5 h-5 rounded-full bg-foreground text-white text-xs flex items-center justify-center font-bold">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted truncate">
                      {conv.lastMessage}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function GroupCard({
  group,
  listingId,
}: {
  group: Group;
  listingId: string;
}) {
  const conversation = conversations.find(
    (c) => c.groupId === group._id && c.listingId === listingId
  );

  return (
    <div className="p-4 bg-surface border border-border rounded-2xl hover:bg-card-hover transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-medium">{group.name}</h4>
          {group.verified && (
            <span className="flex items-center gap-1 px-2 py-0.5 bg-foreground text-white text-[10px] rounded-full">
              <Shield size={10} />
              Verified
            </span>
          )}
        </div>
      </div>

      {/* Member Avatars */}
      <div className="flex items-center gap-1.5 mb-3">
        {group.members.map((m, i) => (
          <div
            key={m._id}
            className="w-7 h-7 rounded-full bg-foreground flex items-center justify-center text-white text-xs font-medium"
            title={m.name}
          >
            {m.name[0]}
          </div>
        ))}
        <span className="text-xs text-muted ml-1">
          {group.members.length} members
        </span>
      </div>

      {/* Group Details */}
      <div className="space-y-1.5 mb-3">
        <div className="flex items-center gap-2 text-xs text-muted">
          <DollarSign size={12} className="text-muted" />
          ${group.budgetMin.toLocaleString()} - $
          {group.budgetMax.toLocaleString()}/person
        </div>
        <div className="flex items-center gap-2 text-xs text-muted">
          <Clock size={12} className="text-muted" />
          Move by{" "}
          {new Date(group.moveDate).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </div>
        <div className="flex items-center gap-2 text-xs text-muted">
          <MapPin size={12} className="text-muted" />
          {group.targetNeighborhoods.slice(0, 2).join(", ")}
          {group.targetNeighborhoods.length > 2 &&
            ` +${group.targetNeighborhoods.length - 2}`}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Link
          href={
            conversation
              ? `/dashboard/messages/${conversation._id}`
              : "/dashboard/messages"
          }
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-foreground text-white rounded-full text-xs font-medium hover:bg-foreground/90 transition-colors"
        >
          <MessageSquare size={12} />
          Message
        </Link>
        <button className="flex items-center justify-center gap-1.5 px-3 py-2 bg-card border border-border rounded-full text-xs text-muted hover:text-foreground hover:bg-card-hover transition-colors">
          <CalendarCheck size={12} />
          Tour
        </button>
      </div>
    </div>
  );
}
