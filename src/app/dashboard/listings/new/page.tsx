"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MapPin,
  DollarSign,
  Bed,
  Bath,
  Maximize,
  Calendar,
  Upload,
  X,
} from "lucide-react";
import Link from "next/link";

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

const steps = [
  { id: 1, label: "Basics" },
  { id: 2, label: "Details" },
  { id: 3, label: "Amenities" },
  { id: 4, label: "Photos" },
];

export default function NewListingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    address: "",
    neighborhood: "",
    city: "NYC",
    rent: "",
    availableDate: "",
    bedrooms: "1",
    bathrooms: "1",
    sqft: "",
    description: "",
    amenities: [] as string[],
    photos: [] as string[],
  });

  const updateForm = (key: string, value: string | string[]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleAmenity = (amenity: string) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleSubmit = () => {
    router.push("/dashboard/listings");
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/dashboard/listings"
          className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">add new listing</h1>
          <p className="text-sm text-muted">
            Post a listing to connect with verified groups.
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="flex items-center gap-2 mb-8">
        {steps.map((s, i) => (
          <div key={s.id} className="flex items-center gap-2 flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                step > s.id
                  ? "bg-foreground text-white"
                  : step === s.id
                  ? "bg-foreground text-white"
                  : "bg-card border border-border text-muted"
              }`}
            >
              {step > s.id ? <Check size={14} /> : s.id}
            </div>
            <span
              className={`text-sm hidden sm:block ${
                step >= s.id ? "text-foreground" : "text-muted"
              }`}
            >
              {s.label}
            </span>
            {i < steps.length - 1 && (
              <div
                className={`flex-1 h-px ${
                  step > s.id ? "bg-foreground" : "bg-border"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Form Steps */}
      <div className="bg-card rounded-2xl p-6 border border-border">
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold mb-4 lowercase">basic information</h2>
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
                  placeholder="123 Main St, Apt 4R"
                  className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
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
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground appearance-none"
                >
                  <option value="">Select...</option>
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
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground appearance-none"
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
                    placeholder="4,200"
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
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
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-lg font-semibold mb-4 lowercase">property details</h2>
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
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground appearance-none"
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
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground appearance-none"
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
                    placeholder="1,100"
                    className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground"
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
                placeholder="Describe the apartment, building, and neighborhood highlights..."
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground resize-none"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-lg font-semibold mb-4 lowercase">amenities</h2>
            <p className="text-sm text-muted mb-5">
              Select all amenities that apply.
            </p>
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
        )}

        {step === 4 && (
          <div>
            <h2 className="text-lg font-semibold mb-4 lowercase">photos</h2>
            <p className="text-sm text-muted mb-5">
              Upload photos to attract more interest from groups.
            </p>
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
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="flex items-center gap-2 px-4 py-2.5 text-sm text-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ArrowLeft size={16} />
            Back
          </button>
          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-2 px-6 py-2.5 bg-foreground text-white rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
            >
              Continue
              <ArrowRight size={16} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-2.5 bg-foreground text-white rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors"
            >
              <Check size={16} />
              Publish Listing
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
