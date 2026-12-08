import { ArrowUpRight, Check } from "lucide-react";

import { links, sharedPlanFeatures, type InternetPlan } from "@/data/ayarnet";

type PlanCardProps = {
  plan: InternetPlan;
};

export function PlanCard({ plan }: PlanCardProps) {
  return (
    <article className="plan-card group">
      {plan.name && (
        <div className="border-b border-foreground/8 bg-gradient-to-r from-secondary/40 via-secondary/80 to-secondary/40 px-7 py-4 text-center font-display text-sm font-semibold uppercase tracking-[0.14em] text-secondary-foreground">
          {plan.name}
        </div>
      )}
      <div className="flex flex-1 flex-col px-7 pb-7 pt-8 sm:px-8 sm:pb-8">
        <p className="flex flex-wrap items-end justify-center gap-x-2 text-center font-display">
          <span className="metal-text text-[2.65rem] font-medium leading-none tracking-[-0.04em]">{plan.price}</span>
          <span className="pb-0.5 text-xs font-medium text-muted-foreground">/ Month</span>
        </p>

        <ul className="mt-8 flex-1 space-y-4 border-t border-foreground/8 pt-7">
          {[plan.allowance, ...sharedPlanFeatures].map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm leading-5 text-muted-foreground">
              <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary ring-1 ring-primary/30">
                <Check aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <a href={links.planContact} className="primary-action mt-8 w-full">
          Contact Now
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </article>
  );
}
