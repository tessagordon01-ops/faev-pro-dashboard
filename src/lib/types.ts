export interface Broker {
  _id: string;
  name: string;
  email: string;
  company: string;
  companyWebsite: string;
  role: "broker" | "property_manager";
  verified: boolean;
  licenseNumber?: string;
  avatar?: string;
  phone: string;
  activeListings: number;
  totalLeads: number;
  createdAt: string;
}

export interface Listing {
  _id: string;
  brokerId: string;
  title: string;
  address: string;
  neighborhood: string;
  city: string;
  rent: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  availableDate: string;
  description: string;
  amenities: string[];
  photos: string[];
  status: "active" | "paused" | "filled";
  interestedGroupIds: string[];
  tourRequests: number;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export interface GroupMember {
  _id: string;
  name: string;
  avatar: string;
  verified: boolean;
  age?: number;
}

export interface Group {
  _id: string;
  name: string;
  members: GroupMember[];
  budgetMin: number;
  budgetMax: number;
  moveDate: string;
  targetNeighborhoods: string[];
  city: string;
  verified: boolean;
  interestedListingIds: string[];
  preferences: string[];
  createdAt: string;
}

export interface Message {
  _id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderType: "broker" | "group";
  content: string;
  read: boolean;
  createdAt: string;
}

export interface Conversation {
  _id: string;
  groupId: string;
  brokerId: string;
  listingId: string;
  groupName: string;
  listingAddress: string;
  messages: Message[];
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  status: "active" | "archived";
}

export type OnboardingStep = 1 | 2;
export type DashboardTab = "overview" | "listings" | "groups" | "messages" | "settings";
