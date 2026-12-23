import { coursePageRoutes } from "./courses/course-routes";
import { pricingPlans, type PricingDuration } from "./content";

export const HELP_ME_CHOOSE = "Help me choose";

export function bookingHref(course?: string, plan?: string, duration?: number): string {
  const search = new URLSearchParams();
  const match = coursePageRoutes.find(c => c.title === course || c.id === course || c.pageSlug === course);
  if (match) search.set("course", match.pageSlug);
  if (pricingPlans.some(p => p.id === plan)) search.set("plan", plan!);
  if (duration === 30 || duration === 45 || duration === 60) search.set("duration", String(duration));
  return "/book/" + (search.size ? "?" + search.toString() : "");
}

export function bookingPlanLabel(plan: string, duration: PricingDuration) {
  const selected = pricingPlans.find(p => p.id === plan);
  if (!selected) return "";
  return `${selected.name} Plan · ${selected.classesPerWeek} ${selected.classesPerWeek === 1 ? "class" : "classes"}/week · ${duration} min · $${selected.prices[duration].monthly}/month`;
}
