import { aiAgency } from "./ai-agency";
import type { Plan } from "./types";

// One entry per plan page. Adding a plan = one new file + one line here.
export const PLANS: Record<string, Plan> = {
  [aiAgency.slug]: aiAgency,
};

export const PLAN_SLUGS = Object.keys(PLANS);

export type { Plan, PlanSection } from "./types";
