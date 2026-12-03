export type PlanKey = "individual" | "team"

export const EXTRA_USER_PRICE = 49

export const plans = {
  individual: {
    name: "Individual",
    price: 79,
    includedUsers: 1,
    seats: "1 user included",
    description: "The essentials for an owner-operator.",
    badge: null,
    features: ["Roofing CRM and lead tracking", "Projects, jobs, and scheduling", "Proposals and customer records"],
  },
  team: {
    name: "Team",
    price: 149,
    includedUsers: 3,
    seats: "3 users included",
    description: "Shared tools for a growing crew.",
    badge: "For crews",
    features: ["Everything in Individual", "Role-based team access", "Shared schedules and customer records"],
  },
} as const
