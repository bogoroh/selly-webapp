import {
  List,
  Gauge,
  TrendingUp,
  Lightbulb,
  Users,
  Zap,
  RefreshCw,
} from "lucide-react";

// Pricing data
export const pricingPlans = {
  free: {
    title: "Free Plan",
    description:
      "For beginners to explore our platform and start their selling journey.",
    pricing: {
      monthly: 0,
      yearly: 0,
    },
    features: [
      { icon: List, text: "Manage up to 10 listings" },
      { icon: Gauge, text: "Basic Dashboard" },
      { icon: TrendingUp, text: "Manual Tracking" },
      { icon: Lightbulb, text: "Limited insights" },
      { icon: Users, text: "Access to community" },
    ],
    buttonText: "Start for Free",
    variant: "free" as const,
    badge: null,
  },
  pro: {
    title: "Pro Plan",
    description:
      "For active sellers ready to streamline and scale their operations.",
    pricing: {
      monthly: 30,
      yearly: 300,
    },
    features: [
      { icon: List, text: "Unlimited Listings." },
      { icon: Gauge, text: "Premium Dashboard." },
      { icon: Lightbulb, text: "Automated Tracking." },
      { icon: Zap, text: "Advanced Insights." },
      { icon: RefreshCw, text: "Real-Time Sync." },
      { icon: Users, text: "Access to community." },
    ],
    buttonText: "Start free 7 day Trial",
    variant: "paid" as const,
    badge: {
      monthly: "Most Popular",
      yearly: "2 months free",
    },
  },
};

export const billingOptions = [
  { label: "Monthly", value: "monthly" },
  { label: "Yearly", value: "yearly" },
];
