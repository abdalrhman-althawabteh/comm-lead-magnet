import { aiAgency } from "./ai-agency";
import { aiServices } from "./ai-services";
import { firstClient } from "./first-client";
import { inHouseAi } from "./in-house-ai";
import type { Plan } from "./types";

// One entry per plan page. Adding a plan = one new file + one line here.
export const PLANS: Record<string, Plan> = {
  [aiAgency.slug]: aiAgency,
  [inHouseAi.slug]: inHouseAi,
  [aiServices.slug]: aiServices,
  [firstClient.slug]: firstClient,
};

export const PLAN_SLUGS = Object.keys(PLANS);

export type { Plan, PlanSection } from "./types";
