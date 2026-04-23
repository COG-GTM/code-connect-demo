import { Card, CardHeader, CardContent, CardFooter, Button } from "../../components/ui";

const CheckIcon = () => (
  <svg
    className="h-5 w-5 shrink-0 text-accent-green-400"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
      clipRule="evenodd"
    />
  </svg>
);

const DashIcon = () => (
  <svg
    className="h-5 w-5 shrink-0 text-text-subdued"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M4 10a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H4.75A.75.75 0 014 10z"
      clipRule="evenodd"
    />
  </svg>
);

interface PricingTier {
  name: string;
  price: string;
  priceSuffix?: string;
  description: string;
  features: string[];
  cta: string;
  ctaVariant: "primary" | "secondary" | "inverse" | "outline";
  highlighted?: boolean;
  badge?: string;
}

const tiers: PricingTier[] = [
  {
    name: "Free",
    price: "$0",
    priceSuffix: "/month",
    description: "Perfect for individuals and small projects getting started.",
    features: [
      "Up to 3 projects",
      "Basic analytics",
      "Community support",
      "1 GB storage",
      "API access",
    ],
    cta: "Get Started",
    ctaVariant: "inverse",
  },
  {
    name: "Pro",
    price: "$29",
    priceSuffix: "/month",
    description: "For growing teams that need more power and flexibility.",
    features: [
      "Unlimited projects",
      "Advanced analytics",
      "Priority support",
      "50 GB storage",
      "API access",
      "Custom integrations",
      "Team collaboration",
      "SSO authentication",
    ],
    cta: "Start Free Trial",
    ctaVariant: "primary",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations with advanced security and compliance needs.",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "24/7 dedicated support",
      "Custom SLAs",
      "Advanced security",
      "Audit logs",
      "Custom contracts",
      "Onboarding assistance",
    ],
    cta: "Contact Sales",
    ctaVariant: "secondary",
  },
];

interface ComparisonFeature {
  name: string;
  free: boolean | string;
  pro: boolean | string;
  enterprise: boolean | string;
}

const comparisonFeatures: ComparisonFeature[] = [
  { name: "Projects", free: "Up to 3", pro: "Unlimited", enterprise: "Unlimited" },
  { name: "Storage", free: "1 GB", pro: "50 GB", enterprise: "Unlimited" },
  { name: "Analytics", free: "Basic", pro: "Advanced", enterprise: "Advanced" },
  { name: "API Access", free: true, pro: true, enterprise: true },
  { name: "Custom Integrations", free: false, pro: true, enterprise: true },
  { name: "Team Collaboration", free: false, pro: true, enterprise: true },
  { name: "SSO Authentication", free: false, pro: true, enterprise: true },
  { name: "Priority Support", free: false, pro: true, enterprise: true },
  { name: "24/7 Dedicated Support", free: false, pro: false, enterprise: true },
  { name: "Custom SLAs", free: false, pro: false, enterprise: true },
  { name: "Audit Logs", free: false, pro: false, enterprise: true },
  { name: "Advanced Security", free: false, pro: false, enterprise: true },
  { name: "Custom Contracts", free: false, pro: false, enterprise: true },
  { name: "Onboarding Assistance", free: false, pro: false, enterprise: true },
];

function renderCellValue(value: boolean | string) {
  if (typeof value === "string") {
    return <span className="text-sm text-text-body">{value}</span>;
  }
  return value ? <CheckIcon /> : <DashIcon />;
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="px-6 pt-20 pb-16 md:px-12 lg:px-16">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand">
            Pricing
          </p>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-text-body md:text-5xl lg:text-6xl">
            Simple, transparent pricing
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-text-subdued md:text-xl">
            Choose the plan that fits your needs. Start free and scale as you grow.
            No hidden fees, no surprises.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="px-6 pb-20 md:px-12 lg:px-16">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              highlighted={tier.highlighted}
              className="flex flex-col"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-text-body">
                    {tier.name}
                  </h3>
                  {tier.badge && (
                    <span className="inline-flex items-center rounded-full bg-accent-blue-100 px-3 py-0.5 text-xs font-medium text-brand">
                      {tier.badge}
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight text-text-body">
                    {tier.price}
                  </span>
                  {tier.priceSuffix && (
                    <span className="text-base text-text-subdued">
                      {tier.priceSuffix}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-text-subdued">
                  {tier.description}
                </p>
              </CardHeader>

              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckIcon />
                      <span className="text-sm text-text-body">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  variant={tier.ctaVariant}
                  fullWidth
                  onClick={() => {}}
                >
                  {tier.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="px-6 pb-24 md:px-12 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-2 text-center text-3xl font-bold tracking-tight text-text-body">
            Compare plans
          </h2>
          <p className="mb-10 text-center text-base text-text-subdued">
            See which plan is right for your team
          </p>

          <div className="overflow-x-auto rounded-strong border border-border">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-border bg-surface-subtle">
                  <th className="px-6 py-4 text-sm font-semibold text-text-body">
                    Feature
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-text-body">
                    Free
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-brand">
                    Pro
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-text-body">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature, idx) => (
                  <tr
                    key={feature.name}
                    className={`border-b border-border last:border-b-0 transition-colors hover:bg-surface-subtle/50 ${
                      idx % 2 === 0 ? "bg-white" : "bg-surface-subtle/30"
                    }`}
                  >
                    <td className="px-6 py-3.5 text-sm font-medium text-text-body">
                      {feature.name}
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <span className="inline-flex justify-center">
                        {renderCellValue(feature.free)}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <span className="inline-flex justify-center">
                        {renderCellValue(feature.pro)}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      <span className="inline-flex justify-center">
                        {renderCellValue(feature.enterprise)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
