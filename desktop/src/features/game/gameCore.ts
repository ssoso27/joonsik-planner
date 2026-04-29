import { DialogService } from "../dialog/dialogProvider";
import { rollReward } from "../reward/rewardEngine";
import { savePlannerState } from "../../storage/localStore";
import type { PlannerState, TaskItem } from "../../types";

export class GameCore {
  private dialogService: DialogService;

  constructor(dialogService: DialogService) {
    this.dialogService = dialogService;
  }

  addTask(state: PlannerState, title: string): PlannerState {
    if (!title.trim()) return state;
    const newTask: TaskItem = {
      id: crypto.randomUUID(),
      title: title.trim(),
      points: 10,
      done: false,
      createdAt: new Date().toISOString(),
    };
    const next = { ...state, tasks: [newTask, ...state.tasks] };
    savePlannerState(next);
    return next;
  }

  async completeTask(state: PlannerState, taskId: string): Promise<PlannerState> {
    const target = state.tasks.find((item) => item.id === taskId);
    if (!target || target.done) return state;

    const tasks = state.tasks.map((item) =>
      item.id === taskId
        ? { ...item, done: true, completedAt: new Date().toISOString() }
        : item,
    );
    const reward = rollReward(state.streakDays + 1);
    const points = state.points + target.points + reward.points;
    const level = Math.max(1, Math.floor(points / 300));
    const line = await this.dialogService.getLine({
      userName: "Player",
      soul: state.soul,
      event: "task_done",
      reward,
      task: { ...target, done: true },
    });

    const next: PlannerState = {
      ...state,
      tasks,
      rewards: [reward, ...state.rewards].slice(0, 30),
      points,
      level,
      streakDays: state.streakDays + 1,
      latestLine: line,
    };
    savePlannerState(next);
    return next;
  }

  updateNote(state: PlannerState, note: string): PlannerState {
    const next = { ...state, dailyNotes: note };
    savePlannerState(next);
    return next;
  }
}
