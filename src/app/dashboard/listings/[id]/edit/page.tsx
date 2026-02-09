"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Save,
  MapPin,
  DollarSign,
  Bed,
  Bath,
  Maximize,
  Calendar,
  Upload,
  X,
  Check,
  Trash2,
} from "lucide-react";
import { getListingById } from "@/lib/mock-data";

const amenitiesList = [
  "In-unit W/D",
  "Dishwasher",
  "Central AC",
  "Hardwood Floors",
  "Exposed Brick",
  "Natural Light",
  "High Ceilings",
  "Rooftop Access",
  "Gym",
  "Doorman",
  "Elevator",
  "Pet Friendly",
  "Outdoor Space",
  "Storage",
  "Laundry in Building",
  "Garage Parking",
];

const neighborhoods = [
  "Williamsburg",
  "Bushwick",
  "East Village",
  "West Village",
  "Lower East Side",
  "Greenpoint",
  "Park Slope",
  "Crown Heights",
  "Bed-Stuy",
  "Prospect Heights",
  "Cobble Hill",
  "DUMBO",
  "Fort Greene",
  "Chelsea",
  "Hell's Kitchen",
  "Harlem",
  "Astoria",
  "Long Island City",
];

export default function EditListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const listing = getListingById(id);

  const [form, setForm] = useState({
    title: listing?.title ?? "",
    address: listing?.address ?? "",
    neighborhood: listing?.neighborhood ?? "",
    city: listing?.city ?? "NYC",
    rent: listing?.rent?.toString() ?? "",
    availableDate: listing?.availableDate ?? "",
    bedrooms: listing?.bedrooms?.toString() ?? "1",
    bathrooms: listing?.bathrooms?.toString() ?? "1",
    sqft: listing?.sqft?.toString() ?? "",
    description: listing?.description ?? "",
    amenities: listing?.amenities ?? ([] as string[]),
    status: listing?.status ?? ("active" as "active" | "paused" | "filled"),
  });

  const [saved, setSaved] = useState(false);

  if (!listing) {
    return (
      <div className="p-8 text-center">
        <p className="text-muted">Listing not found</p>
      </div>
    );
  }

  const updateForm = (key: string, value: string | string[]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const toggleAmenity = (amenity: string) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const inputClass =
    "w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground";
  const inputWithIconClass =
    "w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground";

  return (
    <div className="p-8 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href={`/dashboard/listings/${id}`}
          className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-card-hover transition-colors"
        >
          <ArrowLeft size={18} />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">edit listing</h1>
          <p className="text-sm text-muted">
            {listing.address}, {listing.neighborhood}
          </p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2.5 bg-foreground text-white rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saved ? "Saved" : "Save Changes"}
        </button>
      </div>

      <div className="space-y-6">
        {/* Status */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="text-lg font-semibold mb-4 lowercase">status</h2>
          <div className="flex items-center gap-3">
            {(["active", "paused", "filled"] as const).map((s) => (
              <button
                key={s}
                onClick={() => updateForm("status", s)}
                className={`px-4 py-2.5 rounded-full text-sm capitalize transition-colors ${
                  form.status === s
                    ? "bg-foreground text-white font-medium"
                    : "bg-background border border-border text-muted hover:text-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Basic Info */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="text-lg font-semibold mb-4 lowercase">
            basic information
          </h2>
          <div className="space-y-5">
            <div>
              <label className="block text-sm text-muted mb-2">
                Listing Title
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => updateForm("title", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm text-muted mb-2">
                Street Address
              </label>
              <div className="relative">
                <MapPin
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => updateForm("address", e.target.value)}
                  className={inputWithIconClass}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-muted mb-2">
                  Neighborhood
                </label>
                <select
                  value={form.neighborhood}
                  onChange={(e) => updateForm("neighborhood", e.target.value)}
                  className={`${inputClass} appearance-none`}
                >
                  {neighborhoods.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">City</label>
                <select
                  value={form.city}
                  onChange={(e) => updateForm("city", e.target.value)}
                  className={`${inputClass} appearance-none`}
                >
                  <option value="NYC">New York City</option>
                  <option value="LA">Los Angeles</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-muted mb-2">
                  Monthly Rent
                </label>
                <div className="relative">
                  <DollarSign
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    type="number"
                    value={form.rent}
                    onChange={(e) => updateForm("rent", e.target.value)}
                    className={inputWithIconClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">
                  Available Date
                </label>
                <div className="relative">
                  <Calendar
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    type="date"
                    value={form.availableDate}
                    onChange={(e) => updateForm("availableDate", e.target.value)}
                    className={inputWithIconClass}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Property Details */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="text-lg font-semibold mb-4 lowercase">
            property details
          </h2>
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-muted mb-2">
                  Bedrooms
                </label>
                <div className="relative">
                  <Bed
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <select
                    value={form.bedrooms}
                    onChange={(e) => updateForm("bedrooms", e.target.value)}
                    className={`${inputWithIconClass} appearance-none`}
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">
                  Bathrooms
                </label>
                <div className="relative">
                  <Bath
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <select
                    value={form.bathrooms}
                    onChange={(e) => updateForm("bathrooms", e.target.value)}
                    className={`${inputWithIconClass} appearance-none`}
                  >
                    {["1", "1.5", "2", "2.5", "3"].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">Sq Ft</label>
                <div className="relative">
                  <Maximize
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    type="number"
                    value={form.sqft}
                    onChange={(e) => updateForm("sqft", e.target.value)}
                    className={inputWithIconClass}
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm text-muted mb-2">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => updateForm("description", e.target.value)}
                rows={5}
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="text-lg font-semibold mb-4 lowercase">amenities</h2>
          <div className="grid grid-cols-2 gap-3">
            {amenitiesList.map((amenity) => (
              <button
                key={amenity}
                onClick={() => toggleAmenity(amenity)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-left transition-colors ${
                  form.amenities.includes(amenity)
                    ? "bg-foreground text-white"
                    : "bg-background border border-border text-muted hover:text-foreground hover:border-foreground"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 ${
                    form.amenities.includes(amenity)
                      ? "bg-white/20"
                      : "border border-border"
                  }`}
                >
                  {form.amenities.includes(amenity) && (
                    <Check size={12} className="text-white" />
                  )}
                </div>
                {amenity}
              </button>
            ))}
          </div>
        </div>

        {/* Photos */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="text-lg font-semibold mb-4 lowercase">photos</h2>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-foreground transition-colors cursor-pointer bg-gray-50">
            <Upload size={40} className="mx-auto text-muted/40 mb-4" />
            <p className="text-sm font-medium mb-1">
              Drag and drop photos here
            </p>
            <p className="text-xs text-muted">
              or click to browse &middot; JPG, PNG up to 10MB each
            </p>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="aspect-square bg-gray-100 rounded-xl relative group"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs text-muted">Photo {i}</span>
                </div>
                <button className="absolute top-2 right-2 w-6 h-6 bg-foreground/70 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <X size={12} className="text-white" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <button className="flex items-center gap-2 px-4 py-2.5 text-sm text-danger hover:bg-danger/5 rounded-full transition-colors">
            <Trash2 size={16} />
            Delete Listing
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-2.5 bg-foreground text-white rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
          >
            {saved ? <Check size={16} /> : <Save size={16} />}
            {saved ? "Saved" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
