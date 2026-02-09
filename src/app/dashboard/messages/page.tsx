"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageSquare, Search, Building2, ChevronRight } from "lucide-react";
import { getConversationsForBroker } from "@/lib/mock-data";

export default function MessagesPage() {
  const conversations = getConversationsForBroker();
  const [search, setSearch] = useState("");

  const filtered = conversations.filter((c) => {
    if (!search) return true;
    const s = search.toLowerCase();
    return c.groupName.toLowerCase().includes(s) || c.listingAddress.toLowerCase().includes(s);
  });

  const totalUnread = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-2xl font-bold">Messages</h1>
          {totalUnread > 0 && (
            <span className="bg-foreground text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
              {totalUnread} unread
            </span>
          )}
        </div>
        <p className="text-sm text-muted">Communicate with interested groups about your listings.</p>
      </div>

      <div className="relative max-w-md mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          placeholder="Search conversations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
        />
      </div>

      {/* messages section header */}
      <p className="text-sm text-muted mb-3">your conversations</p>

      <div className="space-y-3">
        {filtered.map((conv) => {
          const timeAgo = getTimeAgo(conv.lastMessageAt);
          const isUnread = conv.unreadCount > 0;

          return (
            <Link
              key={conv._id}
              href={`/dashboard/messages/${conv._id}`}
              className={`block rounded-2xl p-5 transition-colors border ${
                isUnread
                  ? "bg-foreground text-white border-transparent hover:bg-foreground/90"
                  : "bg-card border-border hover:bg-card-hover"
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className={`w-11 h-11 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${
                  isUnread ? "bg-white/20 text-white" : "bg-foreground/5 text-foreground"
                }`}>
                  {conv.groupName[0]}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-semibold text-sm">{conv.groupName}</p>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                      isUnread ? "bg-white/20 text-white/80" : "bg-foreground/5 text-muted"
                    }`}>
                      property
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Building2 size={11} className={isUnread ? "text-white/50" : "text-muted"} />
                    <p className={`text-xs ${isUnread ? "text-white/60" : "text-muted"}`}>
                      Re: {conv.listingAddress}
                    </p>
                  </div>
                  <p className={`text-sm ${isUnread ? "text-white/80" : "text-muted"}`}>
                    {conv.lastMessage}
                  </p>
                  <p className={`text-xs mt-2 ${isUnread ? "text-white/50" : "text-muted"}`}>{timeAgo}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <MessageSquare size={48} className="mx-auto text-muted mb-4" />
          <p className="text-muted">No conversations found</p>
        </div>
      )}
    </div>
  );
}

function getTimeAgo(dateStr: string): string {
  const now = new Date("2026-02-09T12:00:00Z");
  const date = new Date(dateStr);
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days === 1) return "Yesterday";
  return `${days}d ago`;
}
