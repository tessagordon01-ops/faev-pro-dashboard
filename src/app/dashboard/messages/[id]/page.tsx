"use client";

import { use, useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Send,
  Shield,
  Building2,
  Users,
  Phone,
  CalendarCheck,
  Info,
  DollarSign,
  MapPin,
  Clock,
} from "lucide-react";
import { getConversationById, getGroupById, getListingById } from "@/lib/mock-data";

const quickReplies = [
  "When would you like to schedule a tour?",
  "The apartment is still available!",
  "I can show you the place this weekend.",
  "Do you have any questions about the lease terms?",
];

export default function ConversationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const conversation = getConversationById(id);
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState(conversation?.messages ?? []);
  const [showInfo, setShowInfo] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const group = conversation ? getGroupById(conversation.groupId) : null;
  const listing = conversation ? getListingById(conversation.listingId) : null;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!conversation) {
    return <div className="p-8 text-center"><p className="text-muted">Conversation not found</p></div>;
  }

  const handleSend = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, {
      _id: `msg-new-${Date.now()}`, conversationId: id, senderId: "b1",
      senderName: "Sarah Chen", senderType: "broker", content: newMessage, read: true, createdAt: new Date().toISOString(),
    }]);
    setNewMessage("");
  };

  return (
    <div className="flex h-[calc(100vh)] overflow-hidden">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border flex items-center gap-4 bg-white">
          <Link href="/dashboard/messages" className="w-9 h-9 rounded-xl bg-foreground/5 flex items-center justify-center hover:bg-foreground/10 transition-colors">
            <ArrowLeft size={16} className="text-foreground" />
          </Link>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold">{conversation.groupName}</h2>
              {group?.verified && (
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-foreground text-white">verified</span>
              )}
            </div>
            <p className="text-xs text-muted flex items-center gap-1.5">
              <Building2 size={11} />Re: {conversation.listingAddress}
              <span className="mx-1">&middot;</span>
              <Users size={11} />{group?.members.length} members
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-xl bg-foreground/5 flex items-center justify-center text-foreground hover:bg-foreground/10 transition-colors">
              <Phone size={16} />
            </button>
            <button className="w-9 h-9 rounded-xl bg-foreground/5 flex items-center justify-center text-foreground hover:bg-foreground/10 transition-colors">
              <CalendarCheck size={16} />
            </button>
            <button
              onClick={() => setShowInfo(!showInfo)}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${showInfo ? "bg-foreground text-white" : "bg-foreground/5 text-foreground hover:bg-foreground/10"}`}
            >
              <Info size={16} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-surface">
          <div className="flex items-center gap-4 py-2">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted">
              {new Date(messages[0]?.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {messages.map((msg) => {
            const isBroker = msg.senderType === "broker";
            return (
              <div key={msg._id} className={`flex ${isBroker ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[70%]`}>
                  {!isBroker && <p className="text-xs text-muted mb-1.5 ml-1">{msg.senderName}</p>}
                  <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    isBroker
                      ? "bg-foreground text-white rounded-br-md"
                      : "bg-card border border-border rounded-bl-md"
                  }`}>
                    {msg.content}
                  </div>
                  <p className={`text-[10px] text-muted mt-1.5 ${isBroker ? "text-right mr-1" : "ml-1"}`}>
                    {new Date(msg.createdAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        <div className="px-6 py-2 border-t border-border bg-white">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            {quickReplies.map((reply) => (
              <button key={reply} onClick={() => setNewMessage(reply)}
                className="flex-shrink-0 px-3 py-1.5 bg-foreground/5 rounded-full text-xs text-foreground hover:bg-foreground/10 transition-colors">
                {reply}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="px-6 py-4 border-t border-border bg-white">
          <div className="flex items-center gap-3">
            <input
              type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type a message..."
              className="flex-1 px-4 py-3 bg-surface border border-border rounded-xl text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
            />
            <button onClick={handleSend} disabled={!newMessage.trim()}
              className="w-10 h-10 rounded-full bg-foreground text-white flex items-center justify-center hover:bg-foreground/90 disabled:opacity-30 transition-all">
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Info Panel */}
      {showInfo && group && listing && (
        <div className="w-80 border-l border-border bg-white overflow-y-auto">
          <div className="p-6">
            <h3 className="font-semibold mb-4">Group Info</h3>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-medium">{group.name}</span>
              {group.verified && <Shield size={14} className="text-foreground" />}
            </div>

            <div className="mb-6">
              <p className="text-xs text-muted uppercase tracking-wider mb-3">Members</p>
              <div className="space-y-2.5">
                {group.members.map((m) => (
                  <div key={m._id} className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-foreground/5 flex items-center justify-center text-xs font-medium text-foreground">{m.name[0]}</div>
                    <div>
                      <p className="text-sm">{m.name}</p>
                      <p className="text-xs text-muted">{m.verified ? "ID Verified" : "Pending"}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-xs text-muted uppercase tracking-wider mb-3">Details</p>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm"><DollarSign size={14} className="text-muted" />${group.budgetMin.toLocaleString()} - ${group.budgetMax.toLocaleString()}/person</div>
                <div className="flex items-center gap-2 text-sm"><Clock size={14} className="text-muted" />Move by {new Date(group.moveDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</div>
                <div className="flex items-center gap-2 text-sm"><MapPin size={14} className="text-muted" />{group.targetNeighborhoods.join(", ")}</div>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-xs text-muted uppercase tracking-wider mb-3">Preferences</p>
              <div className="flex flex-wrap gap-1.5">
                {group.preferences.map((p) => (
                  <span key={p} className="px-2.5 py-1 bg-foreground/5 rounded-full text-xs text-muted">{p}</span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs text-muted uppercase tracking-wider mb-3">Listing</p>
              <Link href={`/dashboard/listings/${listing._id}`} className="block p-3 bg-card rounded-xl hover:bg-card-hover transition-colors">
                <p className="text-sm font-medium">{listing.title}</p>
                <p className="text-xs text-muted mt-1">{listing.address}</p>
                <p className="text-sm font-semibold mt-2 text-foreground">${listing.rent.toLocaleString()}/mo</p>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
