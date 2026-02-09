"use client";

import {
  User,
  Building2,
  Shield,
  Bell,
  Mail,
  Phone,
  Globe,
  Award,
  Save,
} from "lucide-react";
import { broker } from "@/lib/mock-data";

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">settings</h1>
        <p className="text-sm text-muted mt-1">
          Manage your account and company information.
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="font-semibold mb-4 flex items-center gap-2 lowercase">
            <div className="w-7 h-7 rounded-lg bg-foreground/5 flex items-center justify-center">
              <User size={15} className="text-foreground" />
            </div>
            profile
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted mb-2">
                Full Name
              </label>
              <input
                type="text"
                defaultValue={broker.name}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
              />
            </div>
            <div>
              <label className="block text-sm text-muted mb-2">Email</label>
              <div className="relative">
                <Mail
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="email"
                  defaultValue={broker.email}
                  className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-muted mb-2">Phone</label>
              <div className="relative">
                <Phone
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="tel"
                  defaultValue={broker.phone}
                  className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-muted mb-2">Role</label>
              <select
                defaultValue={broker.role}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground appearance-none capitalize"
              >
                <option value="broker">Real Estate Broker</option>
                <option value="property_manager">
                  Property Manager / Landlord
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Company */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="font-semibold mb-4 flex items-center gap-2 lowercase">
            <div className="w-7 h-7 rounded-lg bg-foreground/5 flex items-center justify-center">
              <Building2 size={15} className="text-foreground" />
            </div>
            company
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted mb-2">
                Company Name
              </label>
              <input
                type="text"
                defaultValue={broker.company}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
              />
            </div>
            <div>
              <label className="block text-sm text-muted mb-2">Website</label>
              <div className="relative">
                <Globe
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="url"
                  defaultValue={broker.companyWebsite}
                  className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-muted mb-2">
                License Number
              </label>
              <div className="relative">
                <Award
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="text"
                  defaultValue={broker.licenseNumber}
                  className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Verification */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="font-semibold mb-4 flex items-center gap-2 lowercase">
            <div className="w-7 h-7 rounded-lg bg-foreground/5 flex items-center justify-center">
              <Shield size={15} className="text-foreground" />
            </div>
            verification status
          </h2>
          <div className="flex items-center gap-3 p-4 bg-foreground/5 border border-border rounded-xl">
            <div className="w-10 h-10 rounded-full bg-foreground flex items-center justify-center">
              <Shield size={18} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                Verified Professional
              </p>
              <p className="text-xs text-muted">
                Your company and license have been verified. Groups can see your
                verified status.
              </p>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="font-semibold mb-4 flex items-center gap-2 lowercase">
            <div className="w-7 h-7 rounded-lg bg-foreground/5 flex items-center justify-center">
              <Bell size={15} className="text-foreground" />
            </div>
            notifications
          </h2>
          <div className="space-y-4">
            {[
              {
                label: "New group interest",
                desc: "When a group expresses interest in your listing",
                checked: true,
              },
              {
                label: "New messages",
                desc: "When you receive a new message from a group",
                checked: true,
              },
              {
                label: "Tour requests",
                desc: "When a group requests a tour",
                checked: true,
              },
              {
                label: "Weekly summary",
                desc: "Get a weekly digest of your listing performance",
                checked: false,
              },
            ].map((n) => (
              <div
                key={n.label}
                className="flex items-center justify-between py-2"
              >
                <div>
                  <p className="text-sm font-medium">{n.label}</p>
                  <p className="text-xs text-muted">{n.desc}</p>
                </div>
                <button
                  className={`w-11 h-6 rounded-full transition-colors relative ${
                    n.checked ? "bg-foreground" : "bg-border"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                      n.checked ? "translate-x-5.5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Save */}
        <div className="flex justify-end">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-foreground text-white rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors">
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
