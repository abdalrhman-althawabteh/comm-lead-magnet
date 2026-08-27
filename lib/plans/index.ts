import { aiAgency } from "./ai-agency";
import { inHouseAi } from "./in-house-ai";
import type { Plan } from "./types";

// One entry per plan page. Adding a plan = one new file + one line here.
export const PLANS: Record<string, Plan> = {
  [aiAgency.slug]: aiAgency,
  [inHouseAi.slug]: inHouseAi,
};

export const PLAN_SLUGS = Object.keys(PLANS);

export type { Plan, PlanSection } from "./types";
