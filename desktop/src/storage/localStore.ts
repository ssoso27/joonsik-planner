import type { PlannerState } from "../types";
import { defaultSoulProfile } from "../features/character/soulProfile";

const STORE_KEY = "ai-planner-store-v1";

const defaultState: PlannerState = {
  points: 1250,
  level: 4,
  streakDays: 1,
  dailyNotes: "",
  tasks: [
    {
      id: crypto.randomUUID(),
      title: "Task A",
      points: 10,
      done: true,
      createdAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
    },
  ],
  rewards: [],
  soul: defaultSoulProfile,
  latestLine: "오늘 할 일 다 했어? 게을리하면 안 돼! 힘내!",
  theme: "blue_navy",
};

export function loadPlannerState(): PlannerState {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState;
    return { ...defaultState, ...(JSON.parse(raw) as PlannerState) };
  } catch {
    return defaultState;
  }
}

export function savePlannerState(state: PlannerState): void {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}
