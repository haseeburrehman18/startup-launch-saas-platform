import { api } from "./api";

export const PENDING_PLAN_KEY = "xorvia_pending_plan";

export function normalizePlan(plan) {
  return plan === "STARTER" ? "PLUS" : plan;
}

export async function beginCheckout(plan) {
  const normalizedPlan = normalizePlan(plan);
  if (normalizedPlan !== "PLUS" && normalizedPlan !== "PRO") {
    throw new Error("Choose a paid plan to start checkout");
  }

  sessionStorage.setItem(PENDING_PLAN_KEY, normalizedPlan);
  try {
    // The backend's configured FRONTEND_URL owns Stripe's success and cancel URLs.
    const response = await api.post("/billing/checkout", { plan: normalizedPlan });
    const { checkoutUrl, updated } = response.data || {};
    if (checkoutUrl) {
      window.location.assign(checkoutUrl);
      return;
    }
    if (updated) {
      sessionStorage.removeItem(PENDING_PLAN_KEY);
      return {
        updated: true,
        confirmed: response.data?.confirmed === true,
        subscriptionStatus: response.data?.subscriptionStatus,
      };
    }
    throw new Error("Stripe did not return a checkout link");
  } catch (error) {
    sessionStorage.removeItem(PENDING_PLAN_KEY);
    throw error;
  }
}

