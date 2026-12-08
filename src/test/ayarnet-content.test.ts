import { describe, expect, it } from "vitest";

import { businessPlans, homePlans, sharedPlanFeatures } from "@/data/ayarnet";

describe("Ayarnet plan content", () => {
  it("preserves every home plan price and speed", () => {
    expect(homePlans.map(({ price, allowance }) => ({ price, allowance }))).toEqual([
      { price: "25,300", allowance: "15 mbps" },
      { price: "32,200", allowance: "20 mbps" },
      { price: "40,250", allowance: "30 mbps" },
      { price: "51,750", allowance: "40 mbps" },
      { price: "63,250", allowance: "50 mbps" },
      { price: "126,500", allowance: "100 mbps" },
    ]);
  });

  it("preserves every business plan name, price, and 100 GB allowance", () => {
    expect(businessPlans).toEqual([
      { name: "Basic", price: "25,000", allowance: "100 GB" },
      { name: "Standard", price: "35,000", allowance: "100 GB" },
      { name: "Professional", price: "45,000", allowance: "100 GB" },
    ]);
  });

  it("keeps unlimited usage in every package's shared features", () => {
    expect(sharedPlanFeatures).toContain("Unlimited Usage");
  });
});
