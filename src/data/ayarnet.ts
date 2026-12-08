import availableFallback from "@/assets/ayarnet-available.png.asset.json";
import mapFallback from "@/assets/ayarnet-coverage-map.jpg.asset.json";
import progressFallback from "@/assets/ayarnet-in-progress.png.asset.json";
import logoFallback from "@/assets/ayarnet-logo.jpg.asset.json";
import servicesFallback from "@/assets/ayarnet-network.jpg.asset.json";
import heroFallback from "@/assets/ayarnet-office.jpg.asset.json";

export const assets = {
  logo: "https://web.archive.org/web/20260613131307im_/https://www.ayarnet.com/wp-content/uploads/2023/06/cloud-logo-update-last.jpg",
  hero: "https://web.archive.org/web/20260613131307im_/https://www.ayarnet.com/wp-content/uploads/2023/06/about-bg-img.jpg",
  services: "https://web.archive.org/web/20260613131307im_/https://www.ayarnet.com/wp-content/uploads/2023/05/anynet-bg.jpg",
  map: "https://web.archive.org/web/20260613131307im_/https://www.ayarnet.com/wp-content/uploads/2023/06/Map-AyerNet.jpg",
  available: "https://web.archive.org/web/20260613131307im_/https://www.ayarnet.com/wp-content/uploads/2023/06/green-dot.png",
  inProgress: "https://web.archive.org/web/20260613131307im_/https://www.ayarnet.com/wp-content/uploads/2023/06/Red-Dot.png",
} as const;

export const fallbackAssets = {
  logo: logoFallback.url,
  hero: heroFallback.url,
  services: servicesFallback.url,
  map: mapFallback.url,
  available: availableFallback.url,
  inProgress: progressFallback.url,
} as const;

export const links = {
  home: "https://www.ayarnet.com/",
  ayarCloud: "https://www.ayarcloud.com/",
  contact: "https://www.ayarnet.com/index.php/contact-us-3/",
  planContact: "https://www.ayarnet.com/index.php/contact-us/",
} as const;

export type InternetPlan = {
  price: string;
  allowance: string;
  name?: string;
};

export const sharedPlanFeatures = [
  "5 – 8 Devices at time",
  "Average streaming",
  "Download music/ photos/ Videos",
  "Unlimited Usage",
] as const;

export const homePlans: InternetPlan[] = [
  { price: "25,300", allowance: "15 mbps" },
  { price: "32,200", allowance: "20 mbps" },
  { price: "40,250", allowance: "30 mbps" },
  { price: "51,750", allowance: "40 mbps" },
  { price: "63,250", allowance: "50 mbps" },
  { price: "126,500", allowance: "100 mbps" },
];

export const businessPlans: InternetPlan[] = [
  { name: "Basic", price: "25,000", allowance: "100 GB" },
  { name: "Standard", price: "35,000", allowance: "100 GB" },
  { name: "Professional", price: "45,000", allowance: "100 GB" },
];

export const contactNumbers = [
  { display: "+959 - 88172 9595", href: "tel:+959881729595" },
  { display: "+959 - 88172 9696", href: "tel:+959881729696" },
  { display: "+959 - 88172 9797", href: "tel:+959881729797" },
  { display: "+959 - 88172 9898", href: "tel:+959881729898" },
] as const;
