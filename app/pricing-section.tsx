"use client";

import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Crown,
  GraduationCap,
  Library,
  Star,
} from "lucide-react";
import {
  pricingDurations as defaultDurations,
  pricingPlans as defaultPlans,
  type PricingDuration,
  type PricingPlan,
} from "./content";
import { bookingHref } from "./booking";

const PLAN_ICONS = {
  starter: Library,
  regular: BookOpen,
  intensive: GraduationCap,
  premium: Star,
} as const;

export default function PricingSection({
  durations = defaultDurations,
  plans = defaultPlans,
  standalone = false,
  courseSlug, recommendedFrequency, currentPricesOnly = false,
}: {
  durations?: readonly PricingDuration[];
  plans?: readonly PricingPlan[];
  standalone?: boolean;
  courseSlug?: string;
  recommendedFrequency?: number;
  currentPricesOnly?: boolean;
}) {
  const [duration, setDuration] = useState<PricingDuration>(30);
  const Heading = standalone ? "h1" : "h2";
  const PlanHeading = standalone ? "h2" : "h3";

  return (
    <section id="pricing" className={standalone ? "pricing-band is-standalone" : "pricing-band"} data-stage="">
      <div className="shell pricing-inner">
        <div className="pricing-header">
          <div className="label" data-reveal="up">{courseSlug ? "Plans" : "Pricing plans"}</div>
          <Heading data-reveal="heading" data-delay="1">
            {courseSlug ? <>Plans for <em>this course</em></> : <>Choose Your <em>Plan</em></>}
          </Heading>
          <p className="pricing-sub" data-reveal="up" data-delay="2">
            Select the perfect plan based on class duration and weekly frequency. Start with 2 free
            trial lessons first.{courseSlug && recommendedFrequency ? ` A suggested starting pace is ${recommendedFrequency} classes per week, adjusted with your teacher.` : ""}
          </p>

          <div className="duration-bar" role="tablist" aria-label="Class duration" data-reveal="up" data-delay="3">
            {durations.map((min) => {
              const active = duration === min;
              return (
                <button
                  key={min}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={active ? "is-active" : ""}
                  onClick={() => setDuration(min)}
                >
                  <Clock size={16} strokeWidth={1.8} aria-hidden="true" />
                  <span>{min} Minutes</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => {
            const Icon = PLAN_ICONS[plan.id];
            const tier = plan.prices[duration];
            const classesWord = plan.classesPerWeek === 1 ? "CLASS" : "CLASSES";

            return (
              <article
                key={plan.id}
                className={plan.popular ? "plan-card is-popular" : "plan-card"}
                data-tier={plan.id}
                data-reveal-self="card"
              >
                {plan.popular && (
                  <div className="plan-popular">
                    <Crown size={14} strokeWidth={2} aria-hidden="true" />
                    <span>POPULAR</span>
                  </div>
                )}

                <div className="plan-top">
                  <span className="plan-icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.75} />
                  </span>
                  <div className="plan-title">
                    <PlanHeading>{plan.name}</PlanHeading>
                    <span>
                      {plan.classesPerWeek} {classesWord} / WEEK
                    </span>
                  </div>
                </div>

                <div className="plan-price-block">
                  <div className="plan-price">
                    <span className="plan-currency">$</span>
                    <strong>{tier.monthly}</strong>
                    <span className="plan-period">/mo</span>
                  </div>
                  <div className="plan-meta">
                    {!currentPricesOnly && tier.compareAt && plan.saveLabel ? (
                      <>
                        <s className="plan-compare">${tier.compareAt}</s>
                        <span className="plan-save">{plan.saveLabel}</span>
                        <span className="plan-per-class">{tier.perClass}</span>
                      </>
                    ) : (
                      <>
                        <span className="plan-billing-note">{plan.billingNote}</span>
                        <span className="plan-per-class">{tier.perClass}</span>
                      </>
                    )}
                  </div>
                </div>

                <ul className="plan-features">
                  <li className="is-highlight">
                    <Clock size={15} strokeWidth={1.9} aria-hidden="true" />
                    <span>{duration}-min sessions</span>
                  </li>
                  {(currentPricesOnly ? ["One-to-one live lessons", "Flexible scheduling"] : plan.features).map((feat) => (
                    <li key={feat}>
                      <CheckCircle2 size={15} strokeWidth={1.8} aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={bookingHref(courseSlug, plan.id, duration)}
                  className={plan.popular ? "plan-cta is-gold" : "plan-cta"}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
