"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, ClipboardList, Globe, ArrowRight, Check } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [role, setRole] = useState<"broker" | "property_manager" | null>(null);
  const [website, setWebsite] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-background">
      <div className="w-full max-w-xl">
        {/* Step indicator */}
        <p className="text-sm text-muted mb-4">{step}/2</p>

        {step === 1 && (
          <>
            <h1 className="text-4xl font-bold mb-3">
              What Best Describes You?
            </h1>
            <p className="text-muted mb-10">
              Select your role to get started with Faev.
            </p>

            <div className="space-y-4">
              <button
                onClick={() => {
                  setRole("broker");
                  setStep(2);
                }}
                className={`w-full flex items-center gap-5 p-6 bg-white rounded-2xl border-2 transition-all text-left ${
                  role === "broker"
                    ? "border-foreground"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="w-14 h-14 rounded-xl bg-foreground/5 flex items-center justify-center flex-shrink-0">
                  <Building2 size={24} className="text-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-lg">Real Estate Broker</p>
                  <p className="text-sm text-muted">
                    Licensed agent or affiliated with a brokerage
                  </p>
                </div>
              </button>

              <button
                onClick={() => {
                  setRole("property_manager");
                  setStep(2);
                }}
                className={`w-full flex items-center gap-5 p-6 bg-white rounded-2xl border-2 transition-all text-left ${
                  role === "property_manager"
                    ? "border-foreground"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="w-14 h-14 rounded-xl bg-foreground/5 flex items-center justify-center flex-shrink-0">
                  <ClipboardList size={24} className="text-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-lg">
                    Property Manager / Landlord
                  </p>
                  <p className="text-sm text-muted">
                    Owner or manager of rental properties
                  </p>
                </div>
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h1 className="text-4xl font-bold mb-3">Verify Your Company</h1>
            <p className="text-muted mb-10">
              Provide your company website so we can verify your business.
            </p>

            <div className="bg-card p-6 rounded-2xl border border-border">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-foreground/5 flex items-center justify-center">
                  <Globe size={22} className="text-foreground" />
                </div>
                <div>
                  <p className="font-semibold">Company Website</p>
                  <p className="text-sm text-muted">
                    We&apos;ll verify your{" "}
                    {role === "broker" ? "brokerage" : "property management company"}
                  </p>
                </div>
              </div>

              <label className="block text-sm text-muted mb-2">
                Company website URL
              </label>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://yourcompany.com"
                className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground mb-6"
              />

              <button
                onClick={() => router.push("/dashboard")}
                disabled={!website}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-foreground text-white rounded-full text-sm font-medium hover:bg-foreground/90 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                Continue
                <ArrowRight size={16} />
              </button>
            </div>

            <button
              onClick={() => setStep(1)}
              className="mt-4 text-sm text-muted hover:text-foreground transition-colors"
            >
              &larr; Back
            </button>
          </>
        )}
      </div>
    </div>
  );
}
